# TÜBİTAK 4008 Etkileşimli Proje Analiz Portalı — Ürün Gereksinimleri ve Mimari Dokümanı (PRD)

## 1. Ürünün Amacı ve Stratejik Konumlandırma
Bu portal, 2022–2026 döneminde TÜBİTAK 4008 kapsamında desteklenen **215 doğrulanmış projeyi** (toplam 287 kabulün %74,9'u) tek bir etkileşimli analiz arayüzünde birleştirir. Temel kullanıcı hedefi; yeni bir TÜBİTAK 4008 (2026 – 5. Çağrı) projesi geliştirirken:
1. Benzer projeleri saniyeler içinde tespit ederek **C.1.h (Benzerlik) ret riskini** sıfırlamak,
2. Özellikle **Yapay Zekâ merkezli projelerde** (14 doğrulanmış proje) hangi araçların ve hedef kitlelerin doygunlaştığını, hangilerinin boşta kaldığını görmek,
3. Geçmiş ret raporu ve OPUS analizindeki yapısal dersleri (6 Kırmızı Alarm) tasarım aşamasında kontrol etmek,
4. Seçilen referans projeleri doğrudan PBS **"Yararlanılan (İncelenen) Projeler" (600 kelime)** ve **"Yararlanılan Kaynaklar" (700 kelime)** taslağına dönüştürmektir.

## 2. Veri Şeması (`data/projects_215.json`)
Her proje nesnesi aşağıdaki alanları eksiksiz taşır:

| Alan Adı | Tip | Açıklama |
| :--- | :--- | :--- |
| `id` | `string` | Benzersiz kayıt kimliği (`T4008-001` .. `T4008-215`) |
| `call_period` | `string` | Çağrı dönemi (`1. Çağrı (2022/1)` .. `4. Çağrı (2025/1)`) |
| `call_year` | `number` | Çağrı açılış yılı (`2022`, `2023`, `2024`, `2025`) |
| `project_code` | `string \| null` | TÜBİTAK proje numarası (örn. `126B582`, `222B089`) |
| `title` | `string` | Projenin resmî adı |
| `lead_and_institution` | `string` | Yürütücü ve/veya yürütücü kurum adı |
| `institution_type` | `string` | Kurum türü (Üniversite, MEB, BİLSEM, Okul, RAM, Belediye, Bilim Merkezi, Kamu/Vakıf) |
| `city` / `region` | `string` | İl ve coğrafi bölge |
| `call_area` | `string` | TÜBİTAK 4008 5 Resmî Çağrı Alanından biri |
| `themes` | `string[]` | 8 ana konu kategorisinden çoklu etiketler |
| `is_ai_focused` | `boolean` | **Yapay Zekâ Merkezli** proje bayrağı (14 proje = `true`) |
| `ai_role` | `string \| null` | YZ kullanım rolü alt kategorisi |
| `disability_groups` | `string[]` | 10 TÜBİTAK tanı grubu + Yaşlılık/Nadir çoklu etiketleri |
| `group_structure` | `string` | `Tek Engel Grubu Odaklı` vs. `Çoklu Engel Grubu (Paralel/Karma)` |
| `stakeholders` | `string[]` | Hedef paydaşlar (ÖG Birey, Ebeveyn/Vasi, Öğretmen, Aday, Akran, Profesyonel) |
| `only_special_needs_bonus_potential` | `boolean` | Sadece ÖG bireylerden oluşma (+1 ek puan potansiyeli) |
| `family_model` | `string` | Aile/Vasi katılım kurgusu (OPUS K9 boyutu) |
| `implementation_methods` | `string[]` | Tablo 1 uyumlu yapılış şekilleri / pedagojik yöntemler |
| `summary_and_outputs` | `string` | Sahada yapılan somut işler, tarihler, katılımcı sayısı ve çıktılar |
| `is_recurring_series` / `series_name` | `boolean / string` | Tekrar desteklenen 15 seriden birine ait olup olmadığı |
| `has_academic_publication` / `publication_note` | `boolean / string` | Hakemli makale / bildiri çıktısı ve künyesi |
| `similarity_to_my_project` | `string` | Kullanıcının YZ + Bağımsız Yaşam vizyonuyla benzerlik düzeyi (`Yüksek`, `Orta`, `Düşük`) |
| `similarity_reasons` | `string[]` | Benzerlik gerekçeleri |
| `urls` | `Array<{label, url, type}>` | Doğrulanmış proje kartı, resmî PDF, akademik makale, üniversite haberi veya arşiv linkleri |

## 3. Eklenen Stratejik Kategoriler (TÜBİTAK 4008 Asistanı + OPUS Analizinden Türetilen)
Standart "konu / alan / yöntem" filtrelerine ek olarak, gerçek panel değerlendirmesinde puan getiren şu 7 özgün boyut veri setine işlenmiştir:
1. **YZ Rolü Alt Sınıflaması:** "Doğrudan ÖG Birey İçin YZ" vs. "Öğretmen/Ebeveyn Materyal Üretimi" vs. "YZ Sanat/Üretim" ayrımı (OPUS H10 yanlış etiketleme uyarısıyla uyumlu).
2. **+1 Ek Puan Potansiyeli:** Yalnızca özel gereksinimli bireyleri katılımcı alan projelerin filtrelenmesi.
3. **Aile / Vasi Katılım Modeli (OPUS K9):** Ebeveynlerin doğrudan katılımcı mı yoksa destekleyici/vasi mi olduğu.
4. **Grup Yapısı (OPUS K4):** Tek engel grubu vs. çoklu engel grubu yönetimi.
5. **Tekrar Desteklenen Seri Analizi (15 Seri):** Revize/devam projelerinin nasıl farklılaşarak yeniden kabul aldığının görülmesi.
6. **Hakemli Yayın & Ampirik Ölçme Kanıtı (OPUS K6–K7):** Kontrol grupsuz ölçme tasarımı yapan ve DergiPark/IOJET/AVESİS yayını üreten 13 proje.
7. **Benim Projemle Benzerlik & PBS Sepeti:** Seçilen projeleri 600 kelimelik PBS "Yararlanılan Projeler" formatına dönüştürme.

## 4. Bilgi Mimarisi ve Kullanıcı Akışı
- **Üst Bar:** Portal başlığı, canlı veri kapsam rozeti (`215/287 Doğrulanmış Proje`), PBS Sepeti sayacı, Erişilebilirlik Kontrast/Yazı Boyutu kontrolleri.
- **6 Ana Sekme:** `Proje Kaşifi` | `YZ Laboratuvarı` | `Analitik & Fırsat Haritası` | `Seri & Akademik Yayınlar` | `Karşılaştırma & PBS Üretici` | `2026 Kural & OPUS Kalkanı`.
- **Kalıcılık:** Kullanıcının sepete eklediği projeler, proje bazlı ilham/farklılaşma notları ve 6 Kırmızı Alarm işaretlemeleri `localStorage` üzerinde saklanır; JSON olarak yedeklenip geri yüklenebilir.

## 5. Yayınlama (Deployment) ve Genişletme
- Proje statik SPA (React + Vite) olarak inşa edilir; sıfır sunucu maliyetiyle **Vercel** veya **GitHub Pages** üzerinde 1 dakikada yayına alınabilir.
- İleride `4000.tubitak.gov.tr` portalındaki kalan 72 arşiv projesi veya 2026/5. Çağrı sonuçları eklendiğinde yalnızca `projects_215.json` dosyasına yeni nesneler eklenmesi yeterlidir; tüm grafikler ve filtre sayıları dinamik olarak güncellenir.
