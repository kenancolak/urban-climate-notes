"""Exact uniform-square population median and quadrant mass integration.
Adapted from the tested Türkiye WorldPop 2025 pilot. Positive pixel counts
assigned to 1 km equal-area cells; uniform population within each square.
"""
import math
import numpy as np
from scipy.optimize import brentq

def uniform_sum_cdf(z, a, b):
    """CDF of U(-a,a)+U(-b,b), each a,b>=0, fully vectorized."""
    if min(a,b)<1e-7:
        return np.clip((z+max(a,b))/(2*max(a,b)),0.,1.)
    # cancelation-free for values outside support
    z=np.asarray(z,dtype=np.float64)
    p=np.maximum(z+a+b,0)**2-np.maximum(z+a-b,0)**2
    p-=np.maximum(z-a+b,0)**2
    p+=np.maximum(z-a-b,0)**2
    return np.clip(p/(8*a*b),0.,1.)


def clip_poly(poly, an, bn, limit):
    """Sutherland-Hodgman clipping by an*x + bn*y <= limit."""
    if len(poly)==0:return []
    out=[]
    prev=poly[-1];pval=an*prev[0]+bn*prev[1]-limit
    for cur in poly:
        val=an*cur[0]+bn*cur[1]-limit
        if (val<=0) != (pval<=0):
            den=pval-val
            if den:
                t=pval/den
                out.append((prev[0]+t*(cur[0]-prev[0]),prev[1]+t*(cur[1]-prev[1])))
        if val<=0:out.append(cur)
        prev,pval=cur,val
    return out


def double_cross_area_fraction(du, dv, c, s, edge=1000.):
    """Share of projected square satisfying U<=mu and V<=nu, where
       du=mu-U(center); dv=nu-V(center).
    """
    h=edge/2.
    poly=[(-h,-h),(h,-h),(h,h),(-h,h)]
    poly=clip_poly(poly,c,s,du)
    poly=clip_poly(poly,-s,c,dv)
    if len(poly)<3:return 0.
    xx=np.array([p[0] for p in poly]);yy=np.array([p[1] for p in poly])
    return float(np.clip(abs(np.dot(xx,np.roll(yy,-1))-np.dot(yy,np.roll(xx,-1)))/2/edge**2,0,1))

class QuarterModel:
    def __init__(self, x,y,w, edge=1000.):
        self.x=np.asarray(x,dtype='float64');self.y=np.asarray(y,dtype='float64');self.w=np.asarray(w,dtype='float64');self.total=float(self.w.sum());self.edge=edge
        assert len(x)==len(w) and np.all(w>0)
        self.cache={}
    def projection(self,theta):
        t=np.radians(theta);c=float(np.cos(t));s=float(np.sin(t))
        return self.x*c+self.y*s,-self.x*s+self.y*c,c,s
    def median(self, v, a,b):
        order=np.argsort(v,kind='stable');vv=v[order];ww=self.w[order];cum=np.r_[0.,np.cumsum(ww,dtype='float64')]
        R=a+b
        k=np.searchsorted(cum,self.total/2,'left')-1
        center=float(vv[np.clip(k,0,len(vv)-1)])
        def mass(z):
            lo=int(np.searchsorted(vv,z-R,side='right'))
            hi=int(np.searchsorted(vv,z+R,side='left'))
            return cum[lo]+float(np.dot(ww[lo:hi],uniform_sum_cdf(z-vv[lo:hi],a,b)))
        left=center-R-1000.;right=center+R+1000.
        # robust bracket, weighted point median must be within +-R of continuous line
        while mass(left)>self.total/2:left-=1000
        while mass(right)<self.total/2:right+=1000
        return float(brentq(lambda z:mass(z)-self.total/2,left,right,xtol=0.0001)),mass
    def at(self,theta,record=False):
        theta=float(theta)
        key=round(theta,11)
        if key in self.cache:return self.cache[key]
        uu,vv,c,s=self.projection(theta)
        a=self.edge/2*abs(c);b=self.edge/2*abs(s);R=a+b
        mu,umass=self.median(uu,a,b)
        nu,vmass=self.median(vv,b,a)
        du=mu-uu;dv=nu-vv
        low_u=(du>=R);low_v=(dv>=R)
        crossing_u=(abs(du)<R);crossing_v=(abs(dv)<R)
        # weight of lower-left (U<=mu and V<=nu) quadrant
        w3=float(self.w[low_u & low_v].sum())
        indices=np.flatnonzero(crossing_u & low_v)
        if len(indices):w3+=float(np.dot(self.w[indices],uniform_sum_cdf(du[indices],a,b)))
        indices=np.flatnonzero(low_u & crossing_v)
        if len(indices):w3+=float(np.dot(self.w[indices],uniform_sum_cdf(dv[indices],b,a)))
        both=np.flatnonzero(crossing_u & crossing_v)
        if len(both):
            frac=np.array([double_cross_area_fraction(du[i],dv[i],c,s,edge=self.edge) for i in both])
            w3+=float(np.dot(self.w[both],frac))
        low_u_mass=umass(mu)
        low_v_mass=vmass(nu)
        w2=low_u_mass-w3
        w4=low_v_mass-w3
        w1=self.total-w2-w3-w4
        q=np.array([w1,w2,w3,w4])
        rotq=np.array([mu*c-nu*s,mu*s+nu*c])
        out=dict(theta_deg=theta,mu=mu,nu=nu,Q_x=float(rotq[0]),Q_y=float(rotq[1]),
                 total=self.total,q_pop=q,shares=q/self.total*100,
                 f_pp=float(q[2]/self.total*100-25),deviation_pp=float(np.max(abs(q/self.total*100-25))),
                 double_cross_cells=len(both),median_u_mass=low_u_mass,median_v_mass=low_v_mass)
        self.cache[key]=out
        return out

