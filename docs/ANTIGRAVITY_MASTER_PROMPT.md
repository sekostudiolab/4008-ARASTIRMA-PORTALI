# GOOGLE ANTIGRAVITY MASTER PROMPT — TÜBİTAK 4008 PROJE ANALİZ VE TASARIM PORTALI

Aşağıdaki promptu doğrudan Google Antigravity'ye yapıştırarak, bu klasördeki doğrulanmış JSON veri setlerini (`data/projects_215.json` ve `data/program_meta_2026.json`) kullanan etkileşimli web portalını sıfırdan inşa ettirebilirsin.

---

```markdown
Sen kıdemli bir Full-Stack Frontend Mimarı, Veri Görselleştirme Uzmanı ve Erişilebilirlik (WCAG 2.1 AA / UDL) Mühendisisin.

Bu çalışma alanındaki hazır, doğrulanmış veri dosyalarını (`data/projects_215.json` ve `data/program_meta_2026.json`) kullanarak **"TÜBİTAK 4008 Stratejik Proje Analiz ve İlham Portalı (2022–2026)"** adlı, tamamen istemci tarafında çalışan (static deploy: Vercel / GitHub Pages uyumlu), modern, hızlı ve son derece işlevsel bir etkileşimli web uygulaması inşa et.

## 1. TEKNOLOJİ YIĞINI VE MİMARİ KURALLAR
- **Framework:** React (Vite + TypeScript) + Tailwind CSS + Lucide Icons + Recharts (grafikler için).
- **Veri Kaynağı Kuralı (KRİTİK — SIFIR HALÜSİNASYON):**
  - Projeleri asla uydurma veya kısaltma! Doğrudan `data/projects_215.json` dosyasındaki **215 projenin tamamını** ve `data/program_meta_2026.json` dosyasındaki tüm istatistik, kural, boşluk ve araç verilerini import ederek kullan.
  - Her projenin `urls` dizisindeki gerçek linkleri (TÜBİTAK Proje Kartı, Resmî PDF, DergiPark/IOJET/AVESİS Akademik Yayın, Üniversite/Basın Haberi, TÜBİTAK Arşiv Portalı) tıklanabilir rozetler (`target="_blank" rel="noopener noreferrer"`) olarak göster.
- **Tasarım Dili ve Erişilebilirlik:**
  - Editorial, temiz, akademik-stratejik bir dashboard estetiği kullan (açık tema varsayılan + yüksek kontrastlı erişilebilirlik modu + yazı boyutu büyütme seçeneği).
  - Renk paleti: Koyu lacivert/slate ana zemin vurguları (`#0F172A`, `#1E3A5F`), YZ merkezli projeler için belirgin indigo/mor rozet (`#4F46E5`), stratejik fırsat/boşluklar için zümrüt yeşil (`#059669`), 2026 kural/kırmızı alarm uyarıları için kehribar/kırmızı (`#D97706`, `#DC2626`).
  - Tüm arayüz, başlıklar, filtreler, grafik etiketleri ve dışa aktarım çıktıları **%100 doğal Türkçe** olmalıdır.

## 2. ANA NAVİGASYON (6 ETKİLEŞİMLİ MODÜL / SEKME)

### Modül 1: Proje Kaşifi (215 Proje Çok Boyutlu Filtreleme ve Arama)
- **Anlık Arama Çubuğu:** Proje kodu (`126B582` vb.), proje adı, yürütücü/kurum, şehir veya yapılan iş açıklamasında Türkçe karakter duyarlı anlık arama.
- **Hızlı Vurgu Filtreleri (Tek Tık Toggle Çipleri):**
  1. `🤖 Sadece YZ Merkezli Projeler (14)` — Tıklandığında YZ alt rolü filtresini de açsın (`Doğrudan ÖG Birey/Aile YZ`, `Öğretmen/Ebeveyn YZ Materyal`, `YZ Sanat/Üretim`).
  2. `🎯 Benim Projemle Yüksek Benzerlik (18)` — Kendi YZ + Bağımsız Yaşam projesi için doğrudan referans/farklılaşma projeleri.
  3. `📄 Hakemli Akademik Yayını Olanlar (13)` — PBS Kaynakça için yüksek değerli projeler.
  4. `🔁 Tekrar Desteklenen Seri Projeler (31 kayıt / 15 seri)` — Sürdürülebilirlik ve revizyon başarısı örnekleri.
  5. `⭐ +1 Ek Puan Potansiyelli (Sadece ÖG Birey)` — Katılımcısı yalnızca özel gereksinimli bireylerden oluşan projeler.
- **Çoklu Katmanlı Sol/Üst Filtre Paneli (AND/OR kombinasyonlu):**
  - **Çağrı Dönemi:** 1. Çağrı (2022/1), 2. Çağrı (2023/1), 3. Çağrı (2024/1), 4. Çağrı (2025/1)
  - **Konu / Tema Kategorisi (8 Ana Tema):** Yapay Zekâ Merkezli, Doğa/Ekoterapi/İklim, STEM/STEAM/Yardımcı Teknoloji, Sanat/Drama/Kültür, Bağımsız Yaşam/İstihdam/Kent, Öğretmen/Aile/Akran, Sağlık/Rehabilitasyon/Spor, Afet/Güvenlik/Mahremiyet
  - **TÜBİTAK 5 Resmî Çağrı Alanı:** Doğa Bilimleri, Mühendislik ve Teknoloji, Sosyal ve Beşeri Bilimler, Tarımsal Bilimler, Tıbbi Bilimler
  - **10 Özel Gereksinim Tanı Grubu + Yaşlılık/Nadir:** Zihin, OSB, ÖÖG, DEHB, Görme, İşitme, Fiziksel, Dil-Konuşma, Duygu-Davranış, Çoklu/Nadir, Yaşlılık/Kognitif
  - **Yapılış Şekli (Tablo 1 Etkileşimli Yöntemler):** Yapay Zekâ/Üretken YZ, Doğa/Saha/Ekoterapi, STEM/Kodlama/Deney, Yardımcı Teknoloji/3D/VR/NFC, Yaratıcı Drama/Tiyatro/Sanat, Eğitsel Oyun/İstasyon, Gerçek Yaşam Simülasyonu/Uygulama Evi/Staj, Akran Aracılı/Tersine Kaynaştırma, Klinik/Terapi/Spor
  - **Grup Yapısı (OPUS K4 Filtresi):** Tek Engel Grubu Odaklı vs. Çoklu Engel Grubu (Paralel/Karma)
  - **Aile / Vasi Katılım Modeli (OPUS K9 Filtresi):** ÖG Birey + Ebeveyn/Vasi Birlikte, Doğrudan Ebeveyn Odaklı, Aile Katılımı Yok/Dolaylı
  - **Kurum Türü:** Üniversite, MEB (İl/İlçe MEM), BİLSEM, Özel Eğitim/Resmî Okul, RAM, Belediye, Bilim Merkezi, Kamu/HEM/Vakıf
  - **Coğrafi Bölge & İl**
- **Görünüm Seçenekleri:** Kart Görünümü (Grid) ve Kompakt Tablo Görünümü (sıralanabilir) + filtrelenmiş sonucu **CSV/JSON indir** butonu.
- **Proje Detay Çekmecesi (Drawer / Modal):**
  - Tıklanan projenin tüm kategorik etiketleri, yapılan işler özeti, akademik yayın notu (varsa), seri bilgisi (varsa), benzerlik gerekçesi ve **tüm doğrulanmış web/arşiv/makale linkleri**.
  - **"Karşılaştırma & PBS Sepetine Ekle" Butonu:** Kullanıcı beğendiği veya kendi projesine benzeyen projeleri sepete ekleyebilsin (`localStorage` kalıcı kayıt + kişisel not ekleme alanı!).

### Modül 2: 🤖 YZ Merkezli Projeler ve Araç Laboratuvarı
- 14 doğrulanmış YZ merkezli projenin yıllara göre sıçramasını (1 → 1 → 2 → 10) gösteren özel grafik ve alt rol kırılımı.
- Her YZ projesinin kullandığı araçları, hedef grubunu, neyi başardığını ve **"Benim Projem Bundan Nasıl Farklılaşabilir?"** not alanını sunan karşılaştırmalı kartlar.
- `program_meta_2026.json` içindeki **Yeni Nesil Türkçe/Ücretsiz YZ Araç Uygunluk Matrisi** (Görme, İşitme, Zihin/ÖÖG, OSB için önerilen doğrulanmış araçlar vs. OPUS analizinde elenen yabancı/ücretli/yanlış etiketli araçlar uyarısı).
- Önceki başvuruda atıf yapılan ek YZ projeleri (`125B579`, `124B115`) için ayrı "Arşivden Ek Referanslar" bilgi bandı.

### Modül 3: 📊 Analitik Dashboard ve Fırsat (Boşluk) Haritası
- Üst KPI kartları: Toplam Desteklenen (287), Doğrulanmış Envanter (215 / %74,9), 2026 Destek Limiti (545.000 TL), Azami Süre (7 Ay), YZ Projesi Artışı (4. Çağrıda 10 proje).
- Etkileşimli Recharts grafikleri (tıklandığında Proje Kaşifi'ni ilgili kategoriye filtreleyebilen!):
  1. Çağrılara göre desteklenen proje sayısı & bütçe tavanı trend grafiği (2022–2026).
  2. Tema dağılımı ve 4. çağrıda yükselen temalar.
  3. 10 Tanı Grubuna göre yoğunluk grafiği (yığılma olanlar vs. boşluk olanlar).
  4. Kurum türü ve Coğrafi Bölge dağılımı.
- **Stratejik Boşluk (Fırsat) Kartları:** Yetişkinlik/Yaşlılık (%0,9), Dil-Konuşma (%0,9), Çoklu/Nadir (%1,9), Fiziksel/Görme/İşitme YZ açığı, Afet/Güvenlik (%5,1) ve Belediye yürütücülüğü (%1,1) alanlarını "Yüksek Özgünlük Fırsatı" olarak vurgula.

### Modül 4: 🔁 Seri Projeler ve Akademik Yayın Kanıtları
- **15 Tekrar Desteklenen Seri Proje Matrisi:** Aynı projenin 2., 3. veya 4. kez destek alırken nasıl farklılaştığını (yeni kohort, yeni tanı grubu, YZ/3D ekleme, komşu ile taşıma) gösteren kartlar.
- **Hakemli Yayınlar ve Ampirik Bulgular Paneli:** DergiPark, IOJET ve AVESİS makalelerinin örneklem, ölçme yöntemi (kontrol grupsuz ön–son test, emoji kartları, Wilcoxon vb.) ve saha çıkarımlarını listele; her biri için **"APA 7 / PBS Kaynakça Notu Kopyala"** butonu ekle.

### Modül 5: ⚖️ Karşılaştırma ve PBS "Yararlanılan Projeler" Üreticisi (Çalışma Masam)
- Kullanıcının Proje Kaşifi'nden sepete eklediği projeleri yan yana karşılaştırma tablosu.
- Her seçili proje için kullanıcının doldurabileceği 2 kısa alan:
  1. *Bu projeden ne ilham aldık?*
  2. *Bizim projemizin ölçülebilir özgün farkı nedir?*
- **Tek Tıkla PBS Metin Taslağı Üretici:** Seçilen projeleri, TÜBİTAK 4008 PBS **"Yararlanılan (İncelenen) Projeler" (600 kelime sınırı)** bölümüne uygun karşılaştırmalı özet metni + canlı kelime sayacı (`0 / 600 kelime`) + Markdown/TXT kopyalama butonuyla oluştur.

### Modül 6: 🛡️ 2026 Mevzuat, 6 Kırmızı Alarm ve OPUS Ret Kalkanı
- **2026 (5. Çağrı) Hızlı Parametre Kartları:** 545.000 TL üst limit, %15 Makine-Teçhizat (81.750 TL), %3 Baskı (16.350 TL), Max 7 Ay, **Min 4 Gün Etkinlik Dönemi** (1 günlük taslaklara karşı kırmızı uyarı!), 8 Puan Kotası, Zorunlu Sağlık Personeli, +1 Ek Puan Kuralı.
- **İnteraktif Öz-Denetim Kontrol Listesi (`localStorage` kayıtlı):**
  - 6 Kırmızı Alarm denetimi (OPUS ret analizinden türetilmiş).
  - 13 PBS Bölümü Kelime Sınırı Referans Tablosu (hedef %85–%95 bantlarıyla).
  - TÜBİTAK 4008 7 Çağrı Amacı Eşleştirme Seçicisi (`ÇA-1`..`ÇA-7` — "kısmen uyumlu" eleştirisini önlemek için).

## 3. KALİTE VE DOĞRULAMA KRİTERLERİ
- Uygulamayı geliştirirken önce `data/projects_215.json` ve `data/program_meta_2026.json` dosyalarını `src/data/` altına taşı veya doğrudan import et.
- Mobil, tablet ve geniş ekran (UltraWide 34" dâhil) uyumlu responsive tasarım kur (`max-w-[1600px] mx-auto` konteyner ile geniş ekranda ferah çok sütunlu görünüm).
- `npm run build` komutunu çalıştırıp TypeScript ve üretim derlemesinde sıfır hata olduğunu doğrula.
```
