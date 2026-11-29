from __future__ import annotations
import math
import numpy as np
from rasterio.windows import from_bounds, Window
import shapely
from shapely.geometry import Polygon
from scipy.optimize import brentq
from quadrant_core import QuarterModel


def field_clip_window(src,bounds):
 if not src.crs.is_geographic:raise ValueError('Expected geographic source WorldPop grid')
 # Official Global2 files are WGS84, cell population count; no interpolation.
 w=from_bounds(*bounds,transform=src.transform)
 col0=max(0,math.floor(w.col_off));row0=max(0,math.floor(w.row_off))
 col1=min(src.width,math.ceil(w.col_off+w.width));row1=min(src.height,math.ceil(w.row_off+w.height))
 if col1<=col0 or row1<=row0:return None
 return col0,row0,col1,row1

def population_cells(src, regions, projected_transformer, step=1_000., chunk_rows=256):
 """Scan only actual country TIFF; mask with Census state geometry, no rescaling.
 Pixels are assigned to 1km equal-area square containing source centre.
 This preserves counts but is not exact area-weighted source-cell reprojection.
 """
 from shapely import contains_xy
 cells=[]; sum_pre_mask=0.;sum_post_mask=0.;npost=0
 for name,(bbox,geom) in regions.items():
  rect=field_clip_window(src,bbox)
  if rect is None:continue
  c0,r0,c1,r1=rect
  for rr in range(r0,r1,chunk_rows):
   nrow=min(chunk_rows,r1-rr)
   data=src.read(1,window=Window(c0,rr,c1-c0,nrow),masked=False)
   good=np.isfinite(data)&(data>0)
   if src.nodata is not None:good &= data!=src.nodata
   if not good.any():continue
   iy,ix=np.nonzero(good)
   pop=data[iy,ix].astype(np.float64)
   xf=(c0+ix+0.5).astype(float);yf=(rr+iy+0.5).astype(float)
   lon=src.transform.c+src.transform.a*xf+src.transform.b*yf
   lat=src.transform.f+src.transform.d*xf+src.transform.e*yf
   sum_pre_mask+=pop.sum()
   inside=contains_xy(geom,lon,lat)
   if not inside.any():continue
   lon=lon[inside];lat=lat[inside];pop=pop[inside]
   if name=='AK_E':lon=np.where(lon>0,lon-360,lon)
   X,Y=projected_transformer.transform(lon,lat)
   valid=np.isfinite(X)&np.isfinite(Y)
   X=X[valid];Y=Y[valid];pop=pop[valid]
   c_i=np.floor(X/step).astype(np.int32);r_i=np.floor(Y/step).astype(np.int32)
   keys=(c_i.astype(np.int64)<<32)|(r_i.astype(np.uint32).astype(np.int64))
   cells.append((keys,pop));sum_post_mask+=pop.sum();npost+=len(pop)
  print(f'{name}: {npost:,} positive source pixels retained so far',flush=True)
 if not cells:raise ValueError('No WorldPop positive cells survived boundary clipping')
 all_keys=np.concatenate([x[0] for x in cells]);all_pop=np.concatenate([x[1] for x in cells]);del cells
 uniq,rev=np.unique(all_keys,return_inverse=True);del all_keys
 masses=np.bincount(rev,weights=all_pop).astype('float64');del rev,all_pop
 ii=(uniq>>32).astype('int32');jj=(uniq.astype('uint32')).view('int32')
 xx=(ii.astype(float)+.5)*step;yy=(jj.astype(float)+.5)*step
 if not np.isclose(masses.sum(),sum_post_mask,rtol=1e-9):raise RuntimeError('Population not conserved')
 return xx,yy,masses,{'positive_source_pixels_selected':npost,'pre_geometry_mask_sum':sum_pre_mask,'after_geometry_mask_sum':sum_post_mask,'mask_loss_pct':(sum_pre_mask-sum_post_mask)/sum_pre_mask*100 if sum_pre_mask else 0,'pop_grid_sum':float(masses.sum()),'grid_1km_nonzero_cells':len(masses)}

def group_5km(x,y,w):
 i=np.floor(x/5000).astype(np.int32);j=np.floor(y/5000).astype(np.int32)
 keys=(i.astype('int64')<<32)|(j.astype('uint32').astype('int64'))
 unique,inverse=np.unique(keys,return_inverse=True);mass=np.bincount(inverse,weights=w)
 ix=(unique>>32).astype('int32');iy=unique.astype('uint32').view('int32')
 return (ix+.5)*5000.,(iy+.5)*5000.,mass

def find_root(x,y,w):
 # Coarse discovery; refine near candidate using native 1km cells.
 cx,cy,cw=group_5km(x,y,w)
 coarse=QuarterModel(cx,cy,cw,edge=5000.)
 angles=np.linspace(0,90,19)
 vals=[coarse.at(a)['f_pp'] for a in angles]
 roots=[]
 for i in range(len(angles)-1):
  if abs(vals[i])<.001:roots.append(float(angles[i]))
  if vals[i]*vals[i+1]<0:
   roots.append(float(brentq(lambda t:coarse.at(t)['f_pp'],float(angles[i]),float(angles[i+1]),xtol=1e-5)))
 if not roots:roots=[float(angles[int(np.argmin(np.abs(vals)))])]
 # Root selection nearest 0/90 (record all coarse candidates).
 roots.sort(key=lambda a:(min(a,90-a),a))
 fine=QuarterModel(x,y,w,edge=1000.)
 exact_results=[]
 for approx in roots[:4]:
  angle_low=max(0.,approx-3.);angle_high=min(90.,approx+3.)
  f1=fine.at(angle_low)['f_pp'];f2=fine.at(angle_high)['f_pp']
  if f1*f2<0:
   angle=float(brentq(lambda t:fine.at(t)['f_pp'],angle_low,angle_high,xtol=1e-5))
  else:
   angle=float(min([angle_low,approx,angle_high],key=lambda t:abs(fine.at(t)['f_pp'])))
  exact_results.append(fine.at(angle))
 exact_results.sort(key=lambda r:(r['deviation_pp']>0.10,min(r['theta_deg'],90-r['theta_deg'])))
 best=exact_results[0]
 # Fail rather than fabricate precision.
 if best['deviation_pp']>0.10:raise RuntimeError('No root within 0.10 percentage points; inspect angles / widen scan')
 return best, [{'theta_deg':float(x['theta_deg']),'max_deviation_pp':float(x['deviation_pp'])} for x in exact_results]

def sector_geom(q,theta,land):
 t=np.deg2rad(theta);u=np.array([np.cos(t),np.sin(t)]);v=np.array([-np.sin(t),np.cos(t)])
 Q=np.array(q)
 bounds=land.bounds;R=5*max(max(abs(Q[0]-bounds[0]),abs(Q[0]-bounds[2])),max(abs(Q[1]-bounds[1]),abs(Q[1]-bounds[3])))+1e6
 result=[]
 for a,b in [(u,v),(-u,v),(-u,-v),(u,-v)]:
  pts=np.array([Q,Q+a*R,Q+(a+b)*R,Q+b*R]);poly=Polygon(pts)
  sect=shapely.intersection(land,poly)
  result.append(sect)
 return result

