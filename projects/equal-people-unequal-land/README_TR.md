# Equal People, Unequal Land

Bir ülke adı girerek 2025 WorldPop nüfusuyla dört adet 90° sektör hesaplar. İlk çalıştırmada kaynaklar indirilir ve SQLite veri tabanı oluşturulur.

## Çalıştırma

Python 3.11 veya üstü ile, bu klasörde bir kez:

```bash
python -m pip install -r requirements.txt
```

Her ülke için:

```bash
python atlas.py
```

Komut ülke adını sorduğunda çalışmak istediğiniz ülkeyi yazın. Ülke adını komut satırında da belirtebilirsiniz. Örneğin çalışmak istediğiniz ülke Polonya ise şu komutu kullanın:

```bash
python atlas.py Polonya
```

İngilizce ülke adları, ISO3 kodları ve kodda tanımlı Türkçe ülke adları kullanılabilir. Birden fazla kelimeden oluşan adları tırnak içine alın. Yeni ülke için kaynaklara ağ bağlantısı gerekir.

## Çıktılar

- `equal_atlas.sqlite` ülke ve yıl bazında nüfus, sektör, şehir, ticaret ve kaynak tablolarını tutar. Aynı ülke ve yıl yeniden çalıştırıldığında ilgili satırlar güncellenir.
- `results/<ISO3>/` seçilen ülkenin analiz haritasını (1080×1350), sektör/şehir/ticaret CSV dosyalarını, sektör GeoJSON'unu, özeti ve kaynak listesini içerir.
- `sources/<ISO3>/` seçilen ülkenin ham girdilerini içerir. Her kaynağın URL'si, SHA‑256 değeri ve dosya boyutu kaydedilir. Aynı kaynaklar tekrar kullanılır. Güncelleme için yeni bir çalışma dizini seçilebilir (`--root yeni_klasor`).

## Nasıl hesaplanır?

- Nüfus, WorldPop Global2 R2025A v1 2025, 1 km constrained UN-adjusted rasterından alınır. geoBoundaries ADM0 sınırı, kaynak piksel merkezlerini seçer. Sayımlar eş alanlı Lambert Azimutal koordinat sisteminde 1 km hücrelere toplanır. Çizgilerin kestiği hücreler tekdüze hücre içi nüfus varsayımıyla paylaştırılır. Taranan açı adayları arasında hedefe uyan ve eksenlere en yakın bulunan çözüm seçilir. Hedef sapma en fazla 0,10 yüzde puandır.
- Paftadaki kapsam yüzdesi, ulusal kaynak rasterındaki pozitif nüfusun analiz sınırı içinde kalan oranıdır. Alan payları ADM0 poligonunun içindeki alanı gösterir ve iç suları içerebilir. G sınır alanı ağırlık merkezi, P nüfus ağırlık merkezi, Q kesişimdir. Q1–Q4 sırası döndürülmüş eksenlerde kuzeydoğudan saat yönünün tersine gider.
- Şehir paneli GeoNames'teki nüfus değeri bulunan yerleşimleri sıralar. Değerler farklı tarihlerden gelebilir. Türkiye paftasındaki TÜİK il toplamlarından farklı bir coğrafi birim ve kaynak kullanılır.
- Ticaret paneli UN Comtrade'ın 2025 mal ihracatı ve ithalatı toplamlarına göre iki akımı da bildirilen ilk 10 bireysel ekonomiyi seçer. Pusula, G'den Natural Earth'teki ortağın en büyük kara parçasının eş alanlı ağırlık merkezine WGS84 doğrultusunu gösterir. Çizgi uzunluğu ticaret tutarıyla orantılıdır. Kesikli çizgi G→Q doğrultusudur.
- Ülke sınırı veya 2025 rasterı bulunamazsa analiz durur. Şehir ya da ticaret kaynağı eksikse mevcut sektör analizi çıkar ve neden `summary.json` içinde görünür. Tarih çizgisini kapsayan geniş geometriler özel ülke profili gerektirir. Türkiye paftasıyla sayısal birebir eşleşme sınır ve şehir veri setleri eşitlendiğinde sınanabilir.
