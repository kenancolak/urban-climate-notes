export const heatAtlasTurkishTitle = 'Tamam da neresi sıcak?';

export const heatAtlasTurkishCountries: Record<string, { name: string; summary: string; markers: [string, string] }> = {
  turkiye: {
    name: 'Türkiye',
    summary: 'Türkiye’de alan ağırlıklı sıcak gün sayısı 15,61’den 14,73’e düştü. 35 °C’nin en sık aşıldığı hücre Şırnak’ın Silopi ilçesinde, geçmiş ortalamaya göre en büyük artış ise Edirne’nin Meriç ilçesinde görüldü. Batı Trakya’da ve Ege’nin bazı kesimlerinde artış vardı. İç Anadolu’nun bazı kesimlerinde ve güneydoğu sınırı boyunca yer yer geçmiş ortalamadan daha az sıcak gün görüldü.',
    markers: [
      'Edirne’nin Meriç ilçesindeki Rahmanca yakınında geçmiş ortalama 23,1 gündü. 2026’da 44 güne çıktı (+20,9 gün).',
      'Şırnak’ın Silopi ilçesindeki Ortaköy yakınında 110 günle Türkiye’nin en yüksek sayısı görüldü. Aynı hücrenin geçmiş ortalaması 118,9 gündü.',
    ],
  },
  france: {
    name: 'Fransa',
    summary: 'Korsika dâhil metropoliten Fransa’da alan ağırlıklı sıcak gün sayısı 1,88’den 23,45’e çıktı. Geçmişte daha sınırlı bir alanda görülen 35 °C üzeri günler, 2026’da ana karanın daha geniş bir bölümüne yayıldı.',
    markers: [
      'Nîmes’in kuzeyinde, Uzès yakınındaki hücrede geçmiş ortalamaya göre 62,2 gün daha fazla görüldü.',
      'Uzès yakınındaki aynı hücre, 13,8 günlük geçmiş ortalamaya karşılık 76 günle 2026’nın en yüksek sayısına ulaştı.',
    ],
  },
  germany: {
    name: 'Almanya',
    summary: 'Almanya’da alan ağırlıklı sıcak gün sayısı 0,42’den 4,19’a çıktı. En fazla sıcak gün ile geçmişe göre en büyük artış, ülkenin güneybatısındaki iki ayrı hücrede görüldü.',
    markers: [
      'Yukarı Ren boyunca, Meißenheim yakınındaki hücrede geçmiş ortalamaya göre 19,0 gün daha fazla görüldü.',
      'Scheibenhardt yakınındaki hücre 21 günle ilk sırada yer aldı.',
    ],
  },
  'united-kingdom': {
    name: 'Birleşik Krallık',
    summary: '35 °C üzeri günler güney İngiltere ile sınırlı kaldı. Ülkeyle kesişen 187 hücrenin 12’si eşiği en az bir kez aştı. Alan ağırlıklı artış ülke genelinde 0,14 gün oldu.',
    markers: [
      'Broad Hinton yakınındaki hücrede geçmiş ortalamaya göre 2,0 gün daha fazla görüldü.',
      'Broad Hinton ve Compton yakınındaki iki hücre, ikişer günle ilk sırayı paylaştı.',
    ],
  },
  spain: {
    name: 'İspanya',
    summary: 'İspanya’da alan ağırlıklı sıcak gün sayısı 17,0’dan 38,8’e çıktı. En yüksek sayı güneydeki Carmona yakınında, geçmişe göre en büyük artış ise kuzeydoğudaki Alcanó yakınında görüldü.',
    markers: [
      'Alcanó yakınındaki hücrede geçmiş ortalamaya göre 53,9 gün daha fazla görüldü.',
      'Carmona yakınındaki hücre, 70,5 günlük geçmiş ortalamaya karşılık 97 günle ilk sırada yer aldı.',
    ],
  },
  netherlands: {
    name: 'Hollanda',
    summary: 'Hollanda’nın Avrupa’daki topraklarında alan ağırlıklı sıcak gün sayısı 0,05’ten 0,51’e çıktı. Nüfus katmanında batıdaki yoğun kent kuşağı öne çıkıyor. En büyük sıcak gün artışı ise güneydoğuda, Limburg sınırında görüldü.',
    markers: [
      'Herkenbosch yakınındaki hücrede geçmiş ortalamaya göre 5,5 gün daha fazla görüldü.',
      'Herkenbosch yakınındaki aynı hücre, 0,5 günlük geçmiş ortalamaya karşılık 6 günle ilk sırada yer aldı.',
    ],
  },
  italy: {
    name: 'İtalya',
    summary: 'İtalya’da alan ağırlıklı sıcak gün sayısı 7,0’dan 25,8’e çıktı. Sicilya ve Sardinya’nın bazı kesimlerinde geçmiş ortalama da yüksekti. Haritanın fark paneli, 2026’daki sıcak günlerin yerel ortalamayı en çok nerede aştığını gösteriyor.',
    markers: [
      'Sarteano yakınındaki hücrede geçmiş ortalamaya göre 57,7 gün daha fazla görüldü.',
      'Sarteano yakınındaki aynı hücre, 13,3 günlük geçmiş ortalamaya karşılık 71 günle ilk sırada yer aldı.',
    ],
  },
  poland: {
    name: 'Polonya',
    summary: 'Polonya’da alan ağırlıklı sıcak gün sayısı 0,48’den 4,26’ya çıktı. 35 °C’nin geçmişte seyrek aşıldığı yerlerde birkaç ek sıcak gün bile yerel ortalamadan belirgin bir sapma yarattı.',
    markers: [
      'Tarnobrzeg ile Stalowa Wola arasındaki Grębów yakınında, geçmiş ortalamaya göre 9,6 gün daha fazla görüldü.',
      'Grębów yakınındaki aynı hücre 11 günle ilk sırada yer aldı.',
    ],
  },
};

export const heatAtlasTurkishMethod = `
Her ülkenin haritası üç panelden oluşuyor. İlk ikisi sıcak gün sayısını, üçüncüsü 2026’nın yerel geçmiş ortalamasından ne kadar saptığını gösteriyor.

1. **35 °C’yi aşan günleri say.** [NASA POWER](https://power.larc.nasa.gov/docs/services/api/temporal/daily/) verisinden, 0,5° × 0,625° boyutundaki her hücre için 2 metre yükseklikteki günlük en yüksek hava sıcaklığını al. İlk panelde 1 Ocak–2 Aralık 2026 arasında (UTC) sıcaklığın 35 °C’yi aştığı günler sayılıyor. 2026 verisinin bir bölümü geçici.
2. **Yerel geçmiş ortalamayı hesapla.** 1991–2020 arasındaki her yıl için aynı takvim aralığında, 29 Şubat’ı atlayarak eşik üstü günleri say. Her hücrede 30 yıllık sayımların ortalamasını al. İlk iki panel ülke içinde aynı renk ölçeğini kullanıyor.
3. **Farkı göster.** 2026’daki gün sayısından geçmiş ortalamayı çıkar. Turuncu tonlar daha fazla, mavi tonlar daha az sıcak günü gösteriyor. 1 numara en büyük artışı, 2 numara 2026’daki en yüksek gün sayısını işaretliyor. İkisi aynı hücreye denk gelirse birlikte gösteriliyor. Eşit en yüksek değerler ayrı ayrı işaretleniyor.
4. **Nüfusla birlikte oku.** Son panelde [GHSL 2025](https://human-settlement.emergency.copernicus.eu/downloadWizard.php) verisindeki 1 km’lik hücreler noktalarla gösteriliyor. Nokta büyüdükçe hücrede yaşayan kişi sayısı artıyor. Ülke geneli fark hesaplanırken sıcaklık hücreleri, haritalanan sınır içinde kalan alanlarına göre ağırlıklandırılıyor.

35 °C eşiği bütün ülkelerde aynı. Renk aralıkları ülkeye göre değişebildiği için ülkeleri karşılaştırırken lejanttaki gün sayılarına bak. Sıcaklık sayıları model hücrelerine ait. Yer adları bu hücrelerin konumunu tarif etmeye yardımcı oluyor. Nüfus noktaları, sıcak hava ile yerleşimlerin nerede kesiştiğini gösteriyor. Sağlık, konut koşulları ve serinleme olanakları da yerel kırılganlığı etkiliyor.
`;
