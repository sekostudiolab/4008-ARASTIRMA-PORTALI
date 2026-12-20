# TÜBİTAK 4008 — Yeni Bulunan 70 Proje ve 130 Zenginleştirme Analiz Paketi (Gemini Neon İncelemesi İçin)

- **Oluşturulma Tarihi:** 2026-12-20 13:19
- **Kaynak:** `https://4000.tubitak.gov.tr` (`/4008`, `/projeler?destek_programi=9`, `/arsiv?destek_programi=9`) canlı taraması
- **Makine Okunur Eş JSON Dosyası:** `docs/yeni_bulunan_70_proje_ve_degisiklikler.json`
- **Amaç:** Yeni bulunan 70 projenin (`T4008-216`..`T4008-286`) ve mevcut 215 kayıttaki 130 zenginleştirmenin, geçici *"Yeni Eklenenler"* kategorisi yerine **TÜBİTAK 4008 Analiz Portalı'nın mevcut ana kategorilerine, YZ Laboratuvarına, Seri Projeler matrisine, Stratejik Boşluk oranlarına ve `program_meta_2026.json` istatistiklerine** sıfır halüsinasyon ve yüksek pedagojik/mevzuat doğruluğuyla yerleştirilmesini sağlamak.

## 1. Yönetici Özeti ve Kapsam Tablosu

| Gösterge | Önce (Başlangıç) | Sonra (Güncel) | Değişim |
| :--- | ---: | ---: | ---: |
| Toplam Doğrulanmış Proje | 215 | **285** | **+70 yeni proje** |
| 2022–2025 Toplam Desteklenen | 287 | 287 | — |
| Portal Kapsama Oranı | %74,9 | **%99,3** | **+24,4 puan** |
| Arşivde Endekslenmemiş Kalan | 72 | **2** | -70 |
| Proje Kodu Eksik (`null`) Kayıt | 62 | **5** | **-57 kod bulundu** |
| Mevcut Kayıtlardan Zenginleştirilen | — | **130** | 57 kod, 18 il, 25 yürütücü, 76 kurum türü, 96 URL seti |
| Otomatik Sınıflandırmada YZ Merkezli | 14 | **18** | **+4 aday (OPUS H10 denetimi gerekli)** |
| Tam (Kesintisiz) Resmî Özeti Çekilen Yeni Proje | — | **70 / 70** | %100 ham metin |

### Çağrı Bazlı Dağılım

| Çağrı Dönemi | Desteklenen | Başlangıç (215) | Yeni Eklenen | Güncel Toplam | Kapsam |
| :--- | ---: | ---: | ---: | ---: | ---: |
| 1. Çağrı (2022/1) | 42 | 42 | +0 | **42** | %100.0 |
| 2. Çağrı (2023/1) | 68 | 53 | +13 | **67** | %98.5 |
| 3. Çağrı (2024/1) | 80 | 50 | +30 | **80** | %100.0 |
| 4. Çağrı (2025/1) | 97 | 70 | +27 | **96** | %99.0 |

### Hâlâ Kodsuz (`project_code: null`) Kalan 5 Kayıt
- `T4008-050` (2. Çağrı (2023/1)) — İstanbul Fuat Sezgin Bilim ve Sanat Merkezinden Artı Bir Zenginlik (Berna Bengül Bursalıoğlu — İstanbul Fuat Sezgin BİLSEM, İstanbul)
- `T4008-093` (2. Çağrı (2023/1)) — Sayfaların Ötesinde: Kapsayıcı Kitaplardan Kapsayıcı Topluma (Sinop Ü. Eğitim F., Sinop)
- `T4008-143` (3. Çağrı (2024/1)) — Özel Öğrenciler Doğanın Kucağında Bilim Yolunda İlerliyor 2 (İzmir İl MEM (1. Faz Yürütücüsü; Arşiv Kaydı), İzmir)
- `T4008-144` (3. Çağrı (2024/1)) — Özel Gereksinimli Öğrenciler İçin Doğa Temelli Uygulamalar (Ardahan Ü., Ardahan)
- `T4008-145` (3. Çağrı (2024/1)) — Dijital Öyküler Açıklayıcı, Öğretmenim Kapsayıcı: Psikolojik Sağlamlık Sayesinde Akran Zorbalığına Hayır Demeyi Öğretiyoruz (Hatice Uysal Bayrak — Burdur MAKÜ / Niğde ÖHÜ, Niğde)

## 2. Portal Veri Şeması ve Geçerli Taksonomi Sözlüğü

Gemini Neon sınıflandırma çıktısında aşağıdaki **tam değer adlarını** birebir kullanmalıdır (yeni etiket icat edilmemeli, yalnızca gerçek veriye dayalı yeni `series_name` tanımlanabilir):

- **5 Resmî Çağrı Alanı (`call_area`):** `Doğa Bilimleri` | `Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler` | `Sosyal ve Beşeri Bilimler` | `Tarımsal Bilimler` | `Tıbbi Bilimler`
- **Konu / Temalar (`themes` — çoklu):** `Afet, Koruyucu Güvenlik, Mahremiyet & Dijital Güvenlik` | `Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme` | `Doğa, Ekoterapi, Tarım & İklim` | `Genel Kapsayıcı Bilim & Toplumsal Katılım` | `STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik` | `Sanat, Drama, Tiyatro & Kültürel Miras` | `Sağlık, Rehabilitasyon, Beslenme & Spor` | `Yapay Zekâ Merkezli` | `Öğretmen, Aile/Vasi & Akran Ekosistemi`
- **Tanı Grupları (`disability_groups` — çoklu):** `DEHB` | `Dil ve Konuşma Bozukluğu` | `Duygu ve Davranış Bozukluğu` | `Fiziksel Yetersizlik` | `Genel / Çoklu Özel Gereksinim` | `Görme Yetersizliği` | `Otizm Spektrum Bozukluğu (OSB)` | `Yaşlılık / Kognitif Yetersizlik` | `Zihin Yetersizliği` | `Çoklu / Nadir Yetersizlik & Hastalıklar` | `Özel Öğrenme Güçlüğü (ÖÖG)` | `İşitme Yetersizliği`
- **Grup Yapısı (`group_structure`):** `Genel / Karma Özel Gereksinim` | `Tek Engel Grubu Odaklı` | `Çoklu Engel Grubu (Paralel/Karma)`
- **Aile/Vasi Modeli (`family_model`):** `Aile Katılımı Yok / Dolaylı` | `Doğrudan Ebeveyn/Aile Odaklı` | `ÖG Birey + Ebeveyn/Vasi Birlikte`
- **Yapılış Şekilleri (`implementation_methods` — çoklu):** `Akran Aracılı / Tersine Kaynaştırma / Mentörlük` | `Doğa Gözlemi, Ekoterapi & Saha Gezisi` | `Etkileşimli Uygulama Atölyesi` | `Eğitsel Oyun, Oyunlaştırma & İstasyon` | `Gerçek Yaşam Simülasyonu, Uygulama Evi & İşbaşı Staj` | `Klinik / Terapötik Müdahale & Spor/Hareket` | `STEM/STEAM, Deney & Mühendislik Tasarımı` | `Uygulamalı Atölye & Çalıştay` | `Yapay Zekâ Uygulamaları / Üretken YZ` | `Yaratıcı Drama, Tiyatro, Sanat & Masal` | `Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal`
- **Kurum Türü (`institution_type`):** `Belediye` | `Belirtilmemiş / Portal Kaydı` | `Bilim Merkezi` | `BİLSEM` | `Kamu Kurumu / HEM / Vakıf` | `MEB (İl/İlçe MEM)` | `RAM` | `Özel Eğitim / Resmî Okul` | `Üniversite`
- **YZ Rolü (`ai_role` — yalnızca `is_ai_focused: true` ise):** `Doğrudan ÖG Birey / Aile İçin Erişilebilir YZ Kullanımı` | `YZ Destekli Sanat, Masal ve Yaratıcı Üretim` | `Öğretmen / Ebeveyn İçin YZ Destekli Materyal ve Öğretim Tasarımı`
- **Benzerlik Düzeyi (`similarity_to_my_project`):** `Yüksek (Doğrudan Referans & Farklılaşma)` | `Orta (Yöntem / Hedef Kitle İlhamı)` | `Düşük (Genel Ekosistem)`
- **Mevcut Kayıtlı Seri Adları (`series_name`):** `Dijital İz'imin Farkındayım (1–2)` | `Dikkatinizden Kaçmasın (1–3)` | `Doğada Hepimiz Aynıyız (1–2)` | `Doğada Mavi Adımlar (I–IV)` | `Engelsiz Bilim Kampı (I–II)` | `Engelsiz Yaşam İçin Doğa Yolculuğu (1–2)` | `Güçlükleri Aşma Yolunda Sosyal Keşif (1–2)` | `Hayallerine Sınır Yok (1–2)` | `Olmazsam Olmaz (I–II)` | `STEM İle Engelleri Aşıyoruz (1–3)` | `Tarım Alanında İş Kültürü (1–2)` | `Toplum Arasında Bir Köprü: Tiyatro (1–2)` | `Zorlukları Fırsata Çevir Problemleri Çöz (1–2)` | `Özel Öğrenciler Doğanın Kucağında (1–2)` | `ÖÖG: Fark Et, Uygula, Geliştir (1–3)`

## 3. Gemini Neon İçin Kritik Denetim Noktaları ve Beklenen Çıktı Formatı

Aşağıdaki 5 özel denetim noktasına özellikle dikkat et:

1. **OPUS H10 Yapay Zekâ Doğrulaması (Çok Kritik!):**
   - Otomatik anahtar kelime taraması 70 yeni proje içinden 4 projeyi YZ merkezli işaretledi: **`125B579`** (*Sessiz Mucitler - Yapay Zeka*), **`126B528`** (*Dijital İz'imin Farkındayım 2.0*), **`325B467`** (*ÖÖG: Fark Et, Uygula, Geliştir-3*), **`325B469`** (*STEM İle Engelleri Aşıyoruz-3*).
   - Her 4 projenin **tam resmî özetini ve anahtar kelimelerini** okuyarak gerçekten YZ merkezli mi (`is_ai_focused: true`) yoksa yalnızca tek cümlede geçen ikincil bir unsur mu olduğunu denetle; ayrıca kalan 66 proje içinde otomatik filtrenin kaçırdığı gerçek bir YZ projesi olup olmadığını kontrol et ve doğru `ai_role` atamasını yap.
2. **Yeni Keşfedilen Tekrar Desteklenen Seriler:**
   - Başlıklarında seri işareti taşıyan ancak henüz `series_name` atanmamış veya eski seriye bağlanabilecek adaylar:
     - `124B500` (*Özel Çocuklarla Doğada Engelsiz Bilim-2*)
     - `125B249` (*Ötekileşmiyorum Bilim Ve Sanatla Özgürleşiyorum 2*)
     - `125B263` (*İşitme Kayıplı Çocukların Yürütücü İşlevlerinin Desteklenmesi 2*)
     - `125B578` (*Otizm Spektrum Bozukluğu Olan Çocukların Sosyal Becerilerinin Geliştirilmesinde Etkili Uygulamalar-2* — mevcut `222B037` Davut Atış/Eskişehir projesinin devamı!)
     - `126B494` (*Su Kadar Özel Öğrencilerin Su Okuryazarliği-2* — yeni eklenen `124B205` projesinin devamı!)
     - `126B513` (*"Kimseyi Görmedin Sen, Bizden Daha Özel-Ii"*)
     - `126B528` ↔ `124B340` (*Dijital İz'imin Farkındayım 1–2*)
     - `325B467` (*ÖÖG: Fark Et, Uygula, Geliştir-3*) ve `325B469` (*STEM İle Engelleri Aşıyoruz-3*)
3. **Kurum Adından Çözülebilecek Eksik Şehirler (8 Kayıt):**
   - `124B208` (Anadolu Ü. → Eskişehir), `125B027` (İstinye Ü. → İstanbul), `125B083` (Marmara Ü. → İstanbul), `125B089` (Atatürk Ü. → Erzurum), `125B154` (Biruni Ü. → İstanbul), `125B275` (Süleyman Demirel Ü. → Isparta), `125B577` (Efeler Belediyesi → Aydın — **Belediye stratejik boşluğuna girer!**), `125B578` (Tepebaşı HEM → Eskişehir).
4. **Gürültülü Otomatik Etiketlerin Temizlenmesi:**
   - Otomatik sınıflandırıcı bazı özetlerde geçen genel kelimeler yüzünden fazladan tema (ör. *Doğa, Ekoterapi, Tarım & İklim*), yanlış `only_special_needs_bonus_potential`, ya da genel `disability_groups` atamış olabilir. Tam resmî özete ve `official_target_audience` alanına göre her 70 projenin **tüm kategorik alanlarını** + **`summary_and_outputs` (temiz, kısa, özgün 2–3 cümlelik özet)** + **`similarity_to_my_project` / `similarity_reasons`** değerlerini rafine et.
5. **Siteye Doğrudan Geri Yükleme İçin Beklenen Çıktı:**
   - **Çıktı 1 (JSON Yaması / Tam Liste):** 70 yeni projenin (ve seri/şehir/etiket düzeltmesi gereken mevcut projelerin) portal şemasına %100 uyumlu güncellenmiş JSON kayıtları.
   - **Çıktı 2 (`program_meta_2026.json` Güncelleme Önerisi):** 285/287 (%99,3) yeni veri setine göre güncellenmiş `strategic_gaps` yüzdeleri ve açıklamaları, `call_statistics` notları ve `user_benchmark_profile` (ör. `125B579` artık ana listede).
   - **Çıktı 3 (Portal Yerleşim Özeti):** Hangi projelerin YZ Laboratuvarı'na, hangilerinin Seri Projeler Matrisi'ne, hangilerinin Yüksek Benzerlik (PBS Karşılaştırma) havuzuna ve hangilerinin Stratejik Boşluk fırsatlarına ekleneceğinin kısa maddeli özeti + geçici *"Yeni Eklenenler"* çipinin kaldırılıp projelerin ana yapıya tamamen eritilmesi talimatı.

---

## 4. BÖLÜM A — 70 Yeni Eklenen Projenin Tam Detay Kartları (`T4008-216` .. `T4008-286`)

### 2. Çağrı (2023/1) — 13 Yeni Proje

#### T4008-216 | `124B164` — `Hareketin Farkındayım? Down Sendromlu Çocuklarda Fiziksel Aktivite Olarak Yoga Duruşları Uygulanmasının Fiziksel Performansa Etkisi

- **Çağrı Dönemi:** 2. Çağrı (2023/1) (2023)
- **Yürütücü ve Kurum:** SENEM GÜNER — ANKARA Ü. SAĞLIK BİLİMLERİ F.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Ankara / İç Anadolu
- **Resmî Hedef Kitle (Kart):** Çoklu yetersizlik tanılı özel gereksinimli bireyler
- **Resmî Anahtar Kelimeler (Kart):** Down Sendromu, Denge, Fiziksel Aktivite, Performans,
- **Ekip (4 kişi):** Yürütücü: SENEM GÜNER, Araştırmacı/Uzman: SERAP ALSANCAK, Araştırmacı/Uzman: YUNİS AKKAŞ, Araştırmacı/Uzman: AHMET GÖKHAN ACAR
- **Resmî Çağrı Alanı (oto):** Tıbbi Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Sağlık, Rehabilitasyon, Beslenme & Spor
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği | Çoklu / Nadir Yetersizlik & Hastalıklar *(Grup yapısı: Çoklu Engel Grubu (Paralel/Karma))*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal | Klinik / Terapötik Müdahale & Spor/Hareket
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Down sendromlu (DS) özel gereksinimli çocuklarda sıklıkla motor gelişimde gecikmeler görülür, bu nedenle fiziksel aktiviteye katılımı artırmaya teşvik eden ek uygulamalara sürekli ihtiyaç duyulur. Yoganın uygulanması ve entegrasyonu, DS'lu çocukların motor gelişimlerini artırmak amacıyla katılımını sağlamak için kullanılabilir. Araştırmalar göre yoganın küçük çocuklar için olumlu fizyolojik yararları olduğu ve çocukların kaba motor gelişiminde yardımcı olabileceğini belirtmiştir. Yoganın diğer olası faydaları arasında daha düşük stres ve kan basıncı, gelişmiş kardiyovasküler sağlık ve artan olumlu davranışlar sayılabilir. Yoga çocukların günlük yaşamlarında konsantrasyon, denge ve öz kontrolü kolaylaştırabilir. Okul temelli bir ortamda yoga, DS'lu çocuklara eğlenceli, rekabetçi olmayan bir aktivite sağlayabilir ve yaşam boyu bir fiziksel aktivite olarak benimsenebilir. Bu projenin amacı, yoganın fiziksel performansa dayalı faydalarını tanımlamak ve DS'lu bireyler için yogayı sınıf ortamlarına ve ev ortamlarına uygulamak için çeşitli yollar sağlamaktır. Çalışmaya 10 DS tanısı almış birey alınacaktır. Fiziksel Aktivite olarak yoga duruşlarının kullanılacağı program haftada 2 seans, 30 dk olarak yapılacaktır ve uygulama süresi on hafta olacaktır. Yoga duruşları temel bileşenleri fiziksel aktivite ve nefes teknikleridir. Fiziksel hareketler eğitimciler tarafından yerde mat üzerinde oturarak, yaratak veya ayakta yapılacak şekilde bireylerin performansları dikkate alınarak duruşlar seçilecek ve ihtiyaç halinde modifiye edilecektir. Programda Yoga duruşlarını gösteren kartlar ve tablet üzerinden duruşların gösterilmesi ile görsel destek sağlanacaktır. Bireyler tedavi öncesi postür, kas kuvveti, eklem hareket açıklığı, denge ve fiziksel performans testleri ile değerlendirilecektir.Denge değerlendirilmesi için Gyko cihazı kullanılacaktır. Gyko, herhangi bir vücut bölümünün belirli bir fiziksel hareketi gerçekleştirirkenki kinematiği hakkında bilgi edinmek için kullanılacaktır. Fiziksel performansı değerlendirmek için Timed Up and Go, Five Times-Sit-to-Stand test, Two-Minut Walk testleri programa başlamadan önce ve program bittikten sonra yapılacaktır. Fiziksel Aktivite olarak yoga duruşları kullanılması özel gereksinimli bireyler olan DS lularda kas kuvveti, denge ve performans üzerinde olumlu etkileri olup bu proje ile bunun bilimsel olarak çıktıları alınması planlanmaktadır. Yapılacak uygulamanın yaygınlaştırılması ve DS li çocuklarda fiziksel aktivite yapma oranının yükseltilmesi beklenmektedir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (124B164): https://4000.tubitak.gov.tr/4008/124b164

#### T4008-217 | `124B196` — "Toplumsal Katilim Ve Özsaygi: Tarimsal Eğitim Yoluyla Güçlenme"

- **Çağrı Dönemi:** 2. Çağrı (2023/1) (2023)
- **Yürütücü ve Kurum:** UMMUHAN AKKEYİK — MALKOÇOĞLU ORTAOKULU
- **Kurum Türü (oto):** Özel Eğitim / Resmî Okul
- **İl / Bölge (oto):** Uşak / Ege
- **Etkinlik Tarihleri (Resmî Kart):** 01.06.2024 – 11.04.2025
- **Resmî Hedef Kitle (Kart):** Zihin yetersizliği tanılı özel gereksinimli bireyler Özel gereksinimli çocuğa sahip ebeveynler Bir kurum veya kuruluşta çalışan öğretmenler
- **Resmî Anahtar Kelimeler (Kart):** Teknolojik Uygulamalar, Tarım Ürünleri, Sosyal Farkındalık,
- **Ekip (4 kişi):** Yürütücü: UMMUHAN AKKEYİK, Araştırmacı/Uzman: MEHMET ŞENLİYURT, Eğitmen: CEMAL VURAL, Eğitmen: ADEM KARAKUŞ
- **Resmî Çağrı Alanı (oto):** Tarımsal Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Ebeveyn / Vasi / Bakım Veren | Öğretmenler *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: ÖG Birey + Ebeveyn/Vasi Birlikte)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > MEB 2023 strateji planında, özel eğitime ihtiyacı olan öğrencilere yönelik hizmetlerin kalitesinin artırılmasını amaçlanmaktadır. MEB 2023 Strateji planı, MEB Toplumsal Uyum Becerileri öğretim programının hedefleri çerçevesinde projemizin: A)Amacı: Malkoçoğlu İlkokulu ve Malkoçoğlu Ortaokulu'nda öğrenim gören hafif düzeyde zihinsel yetersizliği bulunan 59 bireyin, kendilerine olan güvenlerini artırarak toplumsal katılımın sağlanması. B) Kapsamı ve Hedef Kitlesi 1) Projenin İçeriği: Okulumuzda bulunan serada özel eğitim öğrencilerinin domates, biber ve salatalık üretimini gerçekleştirmesi, ortaya çıkan ürünlerin toplanmasından sonra ürünlerin öğrenciler tarafından Uşak Belediyesine ait yöresel ürünler standında sergilenmesi ve tanıtımının yapılması, Web 2.0 araçlarından padlet ve Pubhtml5 kullanılarak ortaya çıkan ürünlerin görünürlüğünün artırılmasının sağlanması. 2) Projenin Sınırları: Proje sadece belirlenen bütçe ve süre içinde yürütülecektir. Proje sadece 2 okul ile sınırlı tutulacaktır. 3)Projenin Hedefleri: Projenin sonunda özel eğitim öğrencilerinin sosyal sorumluluk bilinci ve özgüven duygularını kazanmış olması, özel eğitim öğrencilerinin yerel tarım projelerine katılma fırsatı oluşturulması, öğrencilerin dijital teknolojileri kullanarak tarımsal süreçleri kolaylaştırması ve öğrenme deneyimini zenginleştirmesi, öğrencilerin toplumsal katılımının artırılması ve sosyal izolasyonunun azaltılması. 4)Projenin Süresi: 12 Ay 5)Proje Sorumluları: Ummuhan AKKEYİK, Mehmet ŞENLİYURT Hedef Kitlesi Malkoçoğlu İlkokulu'nda öğrenim gören 20 hafif düzeyde zihinsel yetersizliği bulunan öğrenci, Malkoçoğlu ilkokulu öğrenci velileri, Malkoçoğlu İlkokulu öğretmenleri, Malkoçoğlu ortaokulunda öğrenim gören 39 hafif düzeyde Zihinsel yetersizliği bulunan öğrenci, Malkoçoğlu ortaokulu öğrenci velileri, Malkoçoğlu ortaokulu öğretmenleri, Uşak İl Milli Eğitim Müdürlüğü'ne bağlı diğer kurumlardaki öğretmen ve öğrenciler C) Yöntemi: Bilgi işlemsel düşünme, bilimsel gezi ve saha çalışması, doğa ve yaban hayatı gözlemi, doğal Öğretim Yaklaşımı, mobil uygulamalar, özel gereksinimlilere yönelik teknoloji destekli öğretim uygulamaları, sergi ve gösteri, STEAM, tahmin et - gözle-açıkla, tartışma (seminer, panel vb.) ve çalıştay, videoyla model olma yöntemleri kullanılacaktır. Sonuç: öğrencilerde özsaygının artması, toplumsal katılım becerilerinin gelişmesi, çevre bilincinin gelişmesi, bağımsızlık ve sorumluluk hissi, tarımsal dijitalleşme ve teknoloji kullanımı konusunda öğrencilerin yeteneklerinin artması sağlanacaktır
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (124B196): https://4000.tubitak.gov.tr/4008/124b196

#### T4008-218 | `124B205` — Su Kadar Özel Öğrencilerin Su Okuryazarliği

- **Çağrı Dönemi:** 2. Çağrı (2023/1) (2023)
- **Yürütücü ve Kurum:** ŞAHİKA YILDIZ — ANTALYA İL MİLLİ EĞİTİM MÜDÜRLÜĞÜ
- **Kurum Türü (oto):** MEB (İl/İlçe MEM)
- **İl / Bölge (oto):** Antalya / Akdeniz
- **Etkinlik Tarihleri (Resmî Kart):** 07.10.2024 – 15.10.2024
- **Resmî Hedef Kitle (Kart):** Öğrenme güçlüğü tanılı özel gereksinimli bireyler
- **Resmî Anahtar Kelimeler (Kart):** Öğrenme Güçlüğü, Sosyal Beceriler, Bilimsel Süreç Beceriler, Okuryazarlık,
- **Ekip (11 kişi):** Yürütücü: ŞAHİKA YILDIZ, Araştırmacı/Uzman: HANİFE CAN ŞEN, Araştırmacı/Uzman: YAVUZ ERHAN KANPOLAT, Eğitmen: FATİH ÇELİKBAŞ, Eğitmen: FİGEN ERTUĞRUL, Eğitmen: GÜLER DOĞRAYICI (+5 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Özel Öğrenme Güçlüğü (ÖÖG) *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Bu projenin amacı öğrenme güçlüğü olan öğrencilere su okuryazarlığını kazandırmak, temel bilimsel süreç becerilerini geliştirmektir. Etkinlik sürecinde yapılacak grup çalışmalarında farklı okullardan gelen öğrencilerin birbiri ile tanışması, grup çalışması yaparak etkinliklere katılımı ile sosyal becerilerin gelişmesini sağlamak da projenin amaçları arasında yer almaktadır. Projenin kapsamı öğrenme güçlüğü, su bilgisi, su kaynakları bilgisi, su kullanım bilgisi, su sorunları bilgisi ile öğrendiği bilgileri davranışlarına yansıtma başlıklarından oluşan su okuryazarlığı ve temel bilimsel süreç becerilerinden oluşmaktadır. 3 farklı okuldan 5. ve 6. sınıfta öğrenim gören öğrenme güçlüğü olan 15 öğrenci ve bu öğrencilere refakat edecek olan 5 öğretmen projede yer alacaktır. Projenin amaçlarına uygun öğrencilerin aktif katılımlarını sağlayacak 15 etkinlik hazırlanmış ve 2 adet gezi planı oluşturulmuştur. Ayrıca öğrencilerin katıldıkları ilk gün birbirleri ve proje ekibi ile tanışabilmeleri için tanışma etkinliği planlanmıştır. Öğrencilerin su okuryazarlığını değerlendirebilmek amacıyla yarı yapılandırılmış görüşme soruları ile resim çizimleri kullanılacaktır. Temel bilimsel süreç becerilerini değerlendirmek için Başdağ (2006) tarafından Türkçe’ye uyarlanan “Bilimsel Süreç Değerlendirme” testinde yer alan temel bilimsel süreç becerilerini ölçen 22 sorunun kullanılmasına karar verilmiştir. Öğrencilerin su okuryazarlığı, temel bilimsel süreç becerileri ile sosyal becerilerinde yaşanan gelişimleri değerlendirmek için öğrencilere refakat eden öğretmenlerle de yarı yapılandırılmış görüşmeler yapılacaktır. Buna göre hazırlanan ölçme araçları önce ön test olarak uygulanacak, etkinlik uygulamaları tamamlandıktan sonra son test olarak kullanılacaktır. Görüşme ve çizim verilerin analizinde içerik analizi, temel bilimsel süreç becerileri sorularından alınan verilerin analizinde uygun istatistik yöntemlerinden yararlanılacaktır. Projenin sonucunda öğrenme güçlüğü olan öğrencilerin su okuryazarı olmaları, temel bilimsel süreç becerilerini kazanması ve sosyal becerilerinin gelişimine katkı sağlaması beklenmektedir. Ayrıca yapılacak olan yaygınlaştırma çalışmaları ile topluma öğrenme güçlüğü olan öğrencilerin bilimsel aktivitelere katılımı, suyun önemi ile su okuryazarlığına yönelik farkındalık kazandırması beklenmektedir. Beklenen çıktılar bu alanda araştırma yapmak isteyenlere fikir oluşturacaktır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (124B205): https://4000.tubitak.gov.tr/4008/124b205

#### T4008-219 | `124B208` — Kuramdan Uygulamaya: Özel Gereksinimli Çocuklar İçin Kapsayici Kütüphaneler

- **Çağrı Dönemi:** 2. Çağrı (2023/1) (2023)
- **Yürütücü ve Kurum:** YASEMİN ERGENEKON — ANADOLU Ü. EĞİTİM F. ÖZEL EĞİTİM B.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Belirtilmemiş / Belirtilmemiş / Türkiye Geneli
- **Etkinlik Tarihleri (Resmî Kart):** 01.07.2024 – 01.10.2024
- **Resmî Hedef Kitle (Kart):** Özel gereksinimli bireylerin günlük yaşamını kolaylaştıracak biçimde profesyonel hizmet sunan tüm kişiler (Halk ve çocuk kütüphanelerinde görev yapan kütüphane personeli)
- **Resmî Anahtar Kelimeler (Kart):** Kütüphane, Özel Gereksinimli Çocuklar, Çocuk Kütüphanesi,
- **Ekip (9 kişi):** Yürütücü: YASEMİN ERGENEKON, Araştırmacı/Uzman: TAHİR METE ARTAR, Eğitmen: ÖZLEM KAYA, Eğitmen: AYŞEGÜL ŞÜKRAN ÖZ, Eğitmen: YILDIZ UZUNER, Eğitmen: FATMA KIRKSES (+3 kişi daha)
- **Resmî Çağrı Alanı (oto):** Sosyal ve Beşeri Bilimler
- **Temalar (oto):** Sanat, Drama, Tiyatro & Kültürel Miras | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Genel / Çoklu Özel Gereksinim *(Grup yapısı: Genel / Karma Özel Gereksinim)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Profesyoneller / Kamu & İşveren *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Etkileşimli Uygulama Atölyesi
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > a) Projenin amacı Bu projenin amacı, kütüphane personelinin özel gereksinimli çocuklara kapsayıcı kütüphane hizmetleri planlama ve sunma konusundaki bilgi ve becerilerinin desteklenmesidir. Bu amaç doğrultusunda kütüphane personelinin gereksinimlerine ve alanyazına dayalı olarak hazırlanan eğitim paketinin sunulması yoluyla, kütüphane personelinin özel gereksinimli çocuklara kapsayıcı kütüphane hizmeti sunma konusundaki bilgi ve beceri düzeyinin desteklenmesine yönelik etkinlikler gerçekleştirilecektir. b) Projenin kapsamı ve hedef kitlesi Projenin hedef kitlesi, Kültür ve Turizm Bakanlığı Kütüphaneler ve Yayımlar Genel Müdürlüğü'ne bağlı kütüphanelerde görev yapan kütüphane personelidir. Proje, kütüphane personelinin özel gereksinimli çocuklara hizmet sunma konusundaki bilgi ve becerilerinin desteklenmesi konusundaki gereksinimlerine ve alanyazına dayalı olarak hazırlanan seminer, yaratıcı drama, etkileşimli kitap okuma, saha gezisi içeren eğitim paketinin sunularak yeterliklerinin geliştirilmesine yönelik etkinlikleri kapsamaktadır. c) Projenin yöntemi ve beklenen sonuçlar Proje Kültür ve Turizm Bakanlığı Kütüphaneler ve Yayımlar Genel Müdürlüğü'ne bağlı kütüphanelerde görev yapan kütüphane personeline yönelik çalıştay, seminer, etkileşimli kitap okuma, yaratıcı drama ve ölçme-değerlendirme etkinliklerini içermektedir. Proje kapsamında hedef kitlenin özel gereksinimli çocuklara hizmet sunma konusunda gereksinim duyacakları bilgi ve becerilerin desteklenmesine yönelik hazırlanan eğitim paketinin sunulması ve katılımcıların bilgi ve beceri düzeyindeki gelişmelerin uygulama öncesi ve sonrasında uygulanan biçimlendirilmiş değerlendirme süreçlerinin gerçekleştirilmesi, eğitime yönelik görüşleri içeren odak grup görüşmeleri ve yaratıcı drama etkinliklerinde kullanılacak kontrol listeleri yoluyla değerlendirilmesi planlanmaktadır. Proje kapsamında açılacak sosyal medya hesapları ve web sitesi yoluyla Türkiye'de görev yapan çocuk kütüphaneleri arasında kapsayıcı kütüphane hizmetlerinin yaygınlaştırılması desteklenecektir. Proje sonucunda özel gereksinimli çocuklara hizmet sunan kütüphane personelinin gereksinimlerinin ve özel gereksinimli çocuklara kapsayıcı kütüphane hizmetleri sunma konusundaki bilgi ve becerilerinin desteklenmesine ilişkin uygulamaya ve alanyazına katkı sunulması planlanmaktadır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (124B208): https://4000.tubitak.gov.tr/4008/124b208

#### T4008-220 | `124B337` — Adölesan Dönemdeki Özel Gereksinimli Bireylere Ve Ailelerine Yaz Tatiline Yönelik Aktif Yaşam Stratejileri: Hareket Et, Dene, Öğren, Eğlen

- **Çağrı Dönemi:** 2. Çağrı (2023/1) (2023)
- **Yürütücü ve Kurum:** SEVİM ACARÖZ CANDAN — ORDU Ü. SAĞLIK BİLİMLERİ F. FİZYOTERAPİ VE REHABİLİTASYON B.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Ordu / Karadeniz
- **Resmî Hedef Kitle (Kart):** Zihin yetersizliği tanılı özel gereksinimli bireyler Özel gereksinimli çocuğa sahip ebeveynler Fiziksel yetersizlik tanılı özel gereksinimli bireyler Otizm spektrum bozukluğu tanılı özel gereksinimli bireyler Görme yetersizliği tanılı özel gereksinimli bireyler
- **Resmî Anahtar Kelimeler (Kart):** Spor ve Rekreasyon, Özel Gereksinimli Çocuklar, Fiziksel Aktivite,
- **Ekip (16 kişi):** Yürütücü: SEVİM ACARÖZ CANDAN, Eğitmen: VAROL ÇİÇEK, Eğitmen: BURAK GÜNDOĞDU, Eğitmen: ZÜLEYHA ÇUBUK, Eğitmen: ZEYNEP ŞAHİN, Eğitmen: ETHEM BERBER (+10 kişi daha)
- **Resmî Çağrı Alanı (oto):** Tıbbi Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Öğretmen, Aile/Vasi & Akran Ekosistemi | Sağlık, Rehabilitasyon, Beslenme & Spor
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği | Otizm Spektrum Bozukluğu (OSB) | Görme Yetersizliği | Fiziksel Yetersizlik *(Grup yapısı: Çoklu Engel Grubu (Paralel/Karma))*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Ebeveyn / Vasi / Bakım Veren *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: ÖG Birey + Ebeveyn/Vasi Birlikte)*
- **Yapılış Şekilleri (oto):** Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal | Klinik / Terapötik Müdahale & Spor/Hareket
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Adölesan dönemdeki özel gereksinimli bireylerde boş zaman aktivitelerine katılım bireylerin fiziksel, sosyal ve mental sağlığı açısından oldukça önemlidir. Eğitim öğretimin devam ettiği süreçte okula giden özel gereksinimli adölesanlarda fiziksel aktivite seviyeleri göreceli olarak yüksek olsa da özellikle haftasonları ve tatillerde ekran süresine bağlı sedanter davranış görülme oranı artmaktadır. Bu nedenle yaz tatili gibi 3 ay süreli uzun tatillerde özel gereksinimli bireylerin ve ebeveynlerinin sedanter davranış eğilimini kırarak onları aktif ve sosyal yaşama dahil edebilecek programlara ihtiyaç vardır. Projenin temel amacı adölesan dönemdeki özel gereksinimli bireylerin ve ailelerinin yaz tatilini aktif ve kaliteli bir şekilde değerlendirebilecekleri yapılandırılmış bir program eşliğinde stratejiler oluşturmaktır. Projenin hedef kitlesi 12-18 yaş aralığında özel gereksinimli bireyler ve program boyunca çocuklarına eşlik edecek ebeveynleridir. Projenin kapsayıcılık yönü ön planda bulundurularak dahil edilme kriterlerinden ziyade projeye başvuru ön koşullarını sağlama esas alınacaktır. Engel türleri arasında dengeli dağılımı gözeterek projedeki etkinliklere katılabilecek, etkileşimli aktiviteler sırasında verilen komutlara bağımsız uyan ya da ebeveynin desteği ile komutları gerçekleştirebilecek gönüllü adölesanlar ile etkinlikler boyunca programda yer alan tüm aktivitelere çocuğunun yanında katılabilecek, eğitmenlerin aktiviteler boyunca verdiği komutları anlayabilecek ve grup çalışmasına yatkın gönüllü ebeveynlerin başvurması sağlanacaktır. Bu amaçla projeye 15 çocuk ve 15 ebeveynin katılması planlanmaktadır. Proje kapsamında 3-7 Haziran 2024 tarihlerinde fiziksel aktivite, postür, ritim atölyesi, denge atölyesi, ağrı, ince motor beceriler, dans, doğa yürüyüşü, anne-çocuk yogası, aerobik kapasiteyi arttırmaya yönelik oyunlar, stres yönetimi, gevşeme teknikleri, STEAM, bahçecilik aktiviteleri, yaratıcı drama ve farklı spor dallarının bilgilendirmesini içeren toplamda 5 günlük kapsamlı bir program planlanmıştır. Projenin sonunda ilk olarak adelösan dönemindeki özel gereksinimli bireylerin ve ebeveynlerinin bağımsız ve aktif yaşamı destekleyen fiziksel ve sosyal ortamlara katılımını kolaylaştıran uygulamaların yaygınlaşması hedeflenmektedir. Bununla birlikte, eğitimler sayesinde bireylerin eğlenerek aktif kalmaları, ekrandan uzaklaşmaları, bilimsel farkındalıklarının artması; araştırma, sorgulama ve öğrenme isteklerinin yanı sıra bilişsel, sosyal, görsel ve motor becerilerinin gelişmesi sağlanacaktır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (124B337): https://4000.tubitak.gov.tr/4008/124b337

#### T4008-221 | `124B349` — Farklılıktaki Uyum Sanatın Ritmi

- **Çağrı Dönemi:** 2. Çağrı (2023/1) (2023)
- **Yürütücü ve Kurum:** İSTANBUL ARNAVUTKÖY İLÇE MİLLİ EĞİTİM MÜDÜRLÜĞÜ
- **Kurum Türü (oto):** MEB (İl/İlçe MEM)
- **İl / Bölge (oto):** İstanbul / Marmara
- **Etkinlik Tarihleri (Resmî Kart):** 15.10.2024 – 10.01.2025
- **Resmî Hedef Kitle (Kart):** Anaokulu ve lisede öğrenim gören hafif düzeyde zihinsel yetersizliği bulunan öğrenciler
- **Resmî Anahtar Kelimeler (Kart):** Sanat eğitimi, Resim, Müzik, Özel Eğitim, Anaokulu, Lise
- **Resmî Çağrı Alanı (oto):** Sosyal ve Beşeri Bilimler
- **Temalar (oto):** Sanat, Drama, Tiyatro & Kültürel Miras | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Yaratıcı Drama, Tiyatro, Sanat & Masal
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Bu projenin amacı hafif düzeyde zihinsel yetersizliği bulunan öğrencilerin kapsayıcı eğitim temelinde sanatla sosyalleşmeleri, kendini ifade edebilmesi, çok yönlü becerilerini geliştirebilmeleri, faaliyetler esnasında ve sonrasında öznel mutluluk düzeylerinin, özgüvenlerinin ve bağımsız yaşam becerilerinin artmasını sağlamaktır. Bu projenin yürütücü kurumu Arnavutköy İlçe Milli Eğitim Müdürlüğüdür. Projenin hedef kitlesini İstanbul ili, Arnavutköy ilçesinde öğrenim gören hafif zihinsel engelli anaokulu ve lise kademesindeki özel gereksinimli 20 öğrenci (10 Okul Öncesi-10 Lise Öğrencisi) oluşturmaktadır. Projenin amaçlarına ulaşmak için sanat eğitimi içeriklerine sahip 8 atölye çalışması planlanmıştır. Proje, sanatın ve müziğin güçlendirici etkilerini vurgulayarak, her bir öğrencinin benzersiz yeteneklerini ortaya çıkarmaya yönelik bir platform sunmaktadır. Bu proje, eğitimde farklılıkların bir zenginlik kaynağı olduğuna olan inancımızı yansıtarak, öğrencilere eşsiz bir öğrenme ortamı sunmayı sağlayacaktır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (124B349): https://4000.tubitak.gov.tr/4008/124b349

#### T4008-222 | `124B365` — Engelsiz Bilim Okulu

- **Çağrı Dönemi:** 2. Çağrı (2023/1) (2023)
- **Yürütücü ve Kurum:** MEHTAP COŞGUN BAŞAR — BURDUR MEHMET AKİF ERSOY Ü.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Burdur / Akdeniz
- **Resmî Hedef Kitle (Kart):** Zihin yetersizliği tanılı özel gereksinimli bireyler Lisans ve lisansüstü programlarda öğrenim gören öğrenciler Bir kurum veya kuruluşta çalışan öğretmenler
- **Resmî Anahtar Kelimeler (Kart):** Öğretmen Eğitimi, Aday Öğretmenler, Sanat Eğitimi, Dezavantajlı Gruplar, Bilim Toplum, Özel Eğitim, Zihinsel Yetersizliği Olan Çocuklar, Bilim Eğitimi, Bilim ve Doğa Kampları,
- **Ekip (14 kişi):** Yürütücü: MEHTAP COŞGUN BAŞAR, Araştırmacı/Uzman: SELDA BAKIR, Araştırmacı/Uzman: MEHMET CAN ÇİFTÇİBAŞI, Eğitmen: GÜLSÜM EROL CANTÜRK, Araştırmacı/Uzman: ÜMİT ŞAHBAZ, Eğitmen: FATMA ARZU DEMİREL (+8 kişi daha)
- **Resmî Çağrı Alanı (oto):** Doğa Bilimleri
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Sanat, Drama, Tiyatro & Kültürel Miras | Öğretmen, Aile/Vasi & Akran Ekosistemi | Sağlık, Rehabilitasyon, Beslenme & Spor
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Öğretmenler | Öğretmen Adayları / Üniversite Öğrencileri *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | Yaratıcı Drama, Tiyatro, Sanat & Masal | Klinik / Terapötik Müdahale & Spor/Hareket
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Bu projenin amacı zihinsel yetersizliği olan öğrencileri, özel eğitim öğretmenlerini ve özel eğitim öğretmen adaylarını uzman eğitmenlerle bir araya getirerek, 8 farklı temada etkinliklerin yer aldığı uygulamalı bir bilim okulu projesi gerçekleştirmektir. Hafif derecede zihinsel yetersizliği olan 20 lise öğrencisi, 5 özel eğitim öğretmeni ve 10 özel eğitim öğretmen adayının hedef kitlede birlikte yer alacağı bu projede doğada, laboratuvarlarda, atölyelerde, spor salonlarında ve müzelerde etkinlikler gerçekleştirilecektir. 5 gün sürecek projede bilim, sanat, spor, doğa, yaratıcı drama, okul dışı öğrenme, tasarım ve performans sanatlarını kapsayan 8 farklı temada güncel uygulamalarla 25 etkinlik gerçekleştirilecektir. Bu etkinliklerin etkili sunumu için projede 10 kişilik uygulama ekibi (1 yürütücü, 3 uzman, 6 rehber, 1 sağlık personeli) ve 10 kişilik eğitmen ekibi (6 akademisyen, 2 öğretmen, 1 arkeolog, 1 gençlik lideri) görev alacaktır. Proje, Burdur Mehmet Akif Ersoy Üniversitesi yürütücülüğünde gerçekleştirilecek olup Burdur Gençlik ve Spor İl Müdürlüğü ve Burdur İl Milli Eğitim Müdürlüğü projeye paydaş olarak desteklerini sunacaklardır. 3-7 Haziran 2024 tarihlerinde Burdur?da gerçekleştirilecek projede hedef kitledeki hafif düzeyde zihinsel yetersizliği olan bireyler 10.00-17.30 saatlerinde konaklamasız yer alırken, öğretmen adayları ve öğretmenler 10.00-21.00 saatlerinde konaklamalı olarak yer alacaklardır. Doğa, yaratıcı drama ve okul dışı öğrenme etkinliklerinin tamamı açık alanlarda; sanat ve tasarım etkinlikleri atölyelerde; bilim, spor ve performans sanatları etkinlikleri ise hem açık alanlarda hem de atölyelerde gerçekleştirilecektir. Bu proje sayesinde hedef kitlede yer alan bireylerin; bilime ve sanata yönelik olumlu tutum geliştirmelerini sağlamak, bilimsel okuryazarlık seviyelerini ilerletmek, sahip oldukları akademik potansiyelleri keşfetmelerini sağlamak, doğada, laboratuvarlarda ve atölyelerde okul dışı öğrenme uygulamaları gerçekleştirerek bilime, sanata, spora ve doğaya dair güncel içerikleri öğrenmelerini sağlamak hedeflenmektedir. Hedef kitleden proje süresince toplanacak nitel veriler, projenin yaygın etkisinin artırılması ve alanyazına katkı sunması için değerlendirilecektir. Anahtar Kelimeler: Özel eğitim, zihinsel yetersizliği olan öğrenciler, öğretmen eğitimi, bilim okulu
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (124B365): https://4000.tubitak.gov.tr/4008/124b365

#### T4008-223 | `124B367` — Gülümse Daha Hijyenik Bir Hayata

- **Çağrı Dönemi:** 2. Çağrı (2023/1) (2023)
- **Yürütücü ve Kurum:** SEMA ÇİFÇİ — MARDİN ARTUKLU Ü. SAĞLIK BİLİMLERİ F.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Mardin / Güneydoğu Anadolu
- **Resmî Hedef Kitle (Kart):** Zihin yetersizliği tanılı özel gereksinimli bireyler
- **Resmî Anahtar Kelimeler (Kart):** Down Sendromu, Sağlık Eğitimi, Hijyenik Davranış,
- **Ekip (13 kişi):** Yürütücü: SEMA ÇİFÇİ, Araştırmacı/Uzman: LEYLA BARAN, Araştırmacı/Uzman: HÜLYA KESKİN, Araştırmacı/Uzman: YEŞİM YEŞİL, Araştırmacı/Uzman: SEHER TANRIVERDİ, Eğitmen: CANAN GÜLBİN ESKİYECEK (+7 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Sağlık, Rehabilitasyon, Beslenme & Spor
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > a) Amaç: Bu proje ile 10-18 yaş aralığındaki Down sendromlu kız çocukları ve bakım vericilerine menstrual hijyen eğitiminin verilmesi amaçlanmaktadır. b) Kapsam ve Hedef Kitle: Down sendromlu kız çocukları, hastalıklarını karakterize eden bilişsel ve davranışsal gelişimdeki gecikmelerden dolayı ergenlik döneminde meydana gelen fiziksel değişiklikleri anlamakta ve kabullenmekte zorlanırlar. Bu nedenle menstrual döngüleri ve ihtiyaçları ile ilgili semptomları ifade etmekte güçlük çekmektedirler. Projenin hitap ettiği hedef kitle ilk etapta Down sendromlu kız çocukları olarak planlanmıştır. Ancak ilgili literatür incelendiğinde bu kız çocuklarının spesifik nörogelişimsel ve bilişsel bozuklukları olduğu için yöneltilen sorulara cevap verememeleri ve motor engellerden dolayı sürdürebilirliğin sağlanamaması nedeniyle bakım vericileri de bu projeye dahil edilmiştir. Dolayısıyla bu projenin hedef kitlesi temelde Down sendromlu kız çocukları olmasına rağmen onların bakım vericileri de projenin hedef kitlesini oluşturmaktadır. d)Yöntem ve Sonuç: ? Proje ekibi tarafından menstrual hijyen eğitim modülü oluşturulacaktır. ? Down sendromlu kız çocuklarına ve bakım vericilerine menstrual hijyen konusundaki bilgilerini ölçen ön test değerlendirmesi yapılacaktır. ? Oluşturulan eğitim modülü kullanılarak, Down sendromlu kız çocuklarına(15 kişi) ve bakım vericilerine(15 kişi) menstrual hijyen eğitimi verilecektir. ? Eğitim sonrası menstrual hijyen bilgisine yönelik son test değerlendirmesi yapılacaktır. Eğitimi izleyen 15., 30. ve 60. günlerde Down sendromlu kız çocuklarına eğitim modüllerinde yer alan becerilerine yönelik kalıcılık testleri bakım vericileri ve eğitimciler tarafından uygulanacaktır. Kalıcılık testleri Down sendromlu kız çocuğu doğru uygulama yapıncaya kadar bakım verici tarafından uygulanacaktır. Projenin sonucunda, menstural hijyen eğitimi almış olan Down sendromlu kız çocuklarının, projenin diğer bir hedef kitlesi olan bakım vericilerinin öğrenmiş oldukları bilgi ve becerileri kendilerine öğretmeleri sayesinde özel gereksinimi olan bu bireylerin eğitimlerinin pekişmesi, böylece bağımsız ve aktif yaşamı destekleyen fiziksel-sosyal ortamlara katılımlarının kolaylaştırılması ve yaygınlaştırılması hedeflenmektedir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (124B367): https://4000.tubitak.gov.tr/4008/124b367

#### T4008-224 | `124B500` — Özel Çocuklarla Doğada Engelsiz Bilim-2

- **Çağrı Dönemi:** 2. Çağrı (2023/1) (2023)
- **Yürütücü ve Kurum:** OSMAN KAYNAR — SELÇUKLU BİLİM VE SANAT MERKEZİ - KONYA
- **Kurum Türü (oto):** BİLSEM
- **İl / Bölge (oto):** Konya / İç Anadolu
- **Etkinlik Tarihleri (Resmî Kart):** 20.05.2024 – 30.05.2024
- **Resmî Hedef Kitle (Kart):** Özel gereksinimli çocuğa sahip ebeveynler Otizm spektrum bozukluğu tanılı özel gereksinimli bireyler
- **Resmî Anahtar Kelimeler (Kart):** Arkeoloji Sanat Tarihi, Güzel Sanatlar, Bitki Biyolojisi, Özel Eğitim, Bilim Eğitimi, Doğa Eğitimi,
- **Ekip (17 kişi):** Yürütücü: OSMAN KAYNAR, Araştırmacı/Uzman: ŞERİFE ŞENAY İLİK, Araştırmacı/Uzman: RUKİYE KONUK ER, Araştırmacı/Uzman: AYŞE ALPTEKİN, Eğitmen: MUSTAFA KARABİLGİN, Eğitmen: BURCU YAPAR (+11 kişi daha)
- **Resmî Çağrı Alanı (oto):** Doğa Bilimleri
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Sanat, Drama, Tiyatro & Kültürel Miras | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Otizm Spektrum Bozukluğu (OSB) *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Ebeveyn / Vasi / Bakım Veren *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: ÖG Birey + Ebeveyn/Vasi Birlikte)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | Yaratıcı Drama, Tiyatro, Sanat & Masal
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Birincisi başarılı bir şekilde gerçekleştirilen projenin amacı; okul dışı öğrenme ortamlarında ve doğada yansıtıcı bilim öğretimi destekli etkinlikler kullanarak disiplinler arası yaklaşımla özel gereksinimli bireylerin bilimsel olguları fark etmelerini sağlamak, merak duygularını geliştirmek, araştırma, sorgulama ve öğrenme isteklerini teşvik etmek, bilişsel, sosyal, görsel ve motor becerilerinin geliştirmesine katkıda bulunmaktır. Bununla birlikte özel gereksinimli bireylerin bağımsız ve aktif yaşamı destekleyen fiziksel ve sosyal ortamlara katılımını teşvik etmektir. Projenin hedef kitlesini Konya merkezdeki ortaokullarda öğrenim gören özgül öğrenme güçlüğü olan 6. ve 7. sınıf öğrenciler ile bu öğrencilerin aileleri oluşturmaktadır. Öğrencilerin seçilmesinde okul dışı öğrenme ortamlarından yeterince faydalanamamış, daha önce uygulamalı bilimsel etkinliklerde yer almamış, sosyo-ekonomik durumu ortalamanın altında olan istekli öğrenciler kriter olarak belirlenmiştir. 02-07 Eylül 2024 tarihlerinde Konya merkezdeki etkinlik alanlarında günübirlik olarak planlan projede, doğa ve bilim temalı etkinlikler gerçekleştirilecektir. Projede; ?gözlem ve deney yapma, içeriğini, oyun ve sanatsal çalışma ile aktarma, ayrıca aktif şekilde arazi, atölye ve grup çalışmaları yapma? yöntem ve teknikleri kullanılacaktır. Proje kapsamında yapılacak etkinlikler, özel gereksinimli bireylerin doğada ve bilimsel çalışma ortamlarında bulunarak bilimsel olguları fark ederek merak duygularını harekete geçirecek şekilde tasarlanmıştır. Bununla birlikte etkinliklerin somutlaştırılması için öğrencilerin aktif katılımını teşvik eden, iş birliğine dayalı ve uygulamalı öğretim yöntem ve teknikleri de kullanılacaktır. Birinci proje için hazırlanan https://dogadaengelsizbilim.com/ web sitesi ve sosyal medya hesapları kullanılacaktır. Projenin okullara duyurulması il-ilçe milli eğitim müdürlüğü kanalıyla yapılacaktır. Projeye başvurular web sayfası üzerinden alınacaktır. Projeye 15 öğrenci velileriyle birlikte katılacaktır. Etkinliklere veli-çocuk birlikte katılım sağlarken, bazı etkinliklerde veliler ve çocuklar kendileri için hazırlanan farklı etkinliklere ayrı olarak katılım sağlayacaktır. Ancak etkinlikler eş zamanlı olarak yapılacaktır. Proje sonunda özel gereksinimli öğrencilerin bilimsel olguları fark etmeleri, öğrenme isteklerinin teşvik edilmesi, bilişsel, görsel ve iletişim becerilerinin geliştirilmesinin yanında bağımsız hareket etme becerilerinin artırılması da ön görülmektedir. Ailelerin çocuklarıyla ilgili olumlu tutum geliştirmeleri de projenin diğer çıktıları arasında yer almaktadır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (124B500): https://4000.tubitak.gov.tr/4008/124b500

#### T4008-225 | `124B506` — Bilimin Işığında Aydınlansın Dünyam

- **Çağrı Dönemi:** 2. Çağrı (2023/1) (2023)
- **Yürütücü ve Kurum:** NECLA ERSOY — İZMİR İL MİLLİ EĞİTİM MÜDÜRLÜĞÜ
- **Kurum Türü (oto):** MEB (İl/İlçe MEM)
- **İl / Bölge (oto):** İzmir / Ege
- **Etkinlik Tarihleri (Resmî Kart):** 16.09.2024 – 04.10.2024
- **Resmî Hedef Kitle (Kart):** Görme engeli ile tanılı özel gereksinimli bireyler
- **Resmî Anahtar Kelimeler (Kart):** Görme Engelli Öğrenciler, Okul Dışı Eğitim, Bilim Merkezleri, Erişilebilir Öğrenme, Arkeoloji, Matematik ve Oyun, Doğa Eğitimi,
- **Ekip (18 kişi):** Yürütücü: NECLA ERSOY, Eğitmen: SILA BALIM, Eğitmen: AYŞE AYZA ERGÜN, Eğitmen: GÜL ÜNAL ÇOBAN, Araştırmacı/Uzman: MELİKE YİĞİT KOYUNKAYA, Araştırmacı/Uzman: SUAT TÜRKOGUZ (+12 kişi daha)
- **Resmî Çağrı Alanı (oto):** Tıbbi Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Sanat, Drama, Tiyatro & Kültürel Miras | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Sağlık, Rehabilitasyon, Beslenme & Spor
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Görme Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | STEM/STEAM, Deney & Mühendislik Tasarımı | Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal | Eğitsel Oyun, Oyunlaştırma & İstasyon
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Projemiz görme engelli öğrencilerin bireysel ihtiyaçları dikkate alınarak tasarlanmış Matematik ve Zeka Oyunları, Doğa ve Çevre, Kültür ve Miras, Uzay ve Bilim, Sağlıklı Beslenme temalarına yönelik okul dışı öğrenme deneyimlerinden oluşmaktadır. Projemiz 5 er günlük ve her gün farklı yerde gerçekleşecek etkinlikler halinde 3 grup ile gerçekleştirilecek olup 15 gün sürecektir. Projemizin hedef kitlesi İzmir ilinde bulunan Aşık Veysel Görme Engelliler Ortaokulu'nda öğrenim gören öğrencilerin tamamıdır. Aşık Veysel Görme Engelliler Ortaokulu, İzmir ilinin uzak ve yakın ilçeleri ile ülkemizin farklı şehirlerinden gelen görme engelli öğrencilere ev sahipliği yapmaktadır. Projemizde 5 tema ile ilgili gerçekleştirilecek etkinliklerle görme engelli öğrencilerin bilimsel olguları fark etmelerini sağlamak ve temaları ile ilgili alan bilgilerini güçlendirmek; merak duygularını, araştırma, sorgulama ve öğrenme isteklerini teşvik etmek; bilişsel, sosyal, görsel, motor becerilerini geliştirmek; bağımsız ve aktif yaşamı destekleyen fiziksel ve sosyal ortamlara katılımını kolaylaştıran uygulamalarla toplumda bağımsız yaşam sürdürebilmelerini destekleyen becerileri geliştirmeye katkı sunmak, öğrenme deneyimlerini zenginleştirmek, öğrencilerin potansiyellerini en üst düzeye çıkarmak amaçlanmaktadır. Projemiz öğrencilerimizin bağımsız hareket becerilerinin gelişimi başta olmak üzere sosyal bilişsel ve duyuşsal yönden çok yönlü gelişimini destekleyici okul dışı ortamlarda gerçekleştirilecek; ısınma oyunları, eğitsel oyunlar, drama, istasyon tekniği, yaparak yaşayarak öğrenme, tasarım oluşturma gibi farklı yöntem ve teknikleri içeren uygulamalardan oluşmaktadır. Bu uygulamaların etkililiği ve öğrencilerimiz üzerindeki etkileri farklı ölçme yöntemleri ile ortaya konulacaktır. Öğrencilerimize proje öncesinde ve sonunda FeTeMM tutum ölçeği uygulanarak sonuçlar analiz edilecektir. Proje sürecinde her günün sonunda öğrencilere günün temasına yönelik etkinlikleri değerlendirmesi için grup çalışmasına yer verilecektir. Ayrıca proje personeli öğrencileri Genişletilmiş Çekirdek Müfredat kapsamındaki beceriler yönünden gözlemleyerek gelişimlerini raporlaştıracaktır. Her grubun gerçekleştirdiği etkinliklerin bitiminde öğrencilere proje memnuniyet anketi ve bu anket verilerine destek olması için 3 gruptan toplam 10 katılımcıyla röportajlar gerçekleştirilecektir. Proje kapsamında elde edilen sonuçlar ve değerlendirme sürecine yönelik yapılan çalışmalar raporlaştırılacak, alan yazına katkıda bulunması ve farklı çalışmalara yol gösterebilmesi amacıyla akademik bir çalışmaya dönüştürülecektir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (124B506): https://4000.tubitak.gov.tr/4008/124b506

#### T4008-226 | `124B567` — Doğal Terapi: Özel Gereksinimli Çocuklar İçin Doğa Tabanlı Eğitim Ve Etkinlikler

- **Çağrı Dönemi:** 2. Çağrı (2023/1) (2023)
- **Yürütücü ve Kurum:** NACİ UFUK YÜKSEKLİ — SİİRT İL MİLLİ EĞİTİM MÜDÜRLÜĞÜ
- **Kurum Türü (oto):** MEB (İl/İlçe MEM)
- **İl / Bölge (oto):** Siirt / Güneydoğu Anadolu
- **Etkinlik Tarihleri (Resmî Kart):** 02.09.2024 – 23.09.2024
- **Resmî Hedef Kitle (Kart):** Zihin yetersizliği tanılı özel gereksinimli bireyler
- **Resmî Anahtar Kelimeler (Kart):** Okul Dışı Eğitim, Bilim Tarihi, Sosyal, Astronomi, Farkındalık, Açık Alanlarda Fizik Eğitimi, Özel Eğitim, Doğa,
- **Ekip (12 kişi):** Yürütücü: NACİ UFUK YÜKSEKLİ, Eğitmen: ABDULHADİ ÖREN, Eğitmen: MUHAMMED EMİN ÇAVUŞOĞLU, Eğitmen: MALİK KAÇAR, Eğitmen: MUHAMMED TALHA BUTUR, Eğitmen: HÜSEYİN KURTUM (+6 kişi daha)
- **Resmî Çağrı Alanı (oto):** Doğa Bilimleri
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | STEM/STEAM, Deney & Mühendislik Tasarımı | Klinik / Terapötik Müdahale & Spor/Hareket
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Projenin amacı: Özel gereksinimli bireylerin fiziksel, bilişsel, duygusal ve sosyal becerilerini geliştirerek onların toplum içinde daha aktif ve bağımsız roller alabilmelerini sağlamaktır. Özel gereksinimli bireylerin temel akademik, günlük yaşam ve iş becerileri üzerinde çalışılacak, ayrıca onların merak, araştırma ve sorgulama yeteneklerinin teşvik edilmesi amaçlanmaktadır. Eğitimler, katılımcıların bağımsız yaşam becerileri ve kişisel gelişimlerine de destek olacak şekilde tasarlanmıştır. Ayrıca özel gereksinimli bireylerin akademik becerilerini, sosyal etkileşim ve duygusal düzenleme becerilerini geliştirerek, özgüven ve sosyal anlayışlarını artırmayı hedeflemektedir. Böylelikle toplumda bu bireylere yönelik farkındalık ve kabul seviyesinin artırılması, onların toplumsal entegrasyonunun desteklenmesini sağlayacaktır. Projenin kapsamı ve hedef kitlesi: Proje kapsamında gerçekleştirilecek eğitimler, Siirt?in Tillo İlçesi?nde bulunan Tillo Tabiat Parkı ve Tillo Kalesi gibi tarihi, bilimsel ve kültürel zenginliklere sahip alanlarda, doğa tabanlı ve ders dışı öğrenme yöntemleriyle yürütülecektir. Siirt İl Merkezi'nde bulunan lise düzeyinde öğrenim gören hafif düzeyde zihinsel engelli 20 öğrenciyi kapsayacak proje, öğrenciler için uygun çevre koşullarının hazırlanması ile gerçekleştirilecektir. Bu proje kapsamında gökyüzü gözlem etkinlikleri, basit deneyler, endemik ürün çalışmaları, geri dönüşüm ve sürdürülebilirlik konularında eğitimler verilecek, ayrıca Siirt kültürü tanıtılacaktır. Etkinlikler, öğrencilerin yetenek ve gereksinimlerine uygun olarak planlanmış ve alanında uzman eğitmenler ve rehberler tarafından yürütülecektir. Proje yöntemi ve beklenen sonuçları; önerilen projenin onaylanması halinde proje süresi başlamadan gerçekleştirilecek dört pilot çalışma ile proje ekibinin ve katılımcıların birbirleri ile ilişki kurmalarını sağlayacaktır. Basit seçkisiz yöntemle belirlenen zihinsel yetersizliği bulunan katılımcılara okul dışı öğrenme ile doğa tabanlı eğitim ve etkinlikler gerçekleştirilecektir. Bu yaklaşım, özel gereksinimli bireylerin bilimsel konulara olan ilgilerini ve anlayışlarını artıracak, aynı zamanda onlara yeni beceriler kazandıracak ve toplum içinde daha görünür ve aktif roller almalarını sağlayacaktır. Ayrıca katılımcılara yönelik olarak özgüven, sosyal etkileşim, duygusal zeka ve takım çalışması becerilerini geliştirme imkanı sunmaktadır. Bu durum, özel gereksinimli bireylerin toplum içindeki sosyal entegrasyonlarını ve bağımsız yaşam becerilerini güçlendirecek, aynı zamanda toplumun bu bireylere karşı farkındalığını ve kabulünü artıracaktır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (124B567): https://4000.tubitak.gov.tr/4008/124b567

#### T4008-266 | `124B108` — Girişimcilikte Kadının Gücü: Engelleri Birlikte Aşalım, Fırsatları Birlikte Yakalayalım!

- **Çağrı Dönemi:** 2. Çağrı (2023/1) (2023)
- **Yürütücü ve Kurum:** NESLİHAN CANPOLAT ÇIĞ — TOKAT GAZİOSMANPAŞA Ü.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Tokat / Karadeniz
- **Etkinlik Tarihleri (Resmî Kart):** 07.04.2025 – 13.04.2025
- **Resmî Hedef Kitle (Kart):** Fiziksel yetersizlik tanılı özel gereksinimli bireyler
- **Resmî Anahtar Kelimeler (Kart):** Kadın Girişimciliği, Girişimcilik, Engelli Birey, Girişimcilik Eğilimi,
- **Ekip (11 kişi):** Yürütücü: NESLİHAN CANPOLAT ÇIĞ, Araştırmacı/Uzman: REYHAN BASIK, Araştırmacı/Uzman: NİHAL ÖZDEMİR, Araştırmacı/Uzman: OĞUZCAN ÇIĞ, Eğitmen: SEDA SUCU, Araştırmacı/Uzman: TUĞBA KILIÇER (+5 kişi daha)
- **Resmî Çağrı Alanı (oto):** Sosyal ve Beşeri Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Fiziksel Yetersizlik *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Ebeveyn / Vasi / Bakım Veren *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: ÖG Birey + Ebeveyn/Vasi Birlikte)*
- **Yapılış Şekilleri (oto):** Etkileşimli Uygulama Atölyesi
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Projenin amacı; fiziksel yetersizlik tanısı olan yetişkin kadınlara girişimciliğe ilişkin temel bilgi ve düşünme becerilerini kazandırmak, söz konusu kadınların girişimcilik süreci ile ilgili farkındalıklarını artırmak ve iş fikirlerini hayata geçirmeye özendirmektir. Kapsayıcı girişimcilik bakış açısıyla, dezavantajlı gruplar da girişimci faaliyetlerle ekonomik ve sosyal hayatın içinde yer almakta ve geleceklerini planlamaktadır. Girişimcilikte kapsayıcı yaklaşım toplumun tüm bireylerine kendi işini kurma ve yönetme konusunda eşit fırsat sunmaktadır. Aile ve Sosyal Hizmetler Bakanlığı yayınladığı Engelli Hakları Ulusal Eylem Planı (2023-2025) ve 2030 vizyonunda ?engelli bireylerin eşit vatandaşlar olarak potansiyellerini gerçekleştirebildikleri içermeci bir toplum inşa etmek? fikrinden hareketle çeşitli hedefler belirlemiştir. Bu hedeflerde; engelli girişimcilerin proje geliştirme kapasitelerinin güçlendirilmesi ve bu amaca yönelik eğitimlerin verilmesi gerektiği vurgulanmaktadır. Buna ek olarak engelli girişimciliğinin yaygınlaştırılması amacıyla farkındalık etkinliklerinin düzenlenmesi de Eylem Planı Hedef 4 faaliyet alanı içerisinde yer almaktadır. Projenin amacı doğrultusunda, çalışma grubunun belirlenebilmesi için amaçlı örneklem yöntemlerinden olan ölçüt örnekleme yöntemi kullanılacaktır. Proje kapsamında belirlenen amaca ilişkin fiziksel yetersizliği olan kadınların girişimciliğe ilişkin mevcut durumlarını belirlemek ve etkinlikler sonrasında girişimcilik bilgi düzeyi ve eğilimlerini ortaya koymak amacıyla nicel ve nitel araştırma yöntemlerinden yararlanılacaktır. Katılımcılardan girişimciliğe ilişkin temel bilgilerini ve niyetlerini ölçmek için proje kapsamında hazırlanan etkinlik uygulamalarının öncesi ve sonrasında girişimcilik ölçeği doldurmaları istenecek, katılımcılarla odak grup görüşmeleri gerçekleştirilecektir. Proje uygulama süreci kapsamında hazırlanan etkinlikler yedi gün olacak şekilde planlanmıştır. Proje sonucunda fiziksel yetersizlik tanısı olan yetişkin kadınların yeteneklerini ve hobilerini ekonomik açıdan çıktı üretecek bir iş fikrine dönüştürmeleri konusunda farkındalıklarının artması beklenmektedir. Önemli bir kazanım olacağı düşünülen; katılımcılar arasında ve katılımcıların girişimcilerle ve eğitmenlerle kurduğu etkileşimler, yeni iş birliklerinin kurulması ve yeni iş fikirlerinin ortaya çıkması proje hedeflerinin yanı sıra ek fırsatlar da sunabilir. Bu işbirliklerinin ve girişimlerin projeye katılan kadınların özel gereksinimli bireylere girişimcilik desteği veren kuruluşlara yaptığı başvuruların sayısını artıracağı düşünülmektedir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (124B108): https://4000.tubitak.gov.tr/4008/124b108

#### T4008-267 | `124B247` — "Engelsiz Gelecek İçin Stem Yolculuğu"

- **Çağrı Dönemi:** 2. Çağrı (2023/1) (2023)
- **Yürütücü ve Kurum:** TUĞÇE İNANAN — ADANA İL MİLLİ EĞİTİM MÜDÜRLÜĞÜ
- **Kurum Türü (oto):** MEB (İl/İlçe MEM)
- **İl / Bölge (oto):** Adana / Akdeniz
- **Etkinlik Tarihleri (Resmî Kart):** 16.12.2024 – 20.12.2024
- **Resmî Hedef Kitle (Kart):** Zihin yetersizliği tanılı özel gereksinimli bireyler
- **Resmî Anahtar Kelimeler (Kart):** Akademik Motivasyon, Zihin Engelli Öğrenci, Özel Eğitim,
- **Ekip (14 kişi):** Yürütücü: TUĞÇE İNANAN, Eğitmen: PINAR ATICI, Eğitmen: ESMA ÖZLEM ÜNLÜ, Eğitmen: SELCEN SELÇUK ALİŞAN, Eğitmen: MAHMUT TEKEŞ, Eğitmen: FADİME MENGİ (+8 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | STEM/STEAM, Deney & Mühendislik Tasarımı | Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Zihinsel yetersizliği olan öğrenciler dikkat, akıl yürütme, sosyal yaşam becerileri, hafıza ve bilgi transfer etme gibi birçok konuda sınırlılık yaşamaktadır. Bu sınırlılıklar bilişsel performans gerektiren ve soyut kavramlar içeren fen bilimleri alanında da yetersizlik yaşamalarına sebep olmaktadır. Her ne kadar son yıllarda fen eğitimi alanında zihinsel engelli öğrencilere yönelik bir değişim gerçekleşmiş olsa da, engelli bireylerin STEM eğitimi dünyasında var oluşu bütünsel olarak gerçekleşmemiştir (Jimenez, Croft, Twine & Gorey, 2021). STEM eğitimi akademik becerinin yanında engelli bireylerin toplum içindeki yaşamı için de önemli fırsatlar sunmaktadır. Öğrencilerin sorgulama becerilerinin yanı sıra matematik, okuryazarlık gibi konu alanlarındaki ve toplumdaki pek çok pratik uygulama gerektiren alanlarla bağlantı kurmalarına olanak sağlamaktadır (Yazıcıoğlu ve Kızılasalan, 2021). Adana son yıllarda çok fazla göç alan, çarpık kentleşmenin yoğun olduğu bir ildir. Projede özellikle Adana için dezavantajlı bölge olarak nitelendirilen Güney Adana bölgesinde bulunan okullardan seçilen, hafif ve orta düzey zihin engeli bulunan 40 ortaokul öğrencisinin (20+20 iki grup) yapılacak etkinliklerle fen eğitimi alanına ilişkin ilgi ve merak duymaları, olumlu tutum geliştirmeleri ve STEM motivasyonlarının arttırılması amaçlanmaktadır. Bu amaç doğrultusunda astronomi, botanik, mühendislik temel alanlarında etkinlikler yapılacaktır. Öğrencilerin okul yaşamının ötesinde geleceğe yönelik gelişimlerini destekleyen STEM eğitimi engelli öğrenciler için bir fırsat yaratmaktadır (Jimenez, Croft, Twine & Gorey, 2021). Proje kapsamında uygulanacak etkinlikler Adana Bilim Sanat Akademisi, Ali Nihat Gökyiğit Botanik Bahçesi, UZAYMER Gözlemevi?nde gerçekleştirilecektir. Farklı mekanlar kullanılarak öğrencilerin ilgi ve meraklarının arttırılması hedeflenmiştir. Gerçekleştirilecek uygulamaların etkisini ölçmek için, görüşme, günlük tutma, web2 araçları, ön test ve son test uygulanacaktır. Etkinlikler gerçekleştirilirken çekilecek fotoğraflar, etkinlik sonrası çıktılar ile proje sonrası bir sergi oluşturulacaktır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (124B247): https://4000.tubitak.gov.tr/4008/124b247

### 3. Çağrı (2024/1) — 30 Yeni Proje

#### T4008-227 | `125B027` — Paralimpik Sporcu Festivali: Öğren, Bilinçlen, Yeteneğini Keşfet, Sporcularla Oyna

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** MİRSAD ALKAN — İSTİNYE Ü. SAĞLIK BİLİMLERİ F. FİZYOTERAPİ VE REHABİLİTASYON B.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Belirtilmemiş / Belirtilmemiş / Türkiye Geneli
- **Etkinlik Tarihleri (Resmî Kart):** 23.10.2025 – 23.10.2025
- **Resmî Hedef Kitle (Kart):** Paralimpik oyunlara ilgi duyan tüm bireyler, Paralimpik oyunlara katılabilecek tüm bireyler, Proje hedef kitlesine bakım veren yakınları
- **Resmî Anahtar Kelimeler (Kart):** Aile Katılımı, Spor Bilimleri, Engelli, Fiziksel Aktivite, Sporcu Sağlığı,
- **Ekip (10 kişi):** Yürütücü: MİRSAD ALKAN, Araştırmacı/Uzman: GÜL DENİZ YILMAZ, Araştırmacı/Uzman: HATİCE KARABULUT, Araştırmacı/Uzman: BURCU PAMUKÇU, Araştırmacı/Uzman: NALAN ENGİN, Eğitmen: NİLAY DEMİR (+4 kişi daha)
- **Resmî Çağrı Alanı (oto):** Tıbbi Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Öğretmen, Aile/Vasi & Akran Ekosistemi | Sağlık, Rehabilitasyon, Beslenme & Spor
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Genel / Çoklu Özel Gereksinim *(Grup yapısı: Genel / Karma Özel Gereksinim)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Ebeveyn / Vasi / Bakım Veren *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: ÖG Birey + Ebeveyn/Vasi Birlikte)*
- **Yapılış Şekilleri (oto):** Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal | Eğitsel Oyun, Oyunlaştırma & İstasyon | Klinik / Terapötik Müdahale & Spor/Hareket
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Engelli bireylerin sosyal hayata katılımı, fiziksel aktiviteye erişimi ve sportif faaliyetlerde yer alması, yaşam kalitesini artırmak adına büyük önem taşımaktadır. Ancak, bu bireyler sıklıkla fiziksel ve sosyal engellerle karşılaşmakta ve toplumdan izole olabilmektedir. Projenin amacı, engelli bireylerin fiziksel aktiviteye katılımını artırmayı, paralimpik sporlara olan ilgiyi teşvik etmeyi ve sosyal kapsayıcılığı güçlendirmek ve fırsat eşitliği temelinde aile ve yakın çevresiyle rekreasyonel aktivitelere katılımını artırtmaktır. Ek olarak, paralimpik branşlarda yetenekli olan bireylerin cesaretlendirilmesi hedeflenmektedir. Ülkemizde paralimpik spor branşlarına olan ilgi, milli sporcuların uluslararası başarılarıyla artmış olsa da, bu alanda katılımı artıracak sürdürülebilir girişimlere ihtiyaç duyulmaktadır. Bu proje, doğuştan veya sonradan kazanılmış engellilik nedeniyle aktivite düzeyi azalan bireylerin fiziksel ve sosyal hayata dahil olmalarını desteklemek amacıyla kapsamlı bir festival etkinliği olarak planlanmıştır. Proje, fiziksel aktiviteye teşvikin ötesinde, bireylerin yeteneklerini keşfetmelerine ve toplumla daha güçlü bağlar kurmalarına olanak tanıyan yenilikçi bir yaklaşımla tasarlanmıştır. Proje kapsamında dört temel atölye düzenlenecektir. ?Öğren Atölyesi? fiziksel uygunluk, egzersiz fizyolojisi ve paralimpik spor biyomekaniği gibi bilimsel temelleri uygulamalı yöntemlerle katılımcılara aktarırken, ?Bilinçlen Atölyesi? adil oyun ve sosyal eşitlik ilkelerini temalarını sunacaktır. ?Yeteneğini Keşfet Atölyesi? katılımcıların basketbol, boccia ve okçuluk gibi branşları deneyimlemesini sağlayacak ek olarak sanal gerçeklik ve artırılmış gerçeklik teknolojileriyle spor deneyimlerini erişilebilir hale getirecektir. Ayrıca, fizyoterapistler tarafından yapılan değerlendirmelerle bireylerin yeteneklerine uygun branşlara yönlendirilmesi sağlanacaktır. ?Sporcularla Oyna Atölyesi? ise profesyonel paralimpik sporcularla bir araya gelme fırsatı sunarak dayanışma ve sosyal bağları güçlendirecektir. Yenilikçi yöntemlerle engelleri aşmayı amaçlayan bu festival, toplumda farkındalık yaratmanın yanı sıra, engelli bireyler için fırsat eşitliği sağlamayı ve sporun birleştirici gücünü vurgulamayı amaçlamaktadır. Etkinlik sonunda engelli bireylerin fiziksel aktiviteye katılımı cesaretlendirilirken engelli bireyin çevresindeki bakım veren yakınları ve alanda çalışan profesyoneller fırsat eşitliği temelinde ortak paydada buluşmak üzere yeni yöntemleri öğrenecektir. Etkinlik paydaşları olan Engelli Sporcu Eğitim ve Dayanışma Derneği ve Spor Fizyoterapistleri Derneği etkin katılımları ile proje yaygın etkisinin oluşmasında önemli katkı sağlayacaklardır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B027): https://4000.tubitak.gov.tr/4008/125b027

#### T4008-228 | `125B043` — Mutfakta Büyüyen Tatlar: Otizmli Çocuklarla Besin Seçiciliğini Azaltma Programı

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** MERVE ÖZVAR — İSTANBUL GEDİK Ü. SAĞLIK BİLİMLERİ F.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** İstanbul / Marmara
- **Etkinlik Tarihleri (Resmî Kart):** 25.08.2025 – 22.09.2025
- **Resmî Hedef Kitle (Kart):** 6-12 yaş arası otizm tanılı çocuklara yönelik olarak hazırlanmıştır.
- **Resmî Anahtar Kelimeler (Kart):** Beslenme Alışkanlıkları, Otizm Spektrum Bozuklukları,
- **Ekip (5 kişi):** Yürütücü: MERVE ÖZVAR, Araştırmacı/Uzman- AMİNE ATAÇ: Dr. Öğr. Üyesi, Araştırmacı/Uzman- ÇAĞLA PINARLI: Dr. Öğr. Üyesi, Eğitmen- AYŞE HÜMEYRA İSLAMOĞLU: Doç. Dr., Eğitmen- HURİYE ZAFERA: Öğr. Gör
- **Resmî Çağrı Alanı (oto):** Tıbbi Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Sağlık, Rehabilitasyon, Beslenme & Spor
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Otizm Spektrum Bozukluğu (OSB) *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** STEM/STEAM, Deney & Mühendislik Tasarımı | Gerçek Yaşam Simülasyonu, Uygulama Evi & İşbaşı Staj
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Bu proje, otizmli çocuklarda yaygın olarak görülen besin seçiciliğini azaltmayı ve sağlıklı besinleri tüketme isteğini artırmayı amaçlamaktadır. Mutfak ortamında otizmli çocukları uzman personellerle bir araya getirerek, çocukların farklı besinlere olan ilgisini uyandırmak ve tatları deneyimlemelerini sağlamak hedeflenmektedir. Proje, 6-12 yaş aralığında otizm spektrum bozukluğu tanısı almış çocukları kapsamaktadır. Katılımcılar, İstanbul Gedik Üniversitesi Engelsiz Yaşam ve Uygulama Merkezi ile Kartal Belediyesi bünyesinde bulunan besin seçiciliği olan otizmli çocuklar arasından seçilecektir. Bu çalışma, çocukların beslenme alışkanlıklarını geliştirmeye yönelik kapsayıcı bir toplum uygulamasıdır. Proje kapsamında haftada bir kez düzenlenecek toplam 5 tane mutfak atölyelerine çocuklar, uzman personellerle birlikte yemek yaparak farklı sebze ve meyvelerle etkileşimde bulunacaklardır. Atölyeler boyunca duyusal keşif oyunları, sebze tanıma ve basit tarif uygulamaları yer alacaktır. Mutfak atölyelerine ek olarak uzman fizyoterapist eşliğinde çocukların oral motor fonksiyonlarını desteklemek amacıyla somatosensöriyel egzersizlerin uygulanacağı son etkinlik ile çocukların besin seçiciliğinin azalması hedeflenmektedir. Beklenilen etkilerin ölçülebilmesi için proje başlangıcında ve bitişinde ebeveynleri tarafından doldurulacak besin seçiciliğine yönelik bir anket, modifiye edilmiş besin tüketim sıklığı anketi, 3 günlük besin tüketim kaydı ile çiğ ve pişmiş sebze-meyve tadımını gözlemlemeye yönelik bir tadım partisi yapılacaktır. Her atölye sonrasında çocuklar mutfakta yaptıkları lezzetleri ebeveynleri ile tadacaklar ve bu esnada uzman personeller tarafından ebeveynlere o haftaki etkinliğin amacı hakkında bilgiler verilecektir. Bu sayede ebeveynlerin, çocukların beslenme sürecine aktif katılımlarını artırarak, evde de sürekli uygulanabilir pratikler geliştirmeleri teşvik edilecektir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B043): https://4000.tubitak.gov.tr/4008/125b043

#### T4008-229 | `125B054` — Benim Ritmim Benim Müziğim!

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** SERDAR ÇELİK — ANKARA MÜZİK VE GÜZEL SANATLAR Ü.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Ankara / İç Anadolu
- **Etkinlik Tarihleri (Resmî Kart):** 12.09.2025 – 31.10.2025
- **Resmî Hedef Kitle (Kart):** Serebral Parsili
- **Resmî Anahtar Kelimeler (Kart):** Genel Müzik Eğitimi, Beyin Felci, Özel Eğitim, Fizik Tedavi ve Rehabilitasyon,
- **Ekip (7 kişi):** Yürütücü: SERDAR ÇELİK, Araştırmacı/Uzman: SAMİ PEKTAŞ, Araştırmacı/Uzman: ZAFER KURTASLAN, Eğitmen: DİDEM MUTLU KARŞIYAKALI DOĞAN, Araştırmacı/Uzman: EMRE ADIGÜZEL, Eğitmen: HAYRİYE ŞİMŞEK ÖZGÜNER (+1 kişi daha)
- **Resmî Çağrı Alanı (oto):** Sosyal ve Beşeri Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Sanat, Drama, Tiyatro & Kültürel Miras | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Fiziksel Yetersizlik *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Yaratıcı Drama, Tiyatro, Sanat & Masal | Eğitsel Oyun, Oyunlaştırma & İstasyon
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Bu proje, Serebral Palsi (SP) tanılı çocuklara verilen oyun, hareket ve dansa dayalı atölyelerin müzikal becerileri edinimini ortaya koymayı ve bu becerileri geliştirmeyi hedeflemektedir. SP?li bireyler, motor becerilerindeki yetersizlikler ve bilişsel sınırlamalar nedeniyle öğrenme süreçlerinde güçlükler yaşamaktadır. Müzik, onların hem fiziksel hem de duygusal gelişimlerini destekleyecek güçlü bir araçtır. Proje kapsamında Ankara Bilkent Şehir Hastanesi?nde tedavi gören SP tanılı çocuklara 8 hafta boyunca bireysel ve grup çalışmaları planlanmıştır. Bireysel oturumlar ve grup çalışmaları, çocukların sosyal etkileşim ve iş birliği becerilerini geliştirmeyi hedeflemektedir. Atölyelerde ritim çalışmaları, müzikal becerilerin edinimine yönelik hareket becerisi, dansa dayalı müzik temelli oyunlar ve bu proje kapsamında asistif teknolojilerine dayalı müzikal oyunlar ise genelleme oturumunda kullanılacaktır. Proje kapmasında zayıf deneysel desen türlerinden tek gruplu öntest-sontest kontrol grupsuz deneysel desen araştırmanın modeli olarak belirlenmiştir. Bu bağlamda öz değerlendirme formları, analitik dereceli puanlama anahtarı, gözlem formu ve görüşme formları kullanılacaktır. Proje sonunda, SP?li çocukların müzikal becerilerinde gözle görülür bir artış ve bu becerileri farklı kişi ve araçlara genelleyebilmeleri beklenmektedir. Geliştirilen müzikal becerileri test edebilecek asistif (Arduino mikro denetleyici ve çeşitli sensör ve butonlardan oluşan) yazılım ve donanıma dayalı ara yüzü kullanılarak ritim kalıpları analitik dereceli puanlama anahtarı kullanılarak puanlanacaktır. Eğitim oturumlarının bitmesinin ardından 2 ve 4. hafta sonra yapılacak izleme oturumları ile öğrenilen müzikal becerilerin kalıcılığı değerlendirilecektir. Proje, SP?li çocukların eğitimine yönelik yenilikçi bir model sunarak, bu alanda çalışan öğretmenler ve ebeveynler için rehberlik edecek bir kaynak oluşturmayı ve literatürdeki boşluğu doldurarak bilimsel ve toplumsal katkı sağlamayı amaçlamaktadır. Proje, müzik eğitiminin terapötik yönlerini öne çıkararak dijital müzik teknolojilerinin kullanımı ve bireysel ihtiyaçlara yönelik özelleştirilmiş eğitim yaklaşımlarını içermektedir. SP?li çocukların rehabilitasyonunda, müzik, oyun ve hareket temelli bu yenilikçi yöntem, eğitim ve terapi alanında fark yaratma potansiyeline sahip olup hem ulusal hem de uluslararası düzeyde örnek teşkil edebilecek niteliktedir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B054): https://4000.tubitak.gov.tr/4008/125b054

#### T4008-230 | `125B057` — Meslekler Tanıtılıyor, Engel Tanımayan İstihdam Kapıları Açılıyor!

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** GÜLÇİN ÇOBAN — YEŞİLYURT REHBERLİK VE ARAŞTIRMA MERKEZİ
- **Kurum Türü (oto):** RAM
- **İl / Bölge (oto):** Malatya / Doğu Anadolu
- **Etkinlik Tarihleri (Resmî Kart):** 28.09.2025 – 08.10.2025
- **Resmî Hedef Kitle (Kart):** Hedef ve orta düzeyde zihinsel yetersizliği olan bireyler
- **Resmî Anahtar Kelimeler (Kart):** Entegrasyon, İstihdam, Özel Eğitim, Mesleki Eğitim,
- **Ekip (15 kişi):** Yürütücü: GÜLÇİN ÇOBAN, Araştırmacı/Uzman: EZGİ SUMBAS, Araştırmacı/Uzman: ARZU TANRIVERDİ, Araştırmacı/Uzman: NECATİ ÇOBANOĞLU, Araştırmacı/Uzman: SILA DOĞMAZ TUNALI, Eğitmen: CEM İNAL (+9 kişi daha)
- **Resmî Çağrı Alanı (oto):** Sosyal ve Beşeri Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Bireylerin zorunlu öğrenim çağını tamamladıktan sonra topluma aktif katılımlarını, bağımsız yaşam becerilerini geliştirmelerini ve iş hayatına dahil olmalarını desteklemek amacıyla, Malatya ilinde hafif ve orta düzeyde zihinsel yetersizliği bulunan 14 özel gereksinimli bireyin yer aldığı bir istihdam projesi hazırlanmıştır. Bu katılımcıların belirlenmesinde amaçlı örneklem yöntemi kullanılmıştır. Çalışılacak grup özel gereksinimli bireylerden oluştuğu için uygun şartları sağlayan katılımcılar gönüllü öğrenci ve öğretmenlerden seçilmiştir. Proje paydaşlarımızdan olan Turgut Özal Özel Eğitim Meslek Okulu ve Ali Kuşçu Özel Eğitim Uygulama Okulu?ndan eşit sayıda katılımcı belirlenmiş, her birinin velilerinden muvafakatname alınarak yasal gereklilikler yerine getirilmiştir. Proje, katılımcılara meslekleri tanıtmayı, işverenlerle bir araya gelme imkânı sunmayı, özgüvenlerini artırmayı ve kültürel gezilerle sosyalleşmelerini sağlamayı hedeflemektedir. Toplam 10 gün sürecek olan projenin ilk ve son günlerinde açılış ve kapanış etkinlikleri düzenlenecek, kalan 8 günde ise tekstil, garsonluk, dokumacılık, temizlik, tarım, marangozluk, hayvancılık ve market gibi meslek alanlarında uygulamalı çalışmalar yapılacaktır. Bu uygulamalar, katılımcıların potansiyellerini ortaya koymalarına, işverenlerin özel gereksinimli bireylerle ilgili olumlu algılar geliştirmesine ve bireylerin topluma daha etkin katılımlarının sağlanmasına katkı sağlayacaktır. Projede, Turgut Özal Özel Eğitim Meslek Okulu öğrencilerinin mesleki tecrübeleriyle Ali Kuşçu Özel Eğitim Uygulama Okulu öğrencilerine rehberlik etmesi, eğitim sürecinde yardımlaşmayı ve dayanışmayı pekiştirecektir. Belirlenen günlerde, bazı uygulama çalışmalarının sonunda düzenlenecek doğa gezileri çerçevesinde Levent Vadisi ve seyir terası, Kırkgöz Sahil Park, Malatya Tabiat Parkı, Beyler Deresi Şehir Parkı ve Malatya Hayvanat Bahçesi gibi doğal ve kültürel noktalara ziyaretler planlanmıştır. Proje sonunda, özel gereksinimli bireylerin meslek seçimi konusunda farkındalık kazanmaları, işverenlerin tutumlarının olumlu yönde değişmesi ve Malatya?nın tanıtımına katkı sunulması beklenmektedir. Bu doğrultuda, proje süresince görev alacak proje ekibi ve öğretmenler katılımcılara birebir destek sunacak, onların ilgi ve yeteneklerini keşfetmelerine yardımcı olacaktır. Bu sayede, her bireyin potansiyelinin en üst düzeyde gelişmesine ve özgüveninin pekişmesine katkı sağlanacağı öngörülmektedir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B057): https://4000.tubitak.gov.tr/4008/125b057

#### T4008-231 | `125B083` — Hafif Düzeyde Zihinsel Yetersizlik Tanılı Bireylerin Ağız Sağlığının İyileştirilmesinde Ebeveyn Eğitiminin Rolü

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** GÜLÇİN BİLGİN GÖÇMEN — MARMARA Ü. DİŞ HEKİMLİĞİ F. RESTORATİF DİŞ TEDAVİSİ ABD.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Belirtilmemiş / Belirtilmemiş / Türkiye Geneli
- **Etkinlik Tarihleri (Resmî Kart):** 03.11.2025 – 15.05.2026
- **Resmî Hedef Kitle (Kart):** Hafif düzeyde zihinsel yetersizlik tanılı bireylerin ebeveynleri
- **Resmî Anahtar Kelimeler (Kart):** Zihinsel Yetersizlik, Ağız ve Diş Sağlığı, Özel Gereksinimli Çocuklar, Ebeveyn Bakımı, Mental Retardasyon,
- **Ekip (6 kişi):** Yürütücü: GÜLÇİN BİLGİN GÖÇMEN, Araştırmacı/Uzman: GÖKHAN GÖÇMEN, Araştırmacı/Uzman: FERİT BAYRAM, Eğitmen: SENEM AŞKIN EKİNCİ, Araştırmacı/Uzman: ÖZCAN KARAASLAN, Eğitmen: DERYA KARAASLAN
- **Resmî Çağrı Alanı (oto):** Tıbbi Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Öğretmen, Aile/Vasi & Akran Ekosistemi | Sağlık, Rehabilitasyon, Beslenme & Spor
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Ebeveyn / Vasi / Bakım Veren *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: ÖG Birey + Ebeveyn/Vasi Birlikte)*
- **Yapılış Şekilleri (oto):** Etkileşimli Uygulama Atölyesi
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Amaç: Bu projenin amacı hafif derecede zihinsel yetersizliği bulunan bireylere bakım sunan ebeveynlere verilecek eğitimlerle ebeveynlerin ağız hijyen uygulamaları konusunda çocuklarını yönlendirmeye teşvik etmek, bu sayede zihinsel yetersizlik tanılı bireylerin ağız hijyenlerini iyileştirmek ve dental tedavi ihtiyaçlarını azaltmaktır. Kapsamı ve hedef kitlesi: Projenin hedef kitlesini hafif derecede zihinsel yetersizliği bulunan bireylere bakım sunan ebeveynler oluşturmaktadır. Yöntemi ve beklenen sonucu: Ataşehir Özel Eğitim Meslek Okulu ve Marmara Üniversitesi Diş Hekimliği Fakültesi ile iş birliğiyle yürütülecek bu projede ebeveynlere yönelik düzenlenecek eğitim seminerinde ağız sağlığı, uygulamalı davranış analizi yöntemlerine dayanarak diş bakımının nasıl öğretileceği ve öğretim esnasında davranış problemi sergileyen bireylerin davranışlarıyla nasıl baş edileceği hakkında teorik ve pratik eğitimler verilecektir. Projenin başında ve sonunda uygulanacak ön test- son test sonuçlarının ve saha çalışmalarında zihinsel yetersizliği bulunan bireylerin ağız hijyeninin değerlendirilmesi ile ebeveyn eğitiminin zihinsel yetersizliği bulunan bireylerin ağız hijyeninin iyileştirilmesine etkisi ortaya konulacaktır. Projenin başarıya ulaşması sonucunda hafif zihinsel yetersizliği bulunan bireylerin ebeveynlerinin bu bireylerin ağız sağlığının sağlanması ve korunması konusundaki farkındalığı artırılacak, hafif zihinsel yetersizlik tanılı bireylerin ağız hijyeni alışkanlıklarını sağlamadaki kognitif ve motor becerileri geliştirilecek, ağız sağlıkları iyileştirilecek ve dental tedavileri ihtiyaçları azaltılacaktır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B083): https://4000.tubitak.gov.tr/4008/125b083

#### T4008-232 | `125B089` — Çifte Dezavantajdan Çifte Güce!

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** SONAY SERPİL ALPDOĞAN — ATATÜRK Ü.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Belirtilmemiş / Belirtilmemiş / Türkiye Geneli
- **Etkinlik Tarihleri (Resmî Kart):** 04.10.2025 – 16.11.2025
- **Resmî Hedef Kitle (Kart):** Zihinsel yetersizliğe sahip 12-18 yaş aralığındaki kız çocukları
- **Resmî Anahtar Kelimeler (Kart):** Zihinsel Yetersizlik, Dezavantajlı Gruplar, Plastik Sanatlar, Fiziksel Aktivite,
- **Ekip (17 kişi):** Yürütücü: SONAY SERPİL ALPDOĞAN, Araştırmacı/Uzman: HALİL DAŞKESEN, Araştırmacı/Uzman: BAŞAK GÜLÜM, Araştırmacı/Uzman: HASAN HÜSEYİN YILMAZ, Araştırmacı/Uzman: DENİZ BEDİR, Araştırmacı/Uzman: MURAT HAN ER (+11 kişi daha)
- **Resmî Çağrı Alanı (oto):** Tıbbi Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Sanat, Drama, Tiyatro & Kültürel Miras | Sağlık, Rehabilitasyon, Beslenme & Spor
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | Yaratıcı Drama, Tiyatro, Sanat & Masal | Klinik / Terapötik Müdahale & Spor/Hareket
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Zihinsel yetersizliğe sahip kız çocukları hem engelli hem de kadın olmalarından kaynaklanan sosyal dışlanma ve fırsat eşitsizliği gibi sorunlarla karşı karşıya kalmaktadır. Sosyal dışlanma, bireylerde çaresizlik, anlamsızlık, öfke, küçük düşme, üzüntü, utanç, stres, kaygı ve depresyon gibi çeşitli olumsuz psikolojik sorunlar doğurabilmektedir. Sosyal becerilerin geliştirilmesi, bu tür olumsuz durumlarla başa çıkmada etkili bir yöntem olarak öne çıkmaktadır. Proje kapsamında gerçekleştirilecek sanatsal etkinlikler ve sportif faaliyetler ile öncelikle katılımcıların sosyal becerilerinin gelişimi hedeflenmektedir. Bunun yanı sıra sportif faaliyetlerle kaba motor becerilerinin, sanatsal etkinliklerle ise ince motor becerileri ve görsel algılarının geliştirilmesi amaçlanmaktadır. Projenin hedef kitlesi, 12-18 yaş aralığındaki zihinsel yetersizliğe sahip 12 kız çocuğundan oluşmaktadır. Kil modelleme, topaç atölyesi, monobaskı sanatı, taş boyama, yaratıcı drama, ebru sanatı ve fotoğrafçılık gibi sanatsal etkinliklerin yanı sıra renkli engel parkuru, lobutlardan kaleye, balon avı yarışı, hızlı eller-çevik ayaklar ve macera oyun parkuru gibi sportif faaliyetler içeren bu proje, 7 hafta boyunca haftada 2 gün gerçekleştirilecektir. Etkinlikler sırasında her katılımcıya bireysel ilgi sağlanarak, etkin ve kapsayıcı bir öğrenme ortamı oluşturulması hedeflenmektedir. Projede kullanılacak veri toplama araçları arasında Sosyal Beceri Değerlendirme Ölçeği (SBDÖ), Urban-Jellen Yaratıcılık Testi, Zihinsel Yetersizlikler için Çocuk ve Yetişkinler Yaşam Kalitesi Ölçeği - Ebeveyn Formu ve yarı yapılandırılmış görüşme formu bulunmaktadır. Bu projenin beklenen etkisi, zihinsel yetersizliği olan kız çocuklarının bireysel gelişimlerini desteklemek, duygusal iyilik hallerini, sosyal ve motor becerilerini geliştirmek, yaşam kalitelerini ve yaratıcılık düzeylerini artırmak, ayrıca çalışmalarının sergileneceği etkinlikle beraber toplumsal farkındalığı yükselterek daha kapsayıcı bir toplum anlayışını güçlendirmektir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B089): https://4000.tubitak.gov.tr/4008/125b089

#### T4008-233 | `125B147` — Özel Gereksinimli Bireyler İçin Organik Tarımla Doğaya Dokunuş

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** BÜŞRA HİLAL YÜCEL — GİRESUN İL MİLLİ EĞİTİM MÜDÜRLÜĞÜ
- **Kurum Türü (oto):** MEB (İl/İlçe MEM)
- **İl / Bölge (oto):** Giresun / Karadeniz
- **Etkinlik Tarihleri (Resmî Kart):** 02.03.2026 – 06.03.2026
- **Resmî Hedef Kitle (Kart):** Giresun İlindeki Okullarda Öğrenim Gören Zihin Yetersizliği Tanılı Özel Gereksinimli Öğrenciler
- **Resmî Anahtar Kelimeler (Kart):** Organik Tarım, Tarımsal Eğitim, Özel Eğitim, Doğa Eğitimi,
- **Ekip (21 kişi):** Yürütücü: BÜŞRA HİLAL YÜCEL, Araştırmacı/Uzman: BURCU ŞAHİN, Eğitmen: GÜLSÜM AKAR, Eğitmen: DERYA YAMAN, Eğitmen: SÜLEYMAN AKDEMİR, Eğitmen: BORA AYDIN (+15 kişi daha)
- **Resmî Çağrı Alanı (oto):** Tarımsal Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | STEM/STEAM, Deney & Mühendislik Tasarımı | Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal | Eğitsel Oyun, Oyunlaştırma & İstasyon
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > a) Amacı: Bu proje, zihin yetersizliği tanılı özel gereksinimli bireylerin bireysel ve sosyal gelişimlerini desteklemek amacıyla oluşturulmuştur. Projenin temel amacı, katılımcıların organik tarım uygulamaları ile çevreye duyarlılık kazanmaları, günlük yaşam becerilerini geliştirmeleri ve bilimsel düşünce süreçlerini deneyimlemeleridir. Proje, katılımcıların doğayla etkileşimlerini artırarak onların bireysel potansiyellerini keşfetmelerini hedeflemektedir. b) Kapsamı ve Hedef Kitlesi: Proje kapsamında, 5 gün boyunca özel olarak tasarlanmış uygulamalı etkinlikler gerçekleştirilecektir. Katılımcılar, mini sera yapımı, tohum ekimi, kompost hazırlama, doğal böcek ilaçları üretimi ve hasat gibi faaliyetlerle organik tarımın temel ilkelerini öğrenecektir. Bu süreçte, 24 zihin yetersizliği tanılı özel gereksinimli birey, birebir destek ve uzman eğitmenlerin rehberliğiyle etkinliklere katılacaktır. Etkinlikler sırasında güvenlik önlemlerine dikkat edilecek ve materyaller, katılımcıların ihtiyaçlarına uygun olarak seçilecektir. c) Yöntemi ve Beklenen Sonucu: Proje, katılımcıların bireysel ihtiyaçlarına göre uyarlanmış uygulamalı etkinlikler ve birebir destekle yürütülecektir. Sağlık personeli ve uzman eğitmenler sürece dahil edilerek, güvenli ve erişilebilir bir öğrenme ortamı oluşturulacaktır. Proje sonucunda, katılımcıların çevre bilinci kazanması, günlük yaşam becerilerinde gelişim göstermesi ve bilimsel uygulamalara yönelik olumlu bir tutum sergilemeleri beklenmektedir. Elde edilen kazanımlar, özel gereksinimli bireylerin topluma entegrasyonunu destekleyecek ve bilim kültürünün yaygınlaşmasına katkı sağlayacaktır. Proje çıktıları, benzer projelere rehberlik etmek amacıyla ilgili kurumlarla paylaşılacaktır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B147): https://4000.tubitak.gov.tr/4008/125b147

#### T4008-234 | `125B154` — Dile Getir: Devlet Himayesindeki Çocukların Dil Ve Konuşma Gelişim İhtiyaçlarının Tespiti Ile Bakım Verenlere Yönelik Bir Destek Eğitimi Programı

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** DİLBER KAÇAR KÜTÜKÇÜ — BİRUNİ Ü.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Belirtilmemiş / Belirtilmemiş / Türkiye Geneli
- **Etkinlik Tarihleri (Resmî Kart):** 14.10.2025 – 31.03.2026
- **Resmî Hedef Kitle (Kart):** Çocuk Evleri'nde çalışan bakıcılar ve diğer personel, Çocuk evlerinde yaşayan ve dil ve konuşma güçlü olan çocuklardan sorumlu olan bakım verenler, Çocuk Evlerindeki bakım verenlerle çocukların bakımı ve gelişimiyle ilgilenen diğer uzmanlar, Dil ve konuşma güçlüğü/bozukluğu olan bireylerle ilgili çalışmaları olan öğretim elemanları
- **Resmî Anahtar Kelimeler (Kart):** Dil ve Konuşma Bozuklukları,
- **Ekip (8 kişi):** Yürütücü: DİLBER KAÇAR KÜTÜKÇÜ, Araştırmacı: FENİSE SELİN KARALI, Araştırmacı: MEHMET EMRAH CANGİ, Araştırmacı: SAMET TOSUN, Araştırmacı: ÇAĞDAŞ KARSAN, Araştırmacı: MELTEM ŞEN AKSÜT (+2 kişi daha)
- **Resmî Çağrı Alanı (oto):** Sosyal ve Beşeri Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Dil ve Konuşma Bozukluğu *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Ebeveyn / Vasi / Bakım Veren | Profesyoneller / Kamu & İşveren *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: ÖG Birey + Ebeveyn/Vasi Birlikte)*
- **Yapılış Şekilleri (oto):** Klinik / Terapötik Müdahale & Spor/Hareket
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Bu proje, çocuk evlerinde kalan çocukların dil ve konuşma becerilerine yönelik ihtiyaçlarının belirlenmesini, bakım verenler aracılığıyla uygulanacak bir dil ve konuşma destek programının etkililiğinin değerlendirilmesini ve projenin çıktılarının diğer bakım verenler ile profesyonellere eğitim ve farkındalık faaliyetleri yoluyla yaygınlaştırılmasını hedeflemektedir. Proje dört aşamadan oluşmaktadır: Birinci aşama, Çocuk Evleri'nde çalışan yöneticiler, bakıcılar, psikologlar, çocuk gelişimi uzmanları, sosyal hizmet uzmanları ve dil ve konuşma terapistlerini bir araya getiren bir çalıştay düzenlemeyi kapsamaktadır. Bu çalıştayda, çocukların dil ve konuşma ihtiyaçları belirlenerek mevcut bakım sisteminin bu ihtiyaçları karşılama kapasitesi değerlendirilecektir. Çalıştay, nitel bir araştırma yöntemi olan odak grup görüşmesi şeklinde tasarlanacak ve elde edilen veriler MAXQDA yazılımı kullanılarak analiz edilecektir. Tüm süreç boyunca uygun inandırıcılık (trusworthiness) prosedürlerine başvurulacaktır. İkinci aşama, bakıcılara yönelik genel bir eğitim programı sunmayı içermektedir. Bu programda, dil ve konuşma bozuklukları ile doğal dil öğretim yöntemleri hakkında bilgi verilecektir. Üçüncü aşama, dil ve konuşma bozukluğu olan çocuklarla çalışan 10 bakıcı için grup eğitimi uygulamalarını kapsamaktadır. Bu eğitimlerin, bakım verenlerin becerileri üzerindeki etkisi uygun ölçekler, anketler ve video tabanlı davranış analizleriyle değerlendirilecek ve analizlerde gerekli güvenilirlik prosedürleri uygulanacaktır. Son aşama, elde edilen sonuçların yaygınlaştırılmasını hedeflemektedir. Bu kapsamda, diğer kurumlardaki bakım verenlere ve Türkiye?deki üniversitelerin dil ve konuşma terapisi bölümlerinde görev yapan öğretim elemanları ile öğrencilere yönelik bir seminer düzenlenecek ve bir kitapçık hazırlanacaktır. Çalışmanın çıktılarının öncelikle, korunmaya muhtaç çocukların dil ve konuşma gelişimlerine yönelik ihtiyaçların belirlenmesine katkı sağlaması beklenmektedir. Bunun yanı sıra, bu çocuklara sunulan hizmetlerin niteliği artırılacak; bozuklukların erken tespiti ve erken dönemde yönetilmesi mümkün hale gelecektir. Dahası, ikincil bozuklukların (örn., sosyal anksiyete, davranım bozukluğu) önlenmesine katkıda bulunulacaktır. Ayrıca, projenin toplumsal farkındalığın artırılmasına, etkili sosyal politikaların geliştirilmesine ve literatüre önemli bir katkı sunmasına olanak sağlayacağı ümit edilmektedir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B154): https://4000.tubitak.gov.tr/4008/125b154

#### T4008-235 | `125B160` — Öğrenme Güçlüğü Olan Öğrencilerde Doğa Temelli Uygulamaların Ve Gevşeme Tekniklerinin Duygu Düzenlemeye Ve Benlik Saygısına Etkisi

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** BAHANUR MALAK — ARDAHAN Ü. SAĞLIK BİLİMLERİ F. HEMŞİRELİK B.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Ardahan / Doğu Anadolu
- **Etkinlik Tarihleri (Resmî Kart):** 06.09.2025 – 20.05.2026
- **Resmî Hedef Kitle (Kart):** Öğrenme güçlüğü tanısı almış, 10-12 yaş arası öğrenciler
- **Resmî Anahtar Kelimeler (Kart):** Duygusal Başa Çıkma, Öğrenme Güçlüğü, Bilişsel Davranışçı Terapi, Benlik Saygısı, Özel Gereksinimli Öğreniciler, Duygu Düzenleme, Baş Etme Stratejileri, Psikososyal Müdahale, Gevşeme, Sanal Gerçeklik,
- **Ekip (4 kişi):** Yürütücü: BAHANUR MALAK, Araştırmacı/Uzman: ADEVİYE AYDIN, Araştırmacı/Uzman: ZEYNEP YILDIRIM, Araştırmacı/Uzman: RUMEYSA LALE TORAMAN
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Sağlık, Rehabilitasyon, Beslenme & Spor
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Özel Öğrenme Güçlüğü (ÖÖG) *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | STEM/STEAM, Deney & Mühendislik Tasarımı | Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal | Klinik / Terapötik Müdahale & Spor/Hareket
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Bu projenin amacı öğrenme güçlüğü (ÖG) olan öğrencilerde doğa temelli uygulamaların ve gevşeme tekniklerinin duygu düzenlemeye ve benlik saygısına etkisini incelemektir. Kapsamı ve hedef kitlesi: Proje, Ardahan ilindeki özel eğitim ve rehabilitasyon merkezlerine başvuran ve ÖG tanısı almış, 10-12 yaş arası, gönüllü, projeye katılmaya engel bir hastalığı olmayan 25 öğrenci ile yürütülecektir. Yöntemi ve beklenen sonucu: Tek grup öntest- sontest kontrol grupsuz deneysel desenin kullanılacağı proje, Ardahan Üniversitesi Sürekli Eğitim, Uygulama ve Araştırma Merkezi?nde Haziran 2025- Şubat 2026 tarihleri arasında yapılacaktır. Araştırma öncesi öğrencilerin ebeveynlerinden proje onayı alınıp, öğrencilere tüm oturumlarda projedeki 3 görevli ve birer merkez personeli eşlik edecektir. Projeye katılacak öğrencilere Kişisel Bilgi Formu, Çocuklar için Rosenberg Benlik Saygısı Ölçeği ve Çocuk ve Ergenlerde Duygu Düzenleme Ölçeği uygulanacaktır. Proje 8 hafta boyunca her hafta 1 oturum olacak şekilde psikososyal müdahalelerin uygulamasıyla yürütülecektir. Proje içeriğinde gevşeme egzersizleri, solunum egzersizi, sanal gerçeklik destekli orman banyosu gibi müdahaleler olacaktır. Verilerin analizinde yüzdelik dağılım, tek yönlü ANOVA, bağımsız örneklem t testi, bağımlı gruplarda t testi, Chi-square ve Pearson korelasyon kullanılacaktır. İstatistiksel anlamlılık düzeyi p<.05 olarak kabul edilecektir. Bu projede doğa temelli uygulamaların ve gevşeme tekniklerinin ÖG olan öğrencilerin duygu düzenlemelerini geliştirmesi ve benlik sayısını arttırması beklenmektedir. Duygu düzenlemeleri gelişen ve benlik sayısı artan öğrencilerin sosyal hayat ve okula psikososyal uyumlarının artacağı düşünülmektedir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B160): https://4000.tubitak.gov.tr/4008/125b160
  - [Proje Web Sitesi] https://www.ardahan.edu.tr/Website/Contents.aspx?PageID=3725: https://www.ardahan.edu.tr/Website/Contents.aspx?PageID=3725
  - [Haber / Duyuru] Proje Web / Kaynak Bağlantısı: https://ardahanhaberi.com/tubitak-destekli-proje-ozel-gereksinimli-ogrencilerin-gelisimine-katki-saglayacak/187646/
  - [Haber / Duyuru] Proje Web / Kaynak Bağlantısı: https://www.ardahanhaber.com.tr/tubitak-destekli-proje-ardahan-universitesinde-hayata-gecti/55978
  - [Haber / Duyuru] Proje Web / Kaynak Bağlantısı: https://www.ardahanmedyagazetesi.com/haber/ardahan_universitesinden_tubitak_destekli_onemli_proje_basarisi-12798.html
  - [Proje Web Sitesi] https://www.ardahan.edu.tr/Website/Contents.aspx?PageID=4906: https://www.ardahan.edu.tr/Website/Contents.aspx?PageID=4906

#### T4008-236 | `125B169` — Sakin Şehrimde Bir Göç Hikayesi: Gri Balıkçıl Kuşları

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** ŞEYDA KURNAZ — CUMHURİYET ORTAOKULU
- **Kurum Türü (oto):** Özel Eğitim / Resmî Okul
- **İl / Bölge (oto):** Aydın / Ege
- **Etkinlik Tarihleri (Resmî Kart):** 12.06.2025 – 19.06.2025
- **Resmî Hedef Kitle (Kart):** Özel Gereksinimli Öğrenciler
- **Resmî Anahtar Kelimeler (Kart):** Göçmen Kuşlar, Özel Gereksinimli Öğreniciler, Gözlem,
- **Ekip (11 kişi):** Yürütücü: ŞEYDA KURNAZ, Araştırmacı/Uzman: Prof. Dr. MEHMET ÖZDEMİR, Eğitmen: Dr. ONUR ÖRTLEK, Eğitmen: KADER GÜLEÇ, Eğitmen: SERKAN DEMİR, Eğitmen: SEÇİL ÇİLENGİR GÜLTEKİN (+5 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Sanat, Drama, Tiyatro & Kültürel Miras | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Projede Aydın ili Yenipazar ilçesi ortaokul kademesinde öğrenim gören kaynaştırma ve hafif, orta-ağır düzeyde zihinsel yetersizlik tanısı bulunan öğrencilerin, doğada uygulama ağırlıklı eğitimle sulak alanlar ve çevresinde yaşayan göçmen kuşları ve konaklama alanlarını inceleyerek, fiziksel, bireysel ve sosyal gelişimlerinin desteklenerek sürdürülebilir yaşam becerilerinin basitleştirilmiş müfredat farklılaştırma yaklaşımıyla sağlamak amaçlanmaktadır. Bu amaç çerçevesinde özel gereksinimli öğrenciler Aydın'ın tek (Citta Slow) (Yavaş Kent) ünvanına sahip Yenipazar ilçesini kendisine yuva edinen gri balıkçıl kuşlarını gözlemleyeceklerdir. Farklılaştırılmış öğretim, öğrencinin öğrenme deneyimlerinde merak, yaratıcılık, hayal gücünü esas aldığı için öğrenci için öğrenmeyi anlamlı hale getirmektedir. Bu bağlamda, klasik eğitim anlayışıyla öğrencilerin öğrenme deneyimlerinin dışında tutulması veya klasik testlerle başarının ölçülmeye çalışılması kaygı yaratacağından sınıflarda çoklu zeka ve farklılaştırılmış öğretim uygulamalarına yer verilmesi bir gereklilik haline gelmektedir. Çoklu zeka alanlarını bütünleştirerek oluşturulan, Gözlem, Bilim, Sanat, Müzik, Drama, Oyun, Yazar Kuş, Doğa atölyelerinde özel gereksinimli 14 öğrencinin 6 gün sürecek etkinliklerle doğaya çok boyutlu bakarak, aktif olarak katılmaları sağlanacaktır. Bu proje sayesinde doğada geçirecekleri kaliteli zamanlarla hayatlarına yeni anılar katarken, akranları ile daha iyi bir ilişki geliştirmelerine özgüvenlerinin artmalarına yardımcı olacaktır. Atölye etkinlikleri sonunda yaratıcı drama ve masal ve dil etkinlikleri ifade etme yeteneğini kazanma, empati, yaratıcılık becerilerini geliştirmekle birlikte, neden-sonuç ilişkilerinde önemli mantık yürütme yollarını kullanarak sorgulayıcı ve bilimsel düşünmeleri sağlanacaktır. Proje ile doğa ve gökyüzünü içeren kocaman bir dünyayla arasında derin bir bağ kurmuş olunacaktır. Projede ortaya çıkan bütün ürünler projenin son günü Direcik'te Göçmen Kuşlar Gününde sergilenecektir. Öğrencilerin atölyelerdeki bireysel ve grup çalışmalarında öğrenme-öğretme süreçlerini takip etmek ve gözlem etkinlikleri çerçevesinde kazanılan deneyimler ve becerileri belirlemek amacıyla proje sonunda gözlem formları ve yarı yapılandırılmış görüşmeler yapılarak analizi yapılacaktır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B169): https://4000.tubitak.gov.tr/4008/125b169

#### T4008-237 | `125B181` — Özel Kalplerle Sağlıklı Adımlar

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** ŞAHİN AKIN — GÜLSÜM SAMİ KEFELİ ORTAOKULU
- **Kurum Türü (oto):** Özel Eğitim / Resmî Okul
- **İl / Bölge (oto):** Samsun / Karadeniz
- **Etkinlik Tarihleri (Resmî Kart):** 22.09.2025 – 26.09.2025
- **Resmî Hedef Kitle (Kart):** öğrenci eğitimi grubu
- **Resmî Anahtar Kelimeler (Kart):** Organik Tarım, Özel Eğitim, Sağlıklı Yaşam Biçimi Davranışları,
- **Ekip (15 kişi):** Yürütücü: ŞAHİN AKIN, Araştırmacı/Uzman: HARUN ÖZER, Eğitmen: MERYEM VURAL BATIK, Eğitmen: SEYHAN SOĞANCI, Araştırmacı/Uzman: MELEK DİRİCAN ÜNER, Araştırmacı/Uzman: DENİZ ÖZCAN (+9 kişi daha)
- **Resmî Çağrı Alanı (oto):** Tıbbi Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Sağlık, Rehabilitasyon, Beslenme & Spor
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği | Görme Yetersizliği *(Grup yapısı: Çoklu Engel Grubu (Paralel/Karma))*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Bu çalışmada Hafif Düzeyde Zihinsel Yetersizlik tanısı almış öğrencilerin kendi potansiyellerine erişebilecek düzeye ulaşabilecekleri bir alan olarak organik tarım ile sağlıklı beslenme konularında farkındalıklarını artırmak, sağlıklı beslenmeye ilişkin tutum düzeylerindeki gelişimi izlemek ve uygulanan etkinliklerin sosyal becerilerinin gelişimine etkisini araştırmak amaçlanmaktadır. Bu amaçla Samsun ilinde eğitim görmekte olan 10-12 yaş grubu hafif düzeyde zihinsel yetersizlik tanısı almış olan öğrencilerin devam ettiği ortaokullardan rastgele ve gönüllü seçilmiş 20 ortaokul öğrencisi katılımcı grubunu oluşturmaktadır. Projede alanında uzman eğitmenler ve uzmanlar liderliğinde uygulamalı olarak gerçekleştirilen sağlıklı beslenme ve organik tarım etkinlikleri ile öğrencilerinin gelişimine destek olunması planlanmaktadır. Projede nitel ve nicel araştırma yöntemlerinin bir arada kullanıldığı karma yöntem araştırması kullanılacaktır. Bu amaçla proje öncesi ve sonrasında öğrencilerin ?Sağlıklı beslenmeye ilişkin tutum ölçeği?, Sosyal becerilerindeki değişimi belirlemek amacıyla etkinliklere uygun olarak uzman görüşü alınarak geliştirilmiş kontrol listesi kullanılacaktır. Ayrıca, katılımcı öğrenci seviyesine ve etkinliklere uygun olarak uzman görüşleriyle oluşturulmuş, hafif düzeyde zihinsel yetersizlik tanısı almış öğrencilerin cevaplayabilecekleri sorulardan oluşan ?Sağlıklı Beslenme ve Organik Tarım Etkinliklerine yönelik yarı yapılandırılmış görüşme formu? kullanılacaktır. Her etkinlik günü sonunda öğrenciler ile gerçekleştirilecek olan ?Fotoğrafımız-Etkinliğimiz? ve ?Organik Tarım ile Sağlıklı Beslenme Günlüğüm? etkinliği ile öğrencilerin etkinlikler sırasındaki düşünce, duygu ve inançlarını tespit etmek ve elde edilen verilerin desteklenmesi sağlanacaktır. Projemizin 22-26 Eylül 2025 tarihleri arasında Samsun Sema- Cengiz Büberci Mesleki ve Teknik Anadolu Lisesinde 20 katılımcı öğrenci ile gerçekleştirilmesi planlanmaktadır. 21 etkinliğin yer aldığı proje ekibinde 5 uzman, 9 eğitmen, 5 rehber ve 1 sağlık personeli bulunmaktadır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B181): https://4000.tubitak.gov.tr/4008/125b181

#### T4008-238 | `125B249` — Ötekileşmiyorum Bilim Ve Sanatla Özgürleşiyorum 2

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** DİLEK ÇAPAR — ANTALYA KEPEZ İLÇE MİLLİ EĞİTİM MÜDÜRLÜĞÜ
- **Kurum Türü (oto):** MEB (İl/İlçe MEM)
- **İl / Bölge (oto):** Antalya / Akdeniz
- **Etkinlik Tarihleri (Resmî Kart):** 09.06.2025 – 13.06.2025
- **Resmî Hedef Kitle (Kart):** İlkokulda eğitim görmekte olan 8-10 yaş aralığında görme engelli öğrenciler.
- **Resmî Anahtar Kelimeler (Kart):** Doğa, Aktüerya, Özel Eğitim, Sanat Eğitimi, Gözü Kapalı Tahmin,
- **Ekip (15 kişi):** Yürütücü: DİLEK ÇAPAR, Araştırmacı/Uzman: SEDAT ALTAŞ, Araştırmacı/Uzman: ÖZGE GÖÇER, Araştırmacı/Uzman: NİLGÜN AZEKEN, Eğitmen: MAHMUT SAÇAN, Eğitmen: ARİFE YAĞCA (+9 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Sanat, Drama, Tiyatro & Kültürel Miras | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Görme Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal | Yaratıcı Drama, Tiyatro, Sanat & Masal
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > 21. yüzyılın gereklilikleri arasında bulunan bilgi ve iletişim teknolojilerinin etkin kullanımı, tüm bireyler için olduğu gibi görme engelli bireyler için de kritik ve önemli bir beceri olarak değerlendirilmektedir. Bu bağlamda engelli bireyler özelinde görme engellilerin eğitiminde evrensel ölçütlere ve çağın gerektirdiği eğitim anlayışına ulaşılması son derece önemli ve gerekli olmaktadır. Bu proje, görme engelli çocukların dijital okuryazarlık becerilerini geliştirmeyi ve bu teknolojileri güvenli, bilinçli bir şekilde kullanabilmelerini sağlayarak daha bağımsız hareket edebilmelerine ve 21. Yüzyıl becerilerinden olan dijital beceriler konusunda gelişimlerini ve farkındalıklarını arttırmayı amaçlamaktadır. Projenin temel hedefi, öğrencilerin Web 2.0 araçlarını ve çeşitli dijital içerikleri kullanarak bilgiyi seçme, sentezleme ve bağımsız bir şekilde kullanma yetkinliğini kazanmalarını sağlamaktır. Dijital dönüşüm, eğitim süreçlerini kökten değiştirerek daha kişiselleştirilmiş, interaktif ve etkili öğrenme deneyimleri sunmaktadır. Bu kapsamda dijital araçlar, sanal gerçeklik, simülasyonlar ve diğer teknolojiler, görme engelli öğrencilerin soyut kavramları somut bir şekilde anlamalarına fırsat vermektedir. Proje, bu dijital araçlar aracılığıyla öğrencilerin erişilebilir ve kişiselleştirilmiş öğrenme materyallerine ulaşmasını hedeflemektedir. Öğrenciler, bireysel öğrenme ihtiyaçlarına uygun içeriklere erişerek kendi öğrenme süreçlerini daha iyi yönetebilme ve günlük yaşam becerileri kazanma fırsatına sahip olacaklardır. Proje kapsamında, 7 kız ve 8 erkek olmak üzere toplam 15 görme engelli öğrencinin 5 gün sürecek dijital okuryazarlık becerilerini geliştirme eğitimlerine katılması planlanmıştır. Eğitimlerde, öğrencilerin Web 2.0 araçlarını etkili bir şekilde kullanmaları, dijital içeriklere erişim sağlamaları ve bu içerikleri kendi öğrenme süreçlerine entegre etmeleri hedeflenmektedir. Bu süreç, görme engelli bireylerin bilim ve sanat eğitimlerine katılımlarını artıracak ve günlük yaşamlarında daha bağımsız bireyler olmalarını destekleyecektir. Görme engelli öğrencilerimizin dijital araçlar aracılığıyla bilgiyi seçme, sentezleme ve bağımsız bir şekilde kullanma yetkinliğini kazanmalarını sağlamak amacı doğrultusunda yapılacak olan dijital atölye çalışmaları ile öğrencilerimizin bağımsız olabilme sosyal-duygusal açıdan ise bir gruba ait olma, grup içinde sorumluluk alma ve başarma mutluluğunu yaşamalarının da gerçekleştirilmesine çalışılacaktır. Projemizin hedef kitlesini Vali Saim Çotur İlkokulun da eğitim görmekte olan 7 kız 8 erkek olmak üzere toplam 15 görme engelli öğrenci oluşturmaktadır. 9-13 Haziran tarihleri arasında 5 gün sürecek olan projemizde etkinlikler, alanında uzman olan eğitmenlerimiz eşliğinde gerçekleştirilecektir. Projenin sonuçları akademik makale yayınları ve ISSN?li dergi basımı ile ulusal ve uluslararası bilim camiasıyla paylaşılarak etkisinin arttırılması, eğitim paydaşlarının yararlanması ve projenin yaygınlaştırılması gerçekleşecektir. Yaygınlaştırma çalışmalarında çarpan etkisi sağlanabilmesi için proje sürecinde yapılan tüm etkinliklere ait fotoğraf ve videoların facebook, instagram ve twitter hesaplarında paylaşılması sağlanacaktır. Sonuç olarak, proje görme engelli bireylerin dijital teknolojilerle etkileşimlerini artırarak, onların toplumsal katılımlarını güçlendirmeyi ve bireysel özgüvenlerini geliştirmeyi amaçlamaktadır. Böylelikle öğrenciler, dijital dünyanın sunduğu fırsatları etkili bir şekilde kullanarak eğitim, bilim ve sanat alanlarında daha güçlü bir varlık gösterebileceklerdir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B249): https://4000.tubitak.gov.tr/4008/125b249

#### T4008-239 | `125B251` — Hayallerimizi Birlikte Gerçekleştiriyoruz!

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** AYŞE GİRENGİR — İZMİR İL MİLLİ EĞİTİM MÜDÜRLÜĞÜ
- **Kurum Türü (oto):** MEB (İl/İlçe MEM)
- **İl / Bölge (oto):** İzmir / Ege
- **Etkinlik Tarihleri (Resmî Kart):** 01.09.2025 – 05.09.2025
- **Resmî Hedef Kitle (Kart):** SINIF ÖĞRETMENLERİ
- **Resmî Anahtar Kelimeler (Kart):** Kaynaştırma Eğitimi, Eğitim Modeli, Kaynaştırma Uygulaması, Kapsayıcı İnovasyon, Eğitici Eğitimi, Özel Gereksinimli Öğreniciler, Özel Öğrenme Güçlüğü, Özel Eğitim, Eğitimde Drama, Bilişim Teknolojileri Eğitimi,
- **Ekip (14 kişi):** Yürütücü: AYŞE GİRENGİR, Araştırmacı/Uzman: LALE PERE, Araştırmacı/Uzman: SAFİYE SUNAY YILDIRIM DOĞRU, Araştırmacı/Uzman: VESİLE YILDIZ DEMİRTAŞ, Eğitmen: BURCU KILIÇ, Eğitmen: SEZGİN VURAN (+8 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Sanat, Drama, Tiyatro & Kültürel Miras | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Özel Öğrenme Güçlüğü (ÖÖG) *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Öğretmenler *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Yaratıcı Drama, Tiyatro, Sanat & Masal
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Proje Özeti a) Bu proje, özel eğitim gereksinimli özel öğrenme güçlüğü olan öğrencilere yönelik drama yöntemlerini kullanarak, öğretmenlerin pedagojik becerilerini artırmayı, öğrencilerin sosyal ve duygusal gelişimlerini desteklemeyi, öğrenme sürecini daha kapsayıcı ve etkileşimli hale getirmeyi ve öğrencilerin sosyal becerilerini geliştirmeyi amaçlamaktadır. Bu doğrultuda, öğretmenlere teorik bilgi ve pratik uygulamalar sunularak, özel gereksinimli öğrencilerin eğitim kalitesinin artırılması amaçlanmaktadır. b) **Projenin kapsamı, sınıf öğretmenlerine yönelik kapsayıcı eğitim yaklaşımlarını geliştirme ve özel eğitim gereksinimli bireylerden özel öğrenme güçlüğü (ÖÖG) grubunda olan öğrencilerle daha etkili bir şekilde çalışabilmeleri için çeşitli yöntemler sunmayı içeriyor. Özellikle atölye çalışmaları ve drama yöntemi ile; hem teorik hem de pratik açıdan, öğretmenlerin eğitim tekniklerini sınıf ortamında uygulayabilmeleri için kapsayıcı eğitim ilkesi açısından detaylı bir şekilde işlenecektir. **Bu projenin hedef kitlesi: İzmir İlinin 30 ilçesinden olan daha önce Tübitak destek programları Projelerinde geçerli olan benzer bir projeye katılmamış, eğitimde drama yöntemlerini öğrenmek ve sınıflarında uygulamak isteyen 30 sınıf öğretmenidir . Bu hedef kitlenin seçilmesindeki amaç, öğretmenlerin kapsayıcı eğitim konusunda hem teorik bilgi hem de pratik beceriler kazanmasını sağlayarak kaynaştırma sınıflarında daha etkili bir öğrenme ortamı oluşturmaktır. c) **Bu projenin yöntemi, 5 günlük bir eğitim programı çerçevesinde, kapsayıcı eğitim ve drama yöntemlerini teorikve pratiği birleştirerek öğretmenlerin hem bilgilerini hem de becerilerini geliştirmeyi hedefler. Ayrıca, katılımcıların uygulamaya yönelik çıktılar oluşturmasını sağlayarak eğitimin sürdürülebilirliğini artırır. ** Bu projenin beklenen sonuçları, sınıf öğretmenlerinin kapsayıcı eğitim becerilerini artırarak drama yöntemlerinin etkili şekilde nasıl kullanılacağına dair bilgi ve beceri kazanıp, kapsayıcı eğitimin temellerini ve özel eğitim gereksinimli öğrencilerin ihtiyaçlarını daha iyi anlayacakları bilgi ve donanım kazanacaklardır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B251): https://4000.tubitak.gov.tr/4008/125b251

#### T4008-240 | `125B263` — İşitme Kayıplı Çocukların Yürütücü İşlevlerinin Desteklenmesi 2

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** TAMER GENÇ — TOKAT GAZİOSMANPAŞA Ü. EĞİTİM F. ÖZEL EĞİTİM B.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Tokat / Karadeniz
- **Etkinlik Tarihleri (Resmî Kart):** 13.10.2025 – 15.10.2025
- **Resmî Hedef Kitle (Kart):** 3-14 yaş aralığında işitme kayıplı öğrenci ile çalışan özel eğitim, sınıf ya da branş öğretmenleri
- **Resmî Anahtar Kelimeler (Kart):** Çalışma Belleği, Yürütücü İşlevler, Bilişsel Beceri,
- **Ekip (8 kişi):** Yürütücü: TAMER GENÇ, Araştırmacı/Uzman: ESRA KAZAN, Eğitmen: MURAT DOĞAN, Eğitmen: EMEL ERTÜRK, Eğitmen: BELGİN SEVGİ İÇYÜZ, Eğitmen: ÇİĞDEM KOL (+2 kişi daha)
- **Resmî Çağrı Alanı (oto):** Sosyal ve Beşeri Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** İşitme Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Öğretmenler | Tipik Gelişen Akranlar / Kardeşler *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | Yaratıcı Drama, Tiyatro, Sanat & Masal | Akran Aracılı / Tersine Kaynaştırma / Mentörlük
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > İşitme kayıplı çocukların dil becerilerinde tipik gelişim gösteren akranlarından düşük performans sergilediğini belirten araştırmalar bulunmaktadır. Kaynaştırma/bütünleştirme eğitimlerinin arttığı son yıllarda araştırmacılar her iki grup arasındaki farkı kapatabilmek için odyolojik ve demografik değişkenlere odaklanmışlardır. Pisoni (2000) odyolojik ve demografik değişkenlerin dil gelişimi üzerinde etkili olduklarını ancak etkisi olan ve açıklanamayan değişkenlerin de olduğunu, bu değişkenlerin bilişsel süreçlerle açıklanabileceğini belirtmiştir. Bu bağlamda odaklanılması gereken önemli bilişsel süreçlerden birisi dil becerileri ile karşılıklı olarak ilişkili olduğu bilinen (Carlson, 2018; Kronenberger vd., 2014a; Landa & Goldberg, 2005) yürütücü işlevlerdir. Yürütücü işlevler; çalışma belleği, ketleyici kontrol ve bilişsel esneklik temel bileşenlerinden oluşan çatı kavramdır (Diamond, 2013; Perone, Almy & Zelazo, 2018; Zelazo, 2015). Bu bileşenler bağımsız ya da birlikte kullanılarak hedefe yönelik davranışlarımızı (ör. problem çözme, bir olay ya da sohbeti başlatma, akıl yürütme vb.) gerçekleştirmemizi sağlamaktadırlar (Zelazo, 2015). Dil becerilerinde olduğu gibi işitme kayıplı çocuklar yürütücü işlevlerde de güçlük yaşamaktadırlar (Kronenberger, Xu & Pisoni, 2020). Yürütücü işlevlerin geliştirilebilen beceriler (Zelazo, 2015) olduğu göz önünde bulundurulduğunda işitme kayıplı çocukların yürütücü işlevlerinin desteklenmesi hem dil hem akademik hem de öz düzenleme becerilerinin gelişimine katkıda bulunacaktır. Bu çalışmanın amacı; işitme kayıplı çocuklarla çalışan öğretmenlere çocukların yürütücü işlev becerilerini destekleyici yöntem ve tekniklere ilişkin eğitimler sağlamaktır. Proje atölyeleri işitme kayıplı çocukların yürütücü işlevlerinin geliştirilmesiyle dil ve akademik becerileri arasındaki ilişki bağlamında kurgulanmıştır. Bu doğrultuda eğitim sürecinde yürütücü işlevlerin nasıl destekleneceğine ilişkin bilgi ve örnekler sunulması planlanmaktadır. Araştırmanın hedef kitlesi 3-14 yaş arası işitme kayıplı çocuklarla çalışan öğretmenlerdir. Araştırma nicel araştırma yöntemlerinden tek grup öntest-sontest desen ile desenlenmiştir. Eğitimler sonucunda öğretmenlerin yürütücü işlevler hakkında bilgi sahibi olmaları, dil ve akademik becerilerini destekleme sürecinde yürütücü işlevleri geliştirici uygulamalara yer vermeleri, derslerde çocukların yürütücü işlev becerilerini destekleyici stratejileri biliyor ve etkin bir şekilde kullanabiliyor olmaları, ders sonrası etkinlikleri ve yürütücü işlevleri destekleyecek oyun örneklerini biliyor olmaları beklenmektedir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B263): https://4000.tubitak.gov.tr/4008/125b263

#### T4008-241 | `125B275` — Birlikte Güçleniyoruz: Baba Çocuk Etkinliği

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** ECE KARA — SÜLEYMAN DEMİREL Ü. EĞİTİM F.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Belirtilmemiş / Belirtilmemiş / Türkiye Geneli
- **Etkinlik Tarihleri (Resmî Kart):** 13.09.2025 – 27.09.2025
- **Resmî Hedef Kitle (Kart):** Ortaokul düzeyi özel eğitim sınıfına devam eden hafif düzey zihinsel yetersizlik tanılı öğrenciler, Ortaokul düzeyi özel eğitim sınıfında hafif düzey zihinsel yetersizlik tanılı öğrencilerin babaları
- **Resmî Anahtar Kelimeler (Kart):** Özel Gereksinimli Çocuklar, Özel Gereksinimli Öğreniciler, Baba Katılımı, Ebeveyn Kabul-Reddi,
- **Ekip (9 kişi):** Yürütücü: ECE KARA, Araştırmacı/Uzman: GÖKHAN AÇIKGÖZ, Araştırmacı/Uzman: DİLAY AKGÜN GİRAY, Eğitmen: YILDIZ MUTLU YILDIZ, Eğitmen: FATİH HERDEM, Araştırmacı/Uzman: FUNDA ERYILMAZ BALLI (+3 kişi daha)
- **Resmî Çağrı Alanı (oto):** Sosyal ve Beşeri Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Ebeveyn / Vasi / Bakım Veren *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: ÖG Birey + Ebeveyn/Vasi Birlikte)*
- **Yapılış Şekilleri (oto):** STEM/STEAM, Deney & Mühendislik Tasarımı
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Bu projenin temel amacı; özel gereksinimli çocuklar ve babalarının ortak deneyimleri yaşayarak babaların, çocuğun gelişim sürecinde baba katılımını ve özel gereksinimli çocuğu kabul etme düzeyini arttırmaktır. Aynı zamanda, özel gereksinimli çocukların, kapsayıcı toplum uygulamaları çerçevesinde düzenlenen atölyeler yoluyla deneyim kazanmalarıdır. Bu bağlamda proje kapsamında öncelikle babalara farkındalık kazandırmak amacıyla psiko eğitim verilecek daha sonra bahsedilen alanlarda atölyelere baba ve çocuklar birlikte katılacaklardır. Projenin hedef kitlesi katılım sağlamaya gönüllü, ortaokul düzeyi, özel eğitim sınıfına devam eden, hafif düzey zihinsel yetersizlik tanısı bulunan öğrenciler ve bu öğrencilerin babalarıdır. Proje kapsamında hazırlanan atölye programının baba katılımına ve babanın çocuğu kabul düzeyine etkililiğini görmek amacıyla araştırmacılar tarafından hazırlanan yarı yapılandırılmış görüşme formu, ön görüşme ve atölyeler sonrası son görüşme şeklinde babalara uygulanacak ve bu bağlamda nitel araştırma yöntemi kullanılacaktır. Proje amaçları doğrultusunda babaların çocuklarıyla birlikte ne tür etkinliklere ne kadar sıklıkta katılım sağladıklarını ve babaların çocuklarını kabulüne ilişkin sorular sorularak babaların kendi bildiriminden değerlendirmek amacıyla ön görüşme olarak uygulanacaktır. Ön görüşme uygulamasından sonra psiko eğitim ve atölye çalışmaları yapılacak ve yarı yapılandırılmış görüşme formu son görüşme olarak tekrar uygulanacak, eğitim ve atölyelerin baba katılımı ve kabul red düzeyine etkisi babaların bildirimleri göz önünde bulundurularak incelenecektir. Son olarak bu atölye çalışmaları esnasında araştırmacılar tarafından hazırlanan baba-çocuk etkileşimini gözlemlemeye yönelik Davranış Gözlem Formu alan uzmanları tarafından doldurulacaktır. Proje sonunda beklenen sonuç özel gereksinimli çocukların ilgili alanlarda deneyim kazanmaları, baba kabul red algılarının olumlu düzeyde değişmesi ve özel gereksinimli çocukların babalarının baba katılım ve baba kabul düzeyinin artmasıdır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B275): https://4000.tubitak.gov.tr/4008/125b275

#### T4008-242 | `125B325` — Hayallerden Gerçeğe: Bilsem?De Yaratici Keşifler

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** SÜLEYMAN AKTI — ATAŞEHİR İSTANBUL FUAT SEZGİN BİLİM VE SANAT MERKEZİ
- **Kurum Türü (oto):** BİLSEM
- **İl / Bölge (oto):** İstanbul / Marmara
- **Etkinlik Tarihleri (Resmî Kart):** 12.01.2026 – 16.01.2026
- **Resmî Hedef Kitle (Kart):** İstanbul Anadolu yakasında öğrenim gören zihin yetersizliği tanılı ilkokul öğrencileri
- **Resmî Anahtar Kelimeler (Kart):** Özel Eğitim, Zihinsel Yetersizliği Olan Çocuklar, İlkokul Öğrencileri,
- **Ekip (31 kişi):** Yürütücü: SÜLEYMAN AKTI, Eğitmen: AFRA SELCEN TAŞDELEN, Eğitmen: AYKUT SOY, Eğitmen: BERNA BENGÜL BURSALIOĞLU, Eğitmen: ÇİĞDEM ÖNDER, Eğitmen: ESRA YILMAZ (+25 kişi daha)
- **Resmî Çağrı Alanı (oto):** Sosyal ve Beşeri Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Sanat, Drama, Tiyatro & Kültürel Miras | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Yaratıcı Drama, Tiyatro, Sanat & Masal
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Hafif düzeyde zihinsel engelli öğrenciler, daha bağımsız bir şekilde günlük yaşamlarını sürdürebilme kapasitesine sahip olan ve özel eğitim yoluyla akademik ve sosyal becerilerini geliştirebilen öğrenciler olarak tanımlanır. Türkiye'de zihinsel engellilik istatistik verileri, genellikle toplumun % 1-2 civarında kabul edilmektedir. Projenin temel amacı hafif düzeyde zihinsel yetersizliği bulunan kaynaştırma bütünleştirme yoluyla eğitim gören öğrencilerin, Bilim ve Sanat Merkezi?nde etkinlik temelli bir projede yer almalarını sağlamak; öğrencilerin yaratıcılık, problem çözme ve sosyal becerilerini yalnız üstün yetenekli öğrencilerin destek eğitimi alabildiği BİLSEM `de gerçekleştirerek hayallerini gerçeğe taşımaktır. Özel eğitim çanının üst grubunda yer alan öğrencilere eğitim veren BİLSEM ?lerin veliler ve öğrenciler tarafından dışarıya kapalı kurumlar olarak algılanması mümkündür. İlkokul çağında öğrenim gören zihin engelli çocuklar kendi okulunda tanılama için yönlendirilmiş üstün potansiyelli akranlarını görüp yönlendirilmemiş olmaktan dolayı yetersizlik hissine kapılmış olabilir. Hiçbir zaman yönlendirilmeyeceğine dair derin bir üzüntüye kapılabilir. Projenin hedef kitlesini 2025- 2026 Eğitim- Öğretim yılında İstanbul ili Anadolu yakasında öğrenim gören hafif düzey zihinsel engelli on sekiz ilkokul 3 ve 4. sınıf öğrencisi oluşturmaktadır. Uygulama İstanbul Bilim ve Sanat Merkezi?nde (BİLSEM) düzenlenecek ve öğrenciler sınıf içinde tasarlanmış 25 etkinlikte aktif olarak yer alacaktır. Etkinlikler, öğrencilerin bireysel farklılıkları ve öğrenme stilleri göz önünde bulundurularak tasarlanmıştır. Her gün yaratıcı düşünceyi teşvik eden sanat, bilim ve günlük yaşam problemlerine yönelik çeşitli uygulamalar gerçekleştirilecektir. Drama çalışmaları, basit mühendislik projeleri, resim yapma, hikâye yazma ve grup etkinlikleri gibi etkinliklerle öğrencilerin hayal gücü desteklenirken aynı zamanda bilişsel ve sosyal gelişimlerine katkı sağlanacaktır. Proje süresince öğrenciler, uzman eğitmenler eşliğinde güvenli bir öğrenme ortamında yaratıcı keşiflerde bulunacaktır. Proje, öğrencilerin özgüvenlerini artırmayı, birlikte çalışma becerilerini geliştirmeyi ve günlük yaşamda karşılaşılan sorunlara yenilikçi çözümler sunma yeteneklerini kazandırmayı hedeflemektedir. Sonuç olarak, bu proje, hafif düzey zihinsel yetersizliği bulunan ilkokul öğrencilerinin potansiyellerini ortaya çıkarmak ve onların hayallerini gerçeğe dönüştürmek için etkili bir adım olacaktır (Karakaya ve Sarı, 2020). Karma araştırma yönteminin kullanılacağı bu proje, eylem araştırması şeklinde tasarlanmıştır. Araştırmada veri toplama aracı olarak; odak grup görüşme formu, öğrenci günlüğü, `bilim? ve `sanat? kavramlarıyla ilgili metafor formu ve öğretmen gözlem formu kullanılacaktır. Bu kısımda elde edilecek veriler, nitel araştırma yöntemine uygun olarak içerik analiziyle çözümlenecektir. ?İlkokulda Bilim Kimliği Ölçeği? ile nicel sonuçlara göre bakılacak, örneklemin homojen dağılması durumunda parametrik, dağılmaması durumunda ise nonparametrik ölçümlerle veriler ortaya konulacaktır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B325): https://4000.tubitak.gov.tr/4008/125b325

#### T4008-243 | `125B362` — Toprağa Dokunan Eller: Özel Öğrenciler Için Tarım Ve Doğa Projesi

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** İLHAN ALTUNER — BATMAN KOZLUK İLÇE MİLLİ EĞİTİM MÜDÜRLÜĞÜ
- **Kurum Türü (oto):** MEB (İl/İlçe MEM)
- **İl / Bölge (oto):** Batman / Güneydoğu Anadolu
- **Etkinlik Tarihleri (Resmî Kart):** 05.05.2025 – 13.05.2025
- **Resmî Hedef Kitle (Kart):** Hafif Düzey Zihinsel Yetersizliği olan lise kademesindeki öğrenciler.
- **Resmî Anahtar Kelimeler (Kart):** Örtü Altı Yetiştiriciliği, Özel Eğitim, Öğrenciler, Tarım,
- **Ekip (8 kişi):** Yürütücü: İLHAN ALTUNER, Eğitmen: LÜTFİ NOHUTÇU, Eğitmen: MEHMET YALÇIN, Araştırmacı/Uzman: ENDER YÜKSEL, Eğitmen: FATİH ALTUNER, Eğitmen: MERVE BARAN (+2 kişi daha)
- **Resmî Çağrı Alanı (oto):** Tıbbi Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Sağlık, Rehabilitasyon, Beslenme & Spor
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal | Klinik / Terapötik Müdahale & Spor/Hareket
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Bu projenin temel amacı, özel eğitim öğrencilerinin tarımsal becerilerini geliştirmek, doğal çevre ile etkileşimlerini artırmak ve bağımsız yaşam pratiği kazandırmaktır. Projemiz ile özel eğitime ihtiyaç duyan öğrencilerimizin hem zihin hem de bedensel gelişimlerine katkıda bulunmak hedeflenmektedir. Tarım arazilerinde vakit geçirmek, insanlara huzur verir ve stres seviyelerini azaltır. Bitki yetiştirme süreci, bireylere başarı hissi verir. Ürünlerin büyümesi ve hasat yapılması, duygusal tatmin yaratır. Tarımsal faaliyetler fiziksel aktivite içerdiğinden egzersiz yapmayı gerektirir egzersiz yapmak, endorfin salgılar ve böylece genel ruh halini olumlu yönde etkiler. Tarımda genellikle aileler ve topluluklar iş birliği yapar. Bu sosyal etkileşim, destek ağlarını güçlendirir ve yalnızlık hissini azaltır. Tarım, bireyleri anı yaşama konusunda teşvik eder. Toprakla uğraşmak ve bitkileri gözlemlemek, zihin açıklığı ve farkındalık kazandırabilir. Proje, özel eğitim okullarında eğitim gören çocuklar ve gençler için hazırlanmıştır. Özellikle özel gereksinimleri olan bireylerin tarımsal faaliyetler aracılığıyla kişisel ve sosyal gelişimlerini desteklemek amacı taşımaktadır. Bunun yanında, öğretmenler, aileler ve yerel tarım uzmanları da projeye dahil edilerek, çok disiplinli bir çalışma ortamı oluşturulması hedeflenmektedir. Öğrencilere yönelik örtü altı tarım teknikleri, bitki yetiştiriciliği, sulama, gübreleme ve zararlılarla mücadele gibi konularda teorik ve pratik eğitimler düzenlenecektir. Atölye çalışmaları esnasında, öğrencilerin katılımını teşvik etmek amacıyla farklı öğrenme stillerine uygun öğretim yöntemleri kullanılacaktır (örneğin deney yoluyla öğrenme, uygulamalı eğitim).. Yetiştirilen ürünlerin bakımının yanı sıra, hasat dönemlerinde öğrencilere sorumluluk verilerek liderlik ve takım çalışması becerileri geliştirilmesi sağlanacaktır. Yerel ziraat mühendisleri ve tarım uzmanları proje sürecine dahil edilerek danışmanlık hizmeti verilecektir. Bu uzmanlar, öğrencilere uygulamalı eğitimlerde rehberlik yapacaklardır. Ailelerin projeye dâhil edilmesi sağlanacak; bilgi paylaşımı ve destek için bilgilendirme toplantıları düzenlenecektir. Öğrencilerin ürettiği malzemeler, yerel pazarlar veya okulun etkinliklerinde satılarak, ticaret ve işletme becerileri kazandırılacaktır. Bu uygulama, öğrencilerin emeklerinin değerini anlamalarına, ekonomik farkındalık kazanmalarına ve topluma katkı sağlama bilinci geliştirmelerine yardımcı olacaktır. Doğa ile olan etkileşimin artması ve çevresel bilincin gelişmesi. İletişim, işbirliği ve problem çözme becerilerinin edinilmesi. Aile ve toplum ile etkileşimin güçlenmesi, sosyal entegrasyonun sağlanması. Eğitim sürecinin sonuçlarının paylaşımı ile geniş bir kitleye olumlu etki sağlayacaktır. Bu proje, özel eğitim öğrencilerinin bağımsızlıklarını artırmayı, sosyal hayatın içinde daha aktif rol almalarını teşvik etmeyi ve tarımsal faaliyetler aracılığıyla bireysel yeteneklerini geliştirmeyi amaçlamaktadır. Tarımsal ürün yetiştiriciliği hem eğlenceli hem de öğretici bir faaliyet olarak, öğrencilerin doğaya olan ilgilerini artırırken, tarımı eğlenceli bir ortamda öğrenmelerini sağlayacaktır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B362): https://4000.tubitak.gov.tr/4008/125b362

#### T4008-244 | `125B389` — Engelsiz Beceriler, Zengin Miraslar

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** JORA GİZEM KAYAALP — ORDU ÜNYE İLÇE MİLLİ EĞİTİM MÜDÜRLÜĞÜ
- **Kurum Türü (oto):** MEB (İl/İlçe MEM)
- **İl / Bölge (oto):** Ordu / Karadeniz
- **Etkinlik Tarihleri (Resmî Kart):** 22.06.2025 – 27.06.2025
- **Resmî Hedef Kitle (Kart):** Özel Eğitim Meslek Okullarında öğrenim gören çocuğu veya vasisi oldukları ebeveynler, Özel Eğitim Meslek Okullarında öğrenim görmekte olan 9-10-11-12. sınıf öğrencileri
- **Resmî Anahtar Kelimeler (Kart):** Aile Eğitimi ve Rehberliği, Geleneksel El Sanatları, Özel Eğitim, Mesleki Yönlendirme,
- **Ekip (19 kişi):** Yürütücü: JORA GİZEM KAYAALP, Araştırmacı/Uzman: YAŞAR BARUT, Araştırmacı/Uzman: HAKAN METİN, Araştırmacı/Uzman: TANER YEŞİLBAŞ, Eğitmen: FATİH YILDIRIM, Eğitmen: MİRAÇ SEHER EKİNCİ (+13 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Sanat, Drama, Tiyatro & Kültürel Miras | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Öğretmen, Aile/Vasi & Akran Ekosistemi | Sağlık, Rehabilitasyon, Beslenme & Spor
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Görme Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Ebeveyn / Vasi / Bakım Veren *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: ÖG Birey + Ebeveyn/Vasi Birlikte)*
- **Yapılış Şekilleri (oto):** Yaratıcı Drama, Tiyatro, Sanat & Masal
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Projemiz özel gereksinimli bireylerde; geleneksel türk el sanatları aracılığıyla bağımsız yaşam becerilerini geliştirmek, mesleki gelişimlerine katkıda bulunmak, dijitalleşmeden uzak hobi alanları oluşturmak, bu bireylere eğitim ve bağımsız yaşam konularında destek sağlayarak toplumla bütünleşmelerini kolaylaştırma amaçlarını temel alarak hazırlanmıştır. Projemiz Ünye Milli Eğitim Müdürlüğü?müzce, Ünye Kaymakamlığı, Ünye Belediyesi, Ondokuz Mayıs Üniversitesi, Anadolu Üniversitesi, Ünye İlçe Sağlık Müdürlüğü, Ünye İlçe Emniyet Müdürlüğü, Ünye Ticaret Borsası, Ünye Ticaret Odası işbirliği ile 12-16 Mayıs 2025 tarihlerinde konaklamalı olarak gerçekleştirmek üzere hazırlanmıştır. Projede Giresun, Samsun, Ordu ve Tokat illeri Özel Eğitim Meslek Okulları?nda 9-10-11 ve 12. Sınıf olarak öğrenim görmekte olan 10 öğrenci cinsiyet olarak homojenize bir şekilde seçilerek; halı-kim dokuma, dekoratif sepet örücülüğü, çömlekçilik, çinicilik, keçe, çelik kalem bakır işlemeciliği, Trabzon kazaziye, ebru sanatı gibi konularda geleneksel türk el sanatları eğitimi alacaklardır. Projenin etkililiğinin arttırılması amacıyla; her öğrencinin ailesinden bir vasi de projeye dahil edilmiştir. Bu süreç zarfında bazı etkinlikler sadece öğrencilerle, bazı etkinlikler sadece vasilerle, bazı etkinlikler ise her iki grubun da katılımıyla gerçekleştirilecektir. Sadece vasilerle yapılacak olan etkinlikler seminer şeklinde olup, çocuklarının mesleki ve hobi gelişimine nasıl katkıda bulunabilecekleri ve bu süre zarfında süreçle başa çıkma becerilerini nasıl arttırabileceklerine dair bilgilendirmeler içerecektir. Proje açılış toplantısı yapıldıktan sonra öğrencilerin projeyle ilgili düşünceleri sorularak beklentileri ve görüşleri video ile kayıt altına alınacaktır. Aynı şekilde projenin son günü kapanış toplantısının ardından yine bir video çekimi yapılarak öğrendikleri bilgiler, deneyimleriyle ilgili hisleri sorulacak olup daha sonra bu videolar karşılaştırılarak katılımcıların beklentilerinin karşılanıp karşılanmadığı değerlendirilmiş olacaktır. Ayrıca proje kapanış gününde proje süresince öğrenci ve vasilerin üretmiş olduğu sanatsal ürünlerin sahipleri tarafından anlatılarak tanıtılacağı bir sergi düzenlenecektir. Yapılacak etkinlikler alanında uzman akademisyenler, özel eğitim öğretmenleri ve halk eğitim merkezlerde uzun yıllardır görev alan usta öğreticilerle beraber planlanmıştır. Proje sonunda yapılan çalışmaların, proje yürütücüsü ve uzmanları tarafından makaleye çevirerek yaygınlaştırılması hedeflenmektedir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B389): https://4000.tubitak.gov.tr/4008/125b389
  - [Proje Web Sitesi] Proje Web / Kaynak Bağlantısı: https://www.canva.com/design/DAGaNFuXruk/PS7BIGVoOJi2C75ifjsP5Q/edit
  - [Proje Web Sitesi] Proje Web / Kaynak Bağlantısı: https://www.instagram.com/engelsizbeceriler4008?igsh=dmdxYXRrYWhud3No
  - [Haber / Duyuru] Proje Web / Kaynak Bağlantısı: https://www.unyekent.com/haber/orduda_tubitak_4008in_destek_verdigi_tek_proje_unye_milli_egitimden-58841.html?m=1&fbclid=PAb21jcAObmEtleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAacW-ngClHrquP78z4GPwTKuIiHCCiPSNn9_R45fw_ckmd5vof16o4lLEa1XjA_aem_eHOiEHBARxWETiYOP2Awtg
  - [Proje Web Sitesi] Proje Web / Kaynak Bağlantısı: https://orduarge.meb.gov.tr/edergi/bulten/OcakHaziran2025/mobile/index.html?fbclid=PAb21jcAObmLFleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAaerx2ISYVPHdp7_2ld_IrG7LDv_VVJ9bToYZ5MYXHauo94-Fxm4LqnRVC23Rw_aem_SwdXMxwOD6WOVVWkJAMbow&brid=NLgoqiWL5J5eLWUwsxoAmg

#### T4008-245 | `125B399` — Zihin Yetersizliği Tanılı Bireylerde Doğa Ve Sanat Aracılığıyla Çevresel Farkındalık Ve Sosyal Uyumun Buluşması

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** MEVLÜT YILMAZ — ESKİŞEHİR AİLE VE SOSYAL POLİTİKALAR İL MÜDÜRLÜĞÜ- REHABİLİTASYON MERKEZLERİ
- **Kurum Türü (oto):** Özel Eğitim / Resmî Okul
- **İl / Bölge (oto):** Eskişehir / İç Anadolu
- **Etkinlik Tarihleri (Resmî Kart):** 15.09.2025 – 19.09.2025
- **Resmî Hedef Kitle (Kart):** Eskişehir ili Odunpazarı ilçesi 18 yaş ve üzeri hafif zihinsel yetersizlik tanılı bireyler
- **Resmî Anahtar Kelimeler (Kart):** Zihinsel Yetersizlik, Çevresel Farkındalık, Sanat Eğitimi, Özel Eğitim, Sosyal Uyum, Doğa Eğitimi,
- **Ekip (30 kişi):** Yürütücü: MEVLÜT YILMAZ, Araştırmacı/Uzman: AHSEN ELA KIZILKAYA, Araştırmacı/Uzman: ÇİĞDEM ALTUN, Araştırmacı/Uzman: ERSİN KARADEMİR, Araştırmacı/Uzman: SUZAN DUYGU ERİŞTİ, Eğitmen: SERAP ERDOĞAN (+24 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Sanat, Drama, Tiyatro & Kültürel Miras | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Ebeveyn / Vasi / Bakım Veren *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: ÖG Birey + Ebeveyn/Vasi Birlikte)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal | Yaratıcı Drama, Tiyatro, Sanat & Masal
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Amaç Proje, zihin yetersizliği tanılı bireylerin doğa bilimleri alanındaki temel bilgi ve becerilerini geliştirirken, bilimsel meraklarını teşvik etmeyi ve çevresel farkındalıklarını artırmayı amaçlamaktadır. Projede, etkileşimli etkinliklerle doğa bilimlerinin temel kavramları öğretilecek, katılımcıların bilimsel süreçlere olan ilgisi artırılacaktır. Proje, bireylerin doğal yaşamı anlamalarına yardımcı olarak çevreye karşı bilinçli olmalarını sağlayacak; çevre kirliliği, iklim değişikliği ve biyoçeşitlilik gibi konularda farkındalık kazandıracaktır. Sanat etkinlikleri ile doğa sevgisi pekiştirilip, doğal materyaller kullanılarak yaratıcı etkinlikler gerçekleştirilecektir. Bu süreç, katılımcıların bilişsel, sosyal ve duyuşsal gelişimlerini destekleyerek, toplumla uyumlu bir şekilde etkileşim kurmalarına olanak tanıyacaktır. Kapsamı ve Hedef Kitlesi Projenin hedef kitlesi, Eskişehir Bakım Rehabilitasyon ve Aile Danışma Merkezi Müdürlüğünden, Odunpazarı Belediyesi Engelsiz Yaşam ve Otizm Merkezinden ve Somet Zihinsel Gelişim Derneği?nden hizmet alan 18 yaş ve üzeri hafif düzey zihinsel yetersizliği tanılı bireylerden oluşmaktadır. Proje kapsamında, 18 yaş üstü hafif düzey zihinsel yetersizliği olan 12 asıl ve 12 yedek olmak üzere toplamda 24 birey seçilecektir. Bu proje, doğanın yatıştırıcı ve iyileştirici etkisiyle sanatın terapötik gücünü birleştirerek, bireylerin rehabilitasyon süreçlerini desteklemeyi ve sosyal uyumlarını güçlendirmeyi amaçlamaktadır. Eskişehir, Afyon ve Bilecik illerinde görev yapan geniş uzman ve eğitmen kadrosunun katkısıyla, projenin etkisi ve kapsamı daha geniş bir alana yayılacak şekilde geliştirilmiştir. Bu sayede, bireylerin doğa ve sanat aracılığıyla hem sosyal hem de bilişsel gelişimlerini desteklemek ve toplumsal uyumlarını artırmak hedeflenmektedir. Yöntem ve Sonuç Proje, doğa ve sanat temalı etkileşimli ve uygulamalı etkinliklerle çevresel farkındalık ve sosyal uyumu artırmayı hedeflemektedir. Katılımcılar, doğa gözlemleri, ekosistem keşifleri, astronomi ve afet bilinci gibi etkinliklerle bilimsel düşünme becerilerini geliştireceklerdir. Sanatsal uygulamalar, çevre temalarını yaratıcı biçimde ele alarak doğaya yönelik duyarlılığı güçlendirecektir. Proje, Eskişehir?de tanıtılacak ve etkinlikler aracılığıyla toplumda sanat, doğa ve özel eğitime yönelik farkındalık ve bilinç düzeyi artırılacaktır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B399): https://4000.tubitak.gov.tr/4008/125b399

#### T4008-246 | `125B403` — Fiziksel Yetersizliği Olan Bireyler İçin Bilim, Sanat Ve Spor Okulu

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** DERYA YARIMKAYA — BAYBURT Ü. TEKNİK BİLİMLER MESLEK Y.O.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Bayburt / Karadeniz
- **Etkinlik Tarihleri (Resmî Kart):** 09.11.2025 – 12.11.2025
- **Resmî Hedef Kitle (Kart):** Fiziksel yetersizliği olan bireyler
- **Resmî Anahtar Kelimeler (Kart):** Spor Eğitimi, Sanat Eğitimi, Özel Gereksinimli Öğreniciler, Bilim Eğitimi,
- **Ekip (24 kişi):** Yürütücü: DERYA YARIMKAYA, Araştırmacı/Uzman: AHMET İLHAN ŞEN, Araştırmacı/Uzman: HATİCE BAKKALOĞLU, Araştırmacı/Uzman: MEHMET KOKOÇ, Araştırmacı/Uzman: YASİN ÜNSAL, Araştırmacı/Uzman: EKREM LEVENT İLHAN (+18 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Sanat, Drama, Tiyatro & Kültürel Miras | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Sağlık, Rehabilitasyon, Beslenme & Spor
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Fiziksel Yetersizlik *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** STEM/STEAM, Deney & Mühendislik Tasarımı | Yaratıcı Drama, Tiyatro, Sanat & Masal | Klinik / Terapötik Müdahale & Spor/Hareket
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Bu projenin amacı; bilim, sanat ve spor alanlarındaki etkileşimli ve eğlenceli etkinliklerle fiziksel yetersizliği olan bireylerin bilimsel okuryazarlıklarına, bilim ve sanat farkındalıklarına, spora katılım motivasyonlarına ve sosyal becerilerine destek olunmasıdır. Projenin hedef kitlesi; Bayburt il merkezinde ikamet eden, 12-18 yaş aralığındaki fiziksel yetersizliği olan 10 bireyden oluşmaktadır. Proje kapsamında, fiziksel yetersizliği olan bireylerin aktif bir şekilde katılımını içeren; yaratıcı drama, robotik kodlama, MentalUP, fen deneyleri, seminer, oturarak voleybol, perküsyon, artırılmış gerçeklik, boccia, oturarak dart, kariyer danışmanlığı, şablon baskı ve sanal gerçeklik gibi etkinlikler yürütülecektir. Projede yer alan etkinlikler büyük çoğunluğu daha önce farklı TÜBİTAK ve TEKNOFEST projelerinde görev almış 22 akademisyen ve 1 uzman öğretmen tarafından gerçekleştirilecektir. Proje verilerinin elde edilmesinde; Bilimsel Okuryazarlık Ölçeği, Bilim ve Sanata İlişkin Farkındalık Ölçeği, Spora Katılım Motivasyonu Ölçeği, Görüşme Formu ve Yansıtıcı Günlük kullanılacaktır. Proje sonucunda, fiziksel yetersizliği olan bireylerin bilimsel etkinliklere ilişkin bilgi, deneyim ve araştırma motivasyonu edinmelerine katkı sunulmasının yanında bilimin eğlenceli yönünü keşfetme, yeni bir spor ve sanat alanıyla ilgilenme, farklı öğrenme ortamlarını tanıma ve işbirliği içinde çalışma becerilerine destek olunacağı düşünülmektedir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B403): https://4000.tubitak.gov.tr/4008/125b403

#### T4008-247 | `125B421` — Toprağin Şefkati, Özel Çocuklarin Emeği

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** MEHMET SAĞLAM — T.C. TARIM VE ORMAN BAKANLIĞI BURSA GIDA VE YEM KONTROL MERKEZ ARAŞTIRMA ENSTİTÜSÜ BİTKİSEL ÜRÜNLER GRUBU
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Bursa / Marmara
- **Etkinlik Tarihleri (Resmî Kart):** 08.05.2025 – 15.01.2026
- **Resmî Hedef Kitle (Kart):** Hafif zihinsel yetersizliği olan bireyler, Otizm ve down sendromlu, Özel öğrenme güçlüğü olan bireyler
- **Resmî Anahtar Kelimeler (Kart):** Tarımsal Faaliyet, Beslenme Eğitimi, Özel Gereksinimli Çocuklar, Aktif Öğrenme, Doğa,
- **Ekip (14 kişi):** Yürütücü: MEHMET SAĞLAM, Eğitmen: SERHAT KOÇER, Eğitmen: AZAT AKBAL, Araştırmacı/Uzman: İBRAHİM ÜNAL, Araştırmacı/Uzman: NAGİHAN UĞUR, Araştırmacı/Uzman: AHMET KILINÇ (+8 kişi daha)
- **Resmî Çağrı Alanı (oto):** Tıbbi Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Sağlık, Rehabilitasyon, Beslenme & Spor
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği | Otizm Spektrum Bozukluğu (OSB) | Özel Öğrenme Güçlüğü (ÖÖG) | DEHB | Dil ve Konuşma Bozukluğu *(Grup yapısı: Çoklu Engel Grubu (Paralel/Karma))*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Kentsel yaşamda çocuklar, bilgisayar ve sanal âlemde zamanlarının önemli bir bölümünü geçirmekte, bundan dolayı gerçek hayattan kopuk yaşamaktadır. Projede hedef kitle olarak Bursa ili Osmangazi ilçesi İnönü Ortaokulu?nda okuyan 11-14 yaş aralığında, 8 öğrenci Otizm ve Down sendromu, DEHB ve dil-konuşma güçlüğü tanılı, 8 öğrenci ise özel öğrenme güçlüğü ve hafif zihinsel yetersizliği bulunan toplam 16 öğrenci seçilmiştir. Gayemiz proje ile bu özel çocuklarımızı yaparak, eğlenerek öğrenme modeliyle doğa, bilim ve teknolojiyle buluşturmaktır. Projede bazı sebzelerin yetiştirilmesi teorik ve uygulamalı olarak uzmanlar eşliğinde gerçekleştirilecektir. Doğa hayatı gözlemi kapsamında çocukların kendi okul bahçesinde sebze fideleri toprakla buluşturulacak, fidelerin büyüme dönemlerinde gerekli bakımları yapılacaktır. Çocuklar tarafından kendi yetiştirdikleri sebzelerin hasadı gerçekleştirilerek ve bunların günlük hayatlarında da uygulayabilecekleri işleme yöntemleriyle hazırlanarak tüketimine kadar yolculuğu görülecektir. Çiftçi şartlarında yetiştirilen sebzeler bilimsel gezi ve saha çalışması etkinliği ile sebzelerin ürün hasadı yapılacak, en çok ürün toplama oyunuyla etkinlik zenginleştirilerek yerinde yapma ve gözlemleme ile ilgilerinin artması sağlanacaktır. Daha sonra toplanan bu ürünlerle turşu ve domates suyu yapımı gerçekleştirilecektir. Çocuklar tarafından yapılan bu ürünler sergi ve kermes düzenlenerek yaşadıkları deneyim kitlerle paylaşılacaktır. Hedef kitle olarak seçilen çocukların yanında ailelerine de sağlıklı beslenme eğitimi, daha önce özel eğitimli çocuklarla çalışmış bir diyetisyen tarafından düzenlenerek, sofradan gelen sağlığın önemine vurgu yapılacaktır. Yaşamın her alanında var olan ancak gözle göremediğimiz, turşu yapımında görev alan bakteriler mikroskobik ortamda öğrencilere gösterilecektir. Böylece çocukların bilime bakış açılarının geliştirilmesi hedeflenmektedir. Proje 12 dönem 12 gün etkinlik kapsamaktadır. Bu etkinlikler sebzelerin topraktan sofraya gelene kadar üretimi ve gıdayı tüketime hazırlama ile teorik, bunu tamamlayıcı uygulamalı saha çalışmalarıyla öğretmeyi kapsamaktadır. Laboratuvar uygulamaları, bilimsel bilgi sağlamanın yanında, öğrenenlerin bilimsel düşünme, gözlem yapma, yaratıcı düşünme, olayları yorumlama, problem çözme gibi becerilerinin gelişmesine katkı sağlayacaktır. Ayrıca özel eğitimli öğrencilere duyusal analiz öğretilerek gıdanın tat, koku, renk ve görünüş gibi özelliklerinden yola çıkarak karar verme becerisi kazandırılmaya çalışılacaktır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B421): https://4000.tubitak.gov.tr/4008/125b421

#### T4008-248 | `125B428` — Doğada Bilimin Kanatları, Sanatın Renkleri

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** ALEV ÖZBEY — FATİH İSLAM SEÇEN BİLİM VE SANAT MERKEZİ
- **Kurum Türü (oto):** BİLSEM
- **İl / Bölge (oto):** İstanbul / Marmara
- **Etkinlik Tarihleri (Resmî Kart):** 08.09.2025 – 12.09.2025
- **Resmî Hedef Kitle (Kart):** Öğrenme güçlüğü olan bireyler
- **Resmî Anahtar Kelimeler (Kart):** Sanat, Özel Öğrenme Güçlüğü, Doğa Eğitimi, Bilim, İlkokul Öğrencileri,
- **Ekip (21 kişi):** Yürütücü: ALEV ÖZBEY, Eğitmen: MELEK İLHAN, Araştırmacı/Uzman: SEZER KÖSE BİBER, Eğitmen: ÖMER ANIL DÜŞMEZ, Eğitmen: BURCU TÜRKKAN, Eğitmen: EBRU DEMİR (+15 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Sanat, Drama, Tiyatro & Kültürel Miras | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Özel Öğrenme Güçlüğü (ÖÖG) *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal | Yaratıcı Drama, Tiyatro, Sanat & Masal
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > TÜBİTAK 4008 Özel Gereksinimli Bireylere Yönelik Kapsayıcı Toplum Uygulamaları Destekleme Programı kapsamında gerçekleştirilecek "Doğada Bilimin Kanatları, Sanatın Renkleri" projesi, 2025-2026 eğitim-öğretim yılında 4. sınıfta olan ve özel öğrenme güçlüğü bulunan 20 ilkokul öğrencisini hedeflemektedir. Proje, doğada yapılacak bilim ve sanat etkinlikleriyle katılımcıların sosyal-duygusal becerilerini geliştirmeyi, çevrelerini keşfetmelerini, bilimsel olguları fark etmelerini ve öğrenme motivasyonlarını artırmayı amaçlamaktadır. Projeye katılacak öğrenciler, İstanbul ilindeki 36 ilçedeki Rehberlik ve Araştırma Merkezleri (RAM) aracılığıyla belirlenecektir. Etkinlikler 08-12 Eylül 2025 tarihleri arasında Fatih İslam Seçen BİLSEM, İstanbul Üniversitesi, Yedikule Bahçesi, Yedikule Hisarı, Nezahat Gökyiğit Botanik Bahçesi, Müze Gazhane (İklim ve Bilim Müzeleri) gibi alanlarda gerçekleştirilecektir. Proje, özel öğrenme güçlüğü yaşayan bireylerin eğitim ve sosyal hayatlarındaki engelleri aşmalarına yardımcı olmayı ve onların bağımsız yaşam sürmelerine olanak tanıyacak ortamlar yaratmayı hedeflemektedir. Etkinlikler deney, animasyon, gözlem, oyunlar, yaratıcı drama, sanat, spor, grup etkinlikleri, alan gezileri, STEAM ve benzeri yöntemlerle uygulanacaktır. Ölçme değerlendirme için sosyal duygusal beceriler algısı ölçeği ve çevre çizme testi gibi araçlar kullanılacak, katılımcılara ve velilere proje değerlendirme formu verilecektir. Projenin yaygınlaştırılması için bir internet sitesi oluşturulacak, okullarda posterler asılacak ve sosyal medya hesapları açılacaktır. Ayrıca, projeyle ilgili araştırmalar ulusal ve uluslararası dergilerde yayımlanacak, kongre ve konferanslarda sunulacaktır. Proje sonunda, öğrencilerin doğayı bilinçli bir şekilde algılaması, sorgulama ve araştırma becerilerinin gelişmesi, motor becerilerinin, sosyal etkileşimlerinin, problem çözme ve yaratıcı düşünme becerilerinin güçlenmesi beklenmektedir. Ayrıca, bağımsız ve aktif bir yaşamı destekleyen sosyal ortamlarda daha etkin rol almaları hedeflenmektedir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B428): https://4000.tubitak.gov.tr/4008/125b428

#### T4008-249 | `125B434` — Özel Bireylerle Güçlü Yarınlara

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** YUSUF YILDIRIM — SİİRT Ü. EĞİTİM F.SOSYAL BİLİMLER VE TÜRKÇE EĞİTİMİ BÖLÜMÜ
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Siirt / Güneydoğu Anadolu
- **Etkinlik Tarihleri (Resmî Kart):** 01.09.2025 – 05.09.2025
- **Resmî Hedef Kitle (Kart):** Duygu davranış tanısı konmuş ortaokul öğrencileri, Ortaokulda devam eden hafif düzey zihinsel engelliler ve tipik gelişim gösteren arkadaşları, Öğrenme güçlüğü yaşayan tanılı ortaokul öğrencileri ve tipik gelişim gösteren akranları
- **Resmî Anahtar Kelimeler (Kart):** Okul Dışı Eğitim, Kaynaştırma Eğitimi, Ortaokul Öğrencileri, Bilimin Doğası, Özel Gereksinimli Öğreniciler, Bilim ve Doğa Kampları, Doğa Eğitimi, Çevre Eğitimi,
- **Ekip (20 kişi):** Yürütücü: YUSUF YILDIRIM, Araştırmacı/Uzman: HÜSEYİN ÇALIŞKAN, Araştırmacı/Uzman: ÇAĞLA KARADEMİR, Araştırmacı/Uzman: DAMLA ALTIN, Eğitmen: EBRU GÜÇ, Eğitmen: LEVENT ŞANLI (+14 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Sanat, Drama, Tiyatro & Kültürel Miras | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Öğretmen, Aile/Vasi & Akran Ekosistemi | Sağlık, Rehabilitasyon, Beslenme & Spor
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği | Özel Öğrenme Güçlüğü (ÖÖG) *(Grup yapısı: Çoklu Engel Grubu (Paralel/Karma))*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Tipik Gelişen Akranlar / Kardeşler *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | STEM/STEAM, Deney & Mühendislik Tasarımı | Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal | Yaratıcı Drama, Tiyatro, Sanat & Masal | Akran Aracılı / Tersine Kaynaştırma / Mentörlük | Klinik / Terapötik Müdahale & Spor/Hareket
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Amaç: Bu projede katılımcıların okul dışı ortamlardan yaparak-yaşayarak ve eğlenerek yürütülen etkinliklerle (1) bilim, bilimsel araştırma ve doğal çevrenin önemini kavramaları, (2) bilgiyi somutlaştırılarak görselleştirilerek, etkileşimli uygulamalarla özel yaşantılarına dayanarak yapılandırmaları, (3) doğa deneyimine dayalı uygulamalarla temel yaşam becerilerini ve temel insani değerleri oluşturmaları/geliştirmeleri/pekiştirmeleri, (4) sanat, spor, müzik, bilim, tasarım alanlarında farkındalık kazanarak birtakım temel yeterlilikleri geliştirmeleri, (5) sosyalleşerek farklılıklara saygılı olma bilinci ve iletişim yeterlilikleri kazanmaları ve (6) doğal mirasa duyarlılık kazanarak çevre sorunlarının çözümünde inisiyatif almaları amaçlanmaktadır. Kapsam ve hedef kitle: Proje; bilim, teknoloji, tasarım, müzik, sanat, spor etkinliklerine bir arada yer verildiği etkinlikler temelinde yürütülecektir. Projenin çalışma takvimi genel olarak 6 ay olarak eğitim süreci ise 5 gün olacak şekilde planlanmıştır. Projenin hedef kitlesini, Sakarya?daki farklı ortaokullarda öğrenim gören 15 özel gereksinimli ve 20 tipik gelişim gösteren akranı olmak üzere toplamda 35 ortaokul öğrencisinden oluşmaktadır. Yöntem ve sonuç: Nitel yöntemlerden durum çalışması deseninde yürütülmesi planlanmaktadır. Durum çalışması kapsamında veri toplamı aracı olarak ?açık uçlu soru formu?, ?odak grup görüşmesi?, ?yarı yapılandırılmış görüşme formu?, kullanılması planlanırken ?etkinlik defteri?, ?günlükler? ve ?etkinlik kağıtları? ise veri kaynağı olarak kullanılacaktır. Proje sonucunda, okul dışı ortamlarda yürütülen etkinlikler aracılığıyla özel gereksinimli öğrencilerin tipik gelişim gösteren akranlarıyla proje amaçları doğrultusunda bilimin ve doğal çevrenin insan hayatı için önemini fark etmeleri, bilim temelli araştırmalara ilgi duymaları, bilim, sanat, müzik, izcilik ve spor odaklı çalışmalarla temel yaşam becerilerini ve temel insani değerleri oluşturmaları/geliştirmeleri/pekiştirmeleri, doğal mirasa duyarlılık kazanmaları, çevre sorunlarına ilişkin inisiyatif geliştirmeleri ve sosyalleşmeleri amaçlanmaktadır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B434): https://4000.tubitak.gov.tr/4008/125b434

#### T4008-250 | `125B441` — Doğayı Öğreniyorum

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** SEÇİL AKILLI ŞİMŞEK — ÇANKIRI KARATEKİN Ü.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Çankırı / İç Anadolu
- **Etkinlik Tarihleri (Resmî Kart):** 22.09.2025 – 26.09.2025
- **Resmî Hedef Kitle (Kart):** Hafif düzey zihin yetersizliği tanılı öğrenciler, Hafif Zihin yetersizliği tanısı almış çocuğa sahip ebeveynler
- **Resmî Anahtar Kelimeler (Kart):** Zihin Engelli Öğrenci, Zihinsel Yetersizliği Olan Çocuklar, Doğa Eğitimi,
- **Ekip (18 kişi):** Yürütücü: SEÇİL AKILLI ŞİMŞEK, Eğitmen: PINAR ARSLAN, Eğitmen: AYSEL ÇAĞLAN KARASU BENLİ, Eğitmen: DENİZ ÇAKAR, Eğitmen: ELVAN EMİR GÜLDEN, Eğitmen: İBRAHİM FİLAZİ (+12 kişi daha)
- **Resmî Çağrı Alanı (oto):** Doğa Bilimleri
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Ebeveyn / Vasi / Bakım Veren | Öğretmenler *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: ÖG Birey + Ebeveyn/Vasi Birlikte)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Hafif zihinsel yetersizliği olan öğrencilerin doğada yaşanan rutin olayları, günlük hayatlarında anlamalarına yardımcı olup, sosyalleşmelerine ve psikolojik olarak kendilerini iyi hissetmeleri sayesinde topluma kazandırmak önem arzetmektedir. Projenin amacı, hafif düzey zihinsel yetersizliği olan öğrencilere, öğretmenlerinin gözetiminde, doğanın anlatılması, doğada ilgili duydukları, öğrendikleri bilgilerin uygulamayla somutlaştırılması ve uygulama süreçlerine aktif katılımlarıyla, özgüvenle toplumla kaynaşmalarının sağlanmasıdır. Hazırlanan etkinliklerle doğadaki olayları canlandırarak, doğayı anlama çalışmaları yapılacaktır.Öğrencilerin yaparak/yaşayarak öğrenme süreçleri desteklenecektir. Projede iki farklı hedef kitle aynıanda yeralacaktır.Çankırı?da Şehit Ömer Faruk Biçer Özel Eğitim Meslek okulunda öğrenim gören hafif zihinsel yetersizliği olan orta-lise düzeyinden seçilecek 10öğrenci projenin birinci hedef kitlesidir. Etkinliklerle öğrenciler sosyalleşecek, arkadaşlarıyla yardımlaşarak işbirliği içinde çalışacaktır.Projede etkinlikler öğrencilerin gereksinimleri gözönüne alınarak, ilgi, merak uyandıracak şekilde alanlarında uzman kişiler tarafından disiplinlerarası etkileşimler içerecek şekilde hazırlanmıştır.Etkinlikler, sohbet, gözlem, deneylerle; öğrencilerin doğada gördükleri olayların, öğrendiklerinin hayatlarındaki yerini bulmasını ve yaşantılarında kullanabilmelerine imkân tanıyacaktır.Amaç bilgiyi vererek eğlendirmek hemde sosyalleşmelerine katkı sağlamaktır. Etkinliklerde, iki özel eğitim öğretmeni rehber olarak etkinliklere katılacaktır.Hafif düzeyde zihinsel yetersizliği olan öğrencilerin etkinliklerde aktif rol almaları sağlanarak, doğadaki bilimsel gerçeklere ilgi ve meraklarının artması, merak ve sorgulama isteklerini oluşacaktır.Bu şekilde öğrencilerin bilişsel, sosyal, görsel ve motor becerileri geliştirecektir.Çocukların ilk öğretmenleri olan ailelerine (ikinci hedef kitle)de yaşamlarına destek için proje uzmanı tarafından eğitim verilecektir. Böylece aileler de sürece dahil edilmiş olacaktır. Öğrenciler sosyal program çerçevesinde Tuz Mağarası?na götürülecek ve yaşadıkları coğrafyada önemli bir gelir kaynağı olan tuzun öneminden bahsedilecektir. Projenin etkinlikleri öğrencilerin fiziksel performansını da olumlu yönde etkileyecektir.Proje sonunda çocukların resim etkinliğinde yaptıkları resimlerden oluşan sergi açılacaktır.Bu sergiye, ailelerin, davetlilerin katılımlarının onları olumlu yönde etkileyeceği ve topluma uyumlarına katkı sağlayacağı düşünülmektedir.Proje kapsamında etkinliklere uygun TÜBİTAK kitapları ücretsiz öğrencilere dağıtılacaktır.Tüm sürecin etkililiğini ve işlevselliğini ortaya koymak için öğrenciler, öğretmenler ve ailelerine uygulanacak anlaşılması kolay bir şekilde hazırlanan sosyal geçerlik formu ile değerlendirilme yapılacaktır. Bu projenin özel gereksinimi olan çocukların toplumla bütünleşmelerine katkı sağlayacağı düşünülmektedir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B441): https://4000.tubitak.gov.tr/4008/125b441

#### T4008-251 | `125B531` — Firçalar Ve Melodiler: Otizm Spektrumunda Sanat Terapisi

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** ÖZGÜL MUTLUER — ATATÜRK BİLİM VE SANAT MERKEZİ
- **Kurum Türü (oto):** BİLSEM
- **İl / Bölge (oto):** Yalova / Marmara
- **Etkinlik Tarihleri (Resmî Kart):** 06.10.2025 – 10.10.2025
- **Resmî Hedef Kitle (Kart):** 10-14 yaş aralığındaki ortaokul düzeyinde otizm spektrum bozukluğu (OSB) tanısı almış öğrenciler
- **Resmî Anahtar Kelimeler (Kart):** Müzik Eğitimi, Sanat Eğitimi, Görsel Sanatlar, Otizm Spektrum Bozuklukları,
- **Ekip (16 kişi):** Yürütücü: ÖZGÜL MUTLUER, Eğitmen: DİLEK BÜYÜKERDEM, Eğitmen: ŞEYDA GÜL CERECİ ZAMAN, Eğitmen: İLKNUR TAŞKIN, Eğitmen: HİLAL GİRGİN, Eğitmen: AZİZE GÜZEL (+10 kişi daha)
- **Resmî Çağrı Alanı (oto):** Sosyal ve Beşeri Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Sanat, Drama, Tiyatro & Kültürel Miras | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Otizm Spektrum Bozukluğu (OSB) *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** STEM/STEAM, Deney & Mühendislik Tasarımı | Yaratıcı Drama, Tiyatro, Sanat & Masal | Klinik / Terapötik Müdahale & Spor/Hareket
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Projenin amacı, otizm spektrum bozukluğu (OSB) tanısı almış öğrencilere yönelik sanat terapisi yaklaşımını yaygınlaştırmak; bu yaklaşımı temel alan özgün yöntem, teknik, materyal ve içerikler geliştirmek; bu yaklaşımları uyarlayarak OSB tanılı öğrencilerin sosyal, duygusal ve bilişsel gelişimlerini desteklemektir. Proje kapsamında, 2025 Ekim ayında alan uzmanları ve deneyimli eğitmenlerin katılımıyla otizm spektrum bozukluğu tanısı almış öğrencilerin sanat terapisi yoluyla sosyal iletişim, duygusal ifade ve yaratıcılık becerilerinin desteklenmesini hedefleyen beş günlük bir eğitim programının gerçekleştirilmesi planlanmaktadır. Eğitim programı kapsamında, çeşitli atölyeler ve etkinlik alanlarında - canlı ağaç müzesi, müzik ve görsel sanat atölyeleri, bilim ve sanat merkezi, doğa ve orman- Yalova ilinde öğrenim gören 10-14 yaş aralığındaki OSB tanılı öğrencilerin sanatla bütünleşeceği faaliyetler gerçekleştirilecektir. Hedef kitlenin yaş grubu itibariyle öğrenmeye açık ve yeni beceriler kazanma açısından kritik bir dönemde bulundukları ve projenin sağlayacağı sanat terapisi gibi yaratıcı yaklaşımlara duyarlı olacağı düşünülmektedir. Sosyal iletişim ve duygusal ifade becerilerinde sınırlılıklar yaşayan; yapılandırılmış ve bireyselleştirilmiş etkinliklerden daha fazla fayda sağlayan; yaratıcı ve duygusal destek gereksinimleri olan öğrencilerin, sosyal bağ kurma ve grup etkinliklerine katılım yoluyla iletişim becerilerini geliştirme potansiyeline sahip olabilecekleri öngörülmektedir. Sanat terapisi etkinliklerinin bu öğrenciler üzerinde stres yönetimi, estetik farkındalık ve yaratıcılık gibi çok yönlü faydalar sağlaması beklenmektedir. Proje sonucunda; OSB tanılı öğrencilerin sanat terapisi etkinlikleri aracılığıyla duygularını ve düşüncelerini yaratıcı yollarla ifade edebilmelerine; öğrencilerin duygusal olarak rahatlamasına ve günlük hayatlarındaki stres faktörlerini yönetmelerine; yaratıcılıklarını geliştirmelerine ve estetik duygularını keşfetmelerine; grup etkinlikleri ve paylaşım yoluyla sosyal bağlarını güçlendirmelerine ve iletişim becerilerini geliştirmelerine katkıda bulunulması beklenmektedir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B531): https://4000.tubitak.gov.tr/4008/125b531

#### T4008-252 | `125B553` — Engel Tanımayan Bir Dünyaya: Bilim, Sanat Ve Teknolojiyle "Özel" Bir Yolculuk

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** HAFİZE GAMZE KIRMIZIGÜL — ALİ KUŞÇU BİLİM VE SANAT MERKEZİ
- **Kurum Türü (oto):** BİLSEM
- **İl / Bölge (oto):** Elazığ / Doğu Anadolu
- **Etkinlik Tarihleri (Resmî Kart):** 21.09.2025 – 26.09.2025
- **Resmî Hedef Kitle (Kart):** Hafif düzey zihinsel yetersizliği olan, Elazığ'da öğrenim gören 10-13 yaş arası ortaokul öğrencileri
- **Resmî Anahtar Kelimeler (Kart):** Bilim Anlayışlarının Geliştirilmesi, Teknolojik Uygulamalar, Sanat, Özel Gereksinimli Öğreniciler, Özel Eğitim,
- **Ekip (24 kişi):** Yürütücü: HAFİZE GAMZE KIRMIZIGÜL, Eğitmen: RECEP AKGÜL, Eğitmen: ERSİN OMAÇ, Eğitmen: MELTEM TÜRKER, Eğitmen: SEDA ÖZER, Eğitmen: SALİHA AYDEMİR (+18 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Sanat, Drama, Tiyatro & Kültürel Miras | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | Yaratıcı Drama, Tiyatro, Sanat & Masal
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Hafif düzeyde zihinsel yetersizlikten etkilenmiş bireylerin hem akademik hem de sosyal-duygusal anlamda önemli gereksinimlerinin olduğu belirlenmiştir. Bu bireyler genellikle günlük yaşam aktivitelerini yerine getirmede, öğrenme ve problem çözme gibi daha karmaşık becerilerde desteğe ihtiyaç duymaktadırlar. Bu noktada eğitim süreçlerinde bilim, sanat ve teknoloji alanlarında bireylerin çok yönlü gelişimine olanak sağlayan, ilgi ve merak duygularını güçlendiren etkinliklerle buluşmaları önemlidir. Ayrıca, eğitim öğretim ortamlarında sanatsal ve bilimsel etkinliklere yer verilmesi hafif düzey zihinsel yetersizlikten etkilenmiş öğrencilerin kendini ifade etme, duygusal durumlarını düzenleme, iletişim ve bilişsel esneklik alanlarında kapasitelerini destekleyici niteliktedir. Bu bağlamda proje hafif düzeyde zihinsel yetersizliği olan öğrencilerin sosyal-duygusal gelişimlerini ve bilişsel becerilerini desteklemeyi, toplumsal entegrasyonlarını arttırmayı ve günlük yaşamlarında karşılaştıkları sorunlara yönelik problem çözme kapasitelerini geliştirmeyi amaçlamaktadır. Proje kapsamında açık ve kapalı uçlu deney, bilgi işlemsel düşünme, bilimsel gezi ve saha çalışması, sanat, spor, STEAM, oyunlaştırma, eğitsel oyun, teknoloji ve problem çözme odaklı 15 farklı etkinlikten yararlanılarak, hedef kitledeki bireylerin sosyal becerilerinin güçlenmesi, bilime ve sanata olan merak ve duyarlılıklarının artması, farklı gelişim alanlarında öğrenme isteklerinin desteklenmesi ve bağımsız yaşam becerilerinin gelişmesi beklenmektedir. Hedef kitle hafif düzey zihinsel yetersizliği olan ve Elazığ ilinde öğrenim gören 10-13 yaş aralığındaki 12 ortaokul öğrencisini kapsamaktadır. Katılımcılar, Elazığ ilindeki çeşitli ortaokullarda kaynaştırma eğitimi alan, benzer bir projeye daha önce katılmamış ve problem davranışlara sahip olmayan öğrenciler arasından rastgele (random) örnekleme yöntemiyle seçilecektir. 22-26 Eylül 2025 tarihlerinde 5 gün süreyle gerçekleşecek projede veriler; gözlem formları, rubrikler, görüşme formları, sosyal geçerlik formları ve araştırmacı günlükleri aracılığıyla toplanacaktır. Proje sonuçlarının ve çıktılarının hem bireysel düzeyde katılımcılar üzerinde, hem de toplumsal düzeyde bilim kültürüne ve kapsayıcı toplum uygulamalarına olan katkısının güçlenmesi beklenmektedir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B553): https://4000.tubitak.gov.tr/4008/125b553

#### T4008-254 | `125B577` — Topraktan Sofraya Meslek Mutfaği Atölyesi

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** PINAR UZUNER — EFELER BELEDİYESİ
- **Kurum Türü (oto):** Belediye
- **İl / Bölge (oto):** Belirtilmemiş / Belirtilmemiş / Türkiye Geneli
- **Etkinlik Tarihleri (Resmî Kart):** 11.05.2025 – 11.10.2025
- **Resmî Hedef Kitle (Kart):** HAFİF VEYA ORTA DÜZEY OTİZM SPREKTRUM BOZUKLUĞU
- **Resmî Anahtar Kelimeler (Kart):** Gastronomi ve Mutfak Sanatları, Sosyalleşme, Sosyal Etki, Tarım Ürünleri, Meslek Seçimi, Otizm Spektrum Bozuklukları, Yaşam Becerileri, Sosyal Farkındalık,
- **Ekip (4 kişi):** Yürütücü: PINAR UZUNER, Eğitmen: VOLKAN MEHMET ÇINAR, Eğitmen: OKAN UMUT ŞİMŞEK, Araştırmacı/Uzman: CEYHUN SERVİ
- **Resmî Çağrı Alanı (oto):** Tarımsal Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Sanat, Drama, Tiyatro & Kültürel Miras | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Otizm Spektrum Bozukluğu (OSB) *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | STEM/STEAM, Deney & Mühendislik Tasarımı | Yaratıcı Drama, Tiyatro, Sanat & Masal | Gerçek Yaşam Simülasyonu, Uygulama Evi & İşbaşı Staj
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Otizm spektrum bozukluğu, doğuştan gelen ya da yaşamın ilk zamanlarında ortaya çıkan fakat bireylerin gelişimini etkileyen bir tür nörogelişimsel farklılıktır. Otizmli bireyleri hayata hazırlamak, günlük yaşam pratikleri kazanmalarına öncelik tanımak toplumsal ve bireysel yaşamlarında bilimsel, psikolojik, sosyolojik, kültürel, fiziksel olarak bir bütünlük içerisinde kapsayıcı ve destekleyici alanlar oluşturmak günümüz dünyası için öncelikli bir gerekliliği belirtmektedir. Bu çalışma otizmli bireylerin toplumsal adaptasyon ve sosyal etkileşim süreçlerini kolaylaştırmayı, el beceri ve meslek edinimine, özgüven kazanımına yardımcı olmayı hedeflemektedir. Hedefler doğrultusunda ise ?meslek mutfağı? oluşturulması yoluyla, otizmli bireylerin oluşturulan atölyelerde mutfak becerilerini kazanmalarına ve meslek edinmelerine destek sağlanması düşünülmektedir. Bu noktada özellikle otizmli bireylerin Ege bölgesine özgü ürün olarak şevketi bostan bitkisinin dikimi, toplanması, mutfakta işlenmesi, ürünün sunuma hazır hale gelmesi süreçlerinde aktif rol almaları özgün bir yönü vurgulamış olmaktadır. Meslek edinme mutfağı, gıda üretimine yönelik kazanımların otizmli bireylere tek tek basamaklar ile öğretimi yoluyla hem eğitimi hem de günlük hayatta bağımsız yaşam becerilerinde bir pratiklik sürdürebilmelerini destekleyecektir. Bu anlamda otizmli bireylerin ailelerine olan bağımlılıklarının kırılmasına, meslek bilgileri ile kişisel özgüvenlerinin kazandırılmasına katkı sunulmuş olacaktır. Proje, Efeler Belediyesi tarafından yapılacak olup, 15- 30 yaş aralığında, fiziksel olarak bir engeli bulunmayan, hafif veya orta otizm spektrum bozukluğu bulunan 12 otizmli birey ile gerçekleştirilecektir. Proje süresince otizmli bireyler 2 gruba ayrılarak şevketi bostan bitkisinin dikimi, toplanması, işlenmesine yönelik tüm adımlar doğal öğretme yaklaşımı ile desteklenecektir. Bu doğrultuda bilimsel ve uygulamalı olarak yer, zaman, mekân, mevsimsel durum ve üretim bilgilerinin mutfak becerileri ile pekiştirilmesi sağlanmış olacaktır. Otizmli bireylerin ürünü yerinde, zamanında tanıyarak ve sosyal iletişime geçerek mesleki bir yeterliliğe ulaşmaları, üzerlerindeki negatif ve baskılanmış duygulardan toprakla uğraşı terapisi yoluyla arınmaları projede önemli kazanımlar sağlayacak boyutlar olacaktır. Topraktan mutfağa ilerleyen sürecin, OSB?li bireyler için bireysel özgüvenin oluşması, toplumsal bütünleşme, sosyal etkileşim, üretim, emek değeri, bağımsız yaşam konularında katkı sunması hedeflenmektedir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B577): https://4000.tubitak.gov.tr/4008/125b577
  - [Haber / Duyuru] Proje Web / Kaynak Bağlantısı: https://yenisokegazetesi.com/haber/24957818/efelere-tubitaktan-alkis
  - [Proje Web Sitesi] Proje Web / Kaynak Bağlantısı: https://www.yenikiroba.com/efelerde-ozel-bireyler-mutfakta-uretime-katildi
  - [Proje Web Sitesi] Proje Web / Kaynak Bağlantısı: https://www.facebook.com/EfelerBelediyesi/posts/et%C3%BCt-ve-proje-m%C3%BCd%C3%BCrl%C3%BC%C4%9F%C3%BCm%C3%BCz%C3%BCn-geli%C5%9Ftirdi%C4%9Fi-t%C3%BCbitak-destekli-projemiz-onayland%C4%B1%C3%B6ze/1127508136071250/
  - [Proje Web Sitesi] https://www.instagram.com/p/DQeFztnjKMv/: https://www.instagram.com/p/DQeFztnjKMv/
  - [Haber / Duyuru] Proje Web / Kaynak Bağlantısı: https://www.aydinkritik.com/haber/efelerin-ozel-bireyleri-meslek-mutfaginda-uretime-basladi-10050
  - [Proje Web Sitesi] Proje Web / Kaynak Bağlantısı: https://www.facebook.com/EfelerBelediyesi/posts/%C3%B6zel-bireylerimizin-sosyal-hayata-ve-%C3%BCretime-kat%C4%B1l%C4%B1m%C4%B1n%C4%B1-destekliyoruz-t%C3%BCbitak-40/1270166015138794/
  - [Proje Web Sitesi] https://www.instagram.com/p/DQezN0LjG00/: https://www.instagram.com/p/DQezN0LjG00/
  - [Proje Web Sitesi] Proje Web / Kaynak Bağlantısı: https://www.tele1.com.tr/efelerin-ozel-bireyleri-meslek-mutfaginda-uretime-basladi
  - [Proje Web Sitesi] Proje Web / Kaynak Bağlantısı: https://www.aydindenge.com.tr/efeler/12/11/2025/baskan-yetiskin-ozel-bireylerle-uretmenin-degerini-paylasti
  - [Haber / Duyuru] Proje Web / Kaynak Bağlantısı: https://www.egegundem.com.tr/haber/26800963/efeler-belediyesinden-otizmli-genclere-ilham-veren-proje
  - [Proje Web Sitesi] https://www.instagram.com/p/DJjiXqpig5A/: https://www.instagram.com/p/DJjiXqpig5A/
  - [Haber / Duyuru] Proje Web / Kaynak Bağlantısı: https://www.efeler.bel.tr/guncel/haberler/efeler-in-ozel-bireyleri-meslek-mutfagi-nda-uretime-basladi
  - [Proje Web Sitesi] Proje Web / Kaynak Bağlantısı: https://www.efeler.bel.tr/topraktan-sofraya-meslek-mutfagi-atolyesi-basvurulari-basladi
  - [Haber / Duyuru] Proje Web / Kaynak Bağlantısı: https://www.efeler.bel.tr/guncel/haberler/efeler-belediyesi-nin-projesine-tubitak-tan-destek
  - [Proje Web Sitesi] https://x.com/EfelerBelediye/status/1984205223469240414: https://x.com/EfelerBelediye/status/1984205223469240414
  - [Proje Web Sitesi] https://www.instagram.com/reels/DPVlE_gjMZF/: https://www.instagram.com/reels/DPVlE_gjMZF/
  - [Proje Web Sitesi] Proje Web / Kaynak Bağlantısı: https://www.facebook.com/Kanaltv9/posts/efelerin-%C3%B6zel-bireyleri-meslek-mutfa%C4%9Finda-%C3%BCretime-ba%C5%9Fladiefeler-belediyesinin-%C3%B6z/1223416886475900/
  - [Proje Web Sitesi] https://www.instagram.com/p/DJkFTiusc7n/: https://www.instagram.com/p/DJkFTiusc7n/
  - [Proje Web Sitesi] Proje Web / Kaynak Bağlantısı: https://www.facebook.com/Kanaltv9/posts/ba%C5%9Fkan-yeti%C5%9Fkin-%C3%B6zel-bireylerle-tohumlari-toprakla-bulu%C5%9Fturduefeler-belediye-ba%C5%9F/1187424563408466/
  - [Proje Web Sitesi] https://www.instagram.com/p/DOv99kCAlGn/: https://www.instagram.com/p/DOv99kCAlGn/
  - [Proje Web Sitesi] https://www.instagram.com/p/DQeG7yeiL2p/: https://www.instagram.com/p/DQeG7yeiL2p/
  - [Proje Web Sitesi] Proje Web / Kaynak Bağlantısı: https://www.egesaati.com.tr/baskan-uretmenin-degerini-paylasti
  - [Proje Web Sitesi] https://www.instagram.com/p/DQeQmoADN_q/: https://www.instagram.com/p/DQeQmoADN_q/
  - [Proje Web Sitesi] Proje Web / Kaynak Bağlantısı: https://cumha.com.tr/efeler-belediye-baskani-anil-yetiskin-ozel-bireyler-uretimin-ilk-adiminda-bizimle-birlikte
  - [Proje Web Sitesi] Proje Web / Kaynak Bağlantısı: https://www.facebook.com/EfelerBelediyesi/videos/otizm-ya%C5%9Fam-merkezimizde-e%C4%9Fitim-g%C3%B6ren-%C3%B6zel-bireylerimizle-birlikte-umut-dolu-bir/559366650565863/

#### T4008-255 | `125B578` — Otizm Spektrum Bozukluğu Olan Çocukların Sosyal Becerilerinin Geliştirilmesinde Etkili Uygulamalar-2

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** DAVUT ATIŞ — TEPEBAŞI NAFİYE-HÜSEYİN KÜÇÜKOĞLU HALK EĞİTİMİ MERKEZİ
- **Kurum Türü (oto):** Kamu Kurumu / HEM / Vakıf
- **İl / Bölge (oto):** Belirtilmemiş / Belirtilmemiş / Türkiye Geneli
- **Etkinlik Tarihleri (Resmî Kart):** 10.11.2025 – 14.11.2025
- **Resmî Hedef Kitle (Kart):** Çocuğu OSB tanısı almış olan ebeveynler, Eskişehir İl Milli Eğitim Müdürlüğü'ne bağlı anaokullarında ve ilkokullarda çalışan okul öncesi ve sınıf öğretmenleri
- **Resmî Anahtar Kelimeler (Kart):** Ebeveyn, Sosyal Beceri Öğretimi, Öğretmen Eğitimi, Otizm Spektrum Bozuklukları,
- **Ekip (15 kişi):** Yürütücü: DAVUT ATIŞ, Eğitmen: MİNE SÖNMEZ KARTAL, Araştırmacı/Uzman: FATMA AVCI, Araştırmacı/Uzman: BELGİN SEVGİ İÇYÜZ, Eğitmen: NESİBE KANDEMİR ÖZDİNÇ, Eğitmen: ESRA ÇATTIK (+9 kişi daha)
- **Resmî Çağrı Alanı (oto):** Sosyal ve Beşeri Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Sanat, Drama, Tiyatro & Kültürel Miras | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Otizm Spektrum Bozukluğu (OSB) *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Ebeveyn / Vasi / Bakım Veren | Öğretmenler *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: ÖG Birey + Ebeveyn/Vasi Birlikte)*
- **Yapılış Şekilleri (oto):** Eğitsel Oyun, Oyunlaştırma & İstasyon
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Otizm Spektrum Bozukluğu Olan Çocukların Sosyal Becerilerinin Geliştirilmesinde Etkili Uygulamalar-2 projesi ile Otizm Spektrum Bozukluğu (OSB) olan çocukların sosyal becerilerinin desteklenmesi ve güçlendirilmesi için öğretmen ve ebeveynlere yönelik planlanan eğitim etkinlikleri ile onların proaktif yaklaşımlar benimsemeleri ve bu becerilere ilişkin yeterliklerinin geliştirilmesi hedeflenmektedir. Bu temel hedef doğrultusunda anaokulu ve ilkokul kademesinde OSB?li öğrencilerle çalışan okul öncesi ve sınıf öğretmenlerine; Sosyal Öykü Aracılığıyla Sosyal Beceri Öğretimi, Oyun Yoluyla Sosyal Becerilerin Desteklenmesi, Yaratıcı Drama, Sosyal Beceri Gelişimine Yönelik Müzik Temelli Uygulamalar, OSB?li Çocukların Sosyal Becerilerinin Desteklenmesine Yönelik Dijital Uygulamalar, Çocuk Yogası, Videoyla Model Olma Aracılığıyla Sosyal Beceri Öğretimi, Fırsat Öğretimi Aracılığıyla Sosyal Beceri Öğretimi konularında; çocuğu OSB tanısı alarak kaynaştırma öğrencisi olarak anaokulu ve ilkokulda öğrenim gören ebeveynlere yönelik ise; Yaratıcı Drama, Sosyal Öykü Aracılığıyla Sosyal Beceri Öğretimi, Videoyla Model Olma Aracılığıyla Sosyal Beceri Öğretimi, Oyun Yoluyla Sosyal Becerilerin Desteklenmesi ve Sosyal Beceri Gelişimine Yönelik Müzik Temelli Uygulamalar konularında 10-14 Kasım 2025 tarihleri arasında uzman eğitmenler ile yürütülecek toplamda beş günlük bir öğretmen ve ebeveyn eğitimi planlanmıştır. Projede teorik temellerin de anlatıldığı eğitimlerde; tartışma, yaratıcı drama, videoyla model olma, doğal öğretim yöntemi, sosyal öykü, dijital oyun, eğitsel oyun ve panel gibi çok sayıda etkileşimli yöntem kullanılarak katılımcıların deneyimleyerek öğrenmeleri sağlanacaktır. Proje ile, anaokulu ve ilkokullarda eğitim gören OSB?li çocukların bağımsız ve aktif yaşamı destekleyen fiziksel ve sosyal ortamlara katılımlarının kolaylaştırılması sağlanacaktır. Planlanan öğretmen ve ebeveyn eğitimlerinden sonra katılımcılarla iletişim ağı koparılmayarak, eğitimlerden öğrendikleri etkili uygulamaların öğrencilerinin/çocuklarının sosyal becerilerine etkilerine ilişkin, yarı-yapılandırılmış görüşme formları ile geri bildirim alınacaktır. Elde edilen verilerin raporlanmasıyla projenin etkileri izlenerek döngüsel ve gelişimsel bir süreç benimsenmiş olacaktır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B578): https://4000.tubitak.gov.tr/4008/125b578

#### T4008-256 | `125B579` — Sessiz Mucitler - Yapay Zeka

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** YASİN VURGUN — ADNAN AKGÜL ÖZEL EĞİTİM MESLEK LİSESİ
- **Kurum Türü (oto):** Özel Eğitim / Resmî Okul
- **İl / Bölge (oto):** Konya / İç Anadolu
- **Etkinlik Tarihleri (Resmî Kart):** 10.11.2025 – 14.11.2025
- **Resmî Hedef Kitle (Kart):** İşitme Engelli Öğrenciler
- **Resmî Anahtar Kelimeler (Kart):** Bilim ve Toplum Projeleri, Bilgisayar Bilimi ve Eğitimi, Yapay Zeka, İşitme Engellilerin Eğitimi,
- **Ekip (12 kişi):** Yürütücü: YASİN VURGUN, Araştırmacı/Uzman: MUSTAFA TARI, Araştırmacı/Uzman: YAHYA ÇIKILI, Araştırmacı/Uzman: TEVFİK AKCAN, Eğitmen: HÜSNE YAKUT KARASAN, Eğitmen: ABDURRAHİM SARGIN (+6 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Yapay Zekâ Merkezli | Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Sanat, Drama, Tiyatro & Kültürel Miras | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme
- **YZ Merkezli (oto):** EVET — YZ Destekli Sanat, Masal ve Yaratıcı Üretim
- **Tanı Grupları (oto):** İşitme Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Yapay Zekâ Uygulamaları / Üretken YZ | Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal | Yaratıcı Drama, Tiyatro, Sanat & Masal
- **Seri (oto):** Yok
- **Benzerlik (oto):** Yüksek (Doğrudan Referans & Farklılaşma) (YZ merkezli tasarım, Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Sessiz Mucitler - Yapay Zeka projesinin temel amacı, işitme engelli öğrencilerin bilimsel düşünme, merak ve yaratıcılık becerilerini geliştirmek, 21. yüzyıl becerilerine yönelik hazırlık yapmalarını sağlamak ve bilim kültürünü yaygınlaştırmaktır. Proje, özel gereksinimli bireylerin bilim, teknoloji, yapay zekâ, çevre bilinci ve sanat alanlarında aktif bir şekilde yer almasını teşvik ederek, onların bilişsel, sosyal, motor ve görsel becerilerini geliştirmeyi hedeflemektedir. Proje, Türkiye genelindeki 32 işitme engelli ortaokulunda öğrenim gören 7. ve 8. sınıf öğrencilerini hedeflemektedir. 15 öğrencinin katılımıyla Konya ili Selçuklu ilçesinde konaklamalı olarak gerçekleşecek olan etkinlikler, işitme engelli bireylerin ihtiyaçlarına uygun şekilde tasarlanmış robotik-kodlama, yapay zeka uygulamaları, 3D tasarım, doğada sanat ve çevre bilinci gibi başlıklar altında yürütülecektir. Proje, teorik ve uygulamalı eğitimlerden oluşan atölyelerle gerçekleştirilecektir. Eğitim içerikleri, katılımcıların bireysel ihtiyaçlarına uygun olarak tasarlanmış ve uzman eğitmenler tarafından verilecektir. Proje boyunca işaret dili tercümanları görev alacaktır. Robotik-kodlama ve yapay zekâ çalışmalarıyla öğrenciler, bilimsel düşünme ve problem çözme becerilerini geliştirecek; doğada sanat ve çevre bilinci etkinlikleriyle yaratıcılık ve çevresel farkındalık kazanacaktır. Proje boyunca ön test ve son testlerle öğrencilerin gelişimi ölçülecek ve sonuçlar analiz edilecektir. Projenin sonucunda işitme engelli bireylerin bilimsel uygulamalara olan ilgilerinin artması, 21. yüzyıl becerileri konusunda donanım kazanmaları ve topluma üretken bireyler olarak katılmaları beklenmektedir. Ayrıca, proje çıktılarının diğer eğitim kurumlarıyla paylaşılması ve benzer çalışmaların yaygınlaşmasına öncülük edilmesi hedeflenmektedir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B579): https://4000.tubitak.gov.tr/4008/125b579
  - [Haber / Duyuru] Basın / Proje Bağlantısı: https://yieo.meb.k12.tr/icerikler/tubitak-4008-sessiz-mucitler-yapay-zeka-projesi_16828051.html
  - [Haber / Duyuru] Basın / Proje Bağlantısı: https://surkent.meb.k12.tr/icerikler/tubitak-sessiz-mucitler-yapay-zeka-projesi_16836763.html
  - [Haber / Duyuru] Basın / Proje Bağlantısı: https://www.ureticihaber.com/haber/selcukluda-bilimin-sessiz-kahramanlari-sahneye-cikiyor-19127.html
  - [Haber / Duyuru] Basın / Proje Bağlantısı: https://erbakan.edu.tr/tr/birim/bilgisayar-muhendisligi-bolumu/haber/isitme-engellilere-ozel-yapay-zeka-bilim-kampi
  - [Haber / Duyuru] Basın / Proje Bağlantısı: https://yieo.meb.k12.tr/icerikler/sessiz-mucitler-yapay-zeka-isimli-4008-tubitak-projesi-tamamlandi_16837737.html

#### T4008-257 | `125B595` — Kapsayıcı Bilim, Sanat Ve Teknoloji Buluşmaları

- **Çağrı Dönemi:** 3. Çağrı (2024/1) (2024)
- **Yürütücü ve Kurum:** MEHMET ÇAĞLAR COŞAR — KARABAĞLAR BİLİM VE SANAT MERKEZİ
- **Kurum Türü (oto):** BİLSEM
- **İl / Bölge (oto):** İzmir / Ege
- **Etkinlik Tarihleri (Resmî Kart):** 05.10.2025 – 11.10.2025
- **Resmî Hedef Kitle (Kart):** Hafif düzey zihinsel yetersizliği olan beşinci ve altıncı sınıf kaynaştırma öğrencileri
- **Resmî Anahtar Kelimeler (Kart):** Sanat Eğitimi, Teknoloji Eğitimi, Özel Eğitim, Doğa Eğitimi, Fen Bilgisi Eğitimi,
- **Ekip (25 kişi):** Yürütücü: MEHMET ÇAĞLAR COŞAR, Araştırmacı/Uzman: FERİHA HANDE İDİL, Araştırmacı/Uzman: FÜSUN ÜNAL, Eğitmen: OLCAY KİREMİTCİ, Eğitmen: BERKCAN BOZ, Eğitmen: BERNA ATALAN (+19 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Sanat, Drama, Tiyatro & Kültürel Miras | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Öğretmenler *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | Yaratıcı Drama, Tiyatro, Sanat & Masal
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Bu projede, hafif düzey zihinsel yetersizliği bulunan özel gereksinimli kaynaştırma öğrencilerin eğitim süreçlerini zenginleştirerek, akademik alanların yanında, sosyal-duygusal, sanatsal, teknoloji kullanımı, uyum ve iş birliği becerilerinde kapsamlı bir gelişim elde etmelerine destek olmak amaçlanmaktadır. Proje, bilim, sanat, teknoloji, doğa bilimleri ve bağımsız yaşam becerileri olmak üzere beş genel başlık altında ele alınan ve alan uzmanları ile öğretmenlerin iş birliğiyle geliştirilen etkinlikleri içermektedir. Disiplinler arası bir yaklaşım benimsenen etkinliklerle hedef kitlenin geniş bir gelişim alanına odaklanmak hedeflenmektedir. Projenin hedef kitlesini İzmir ili metropol ilçelerinde öğrenim gören ve hafif düzey zihinsel yetersizliği olan beşinci ve altıncı sınıf kaynaştırma öğrencilerinden, belirlenen kriterleri sağlayan 15 (On beş) öğrenci oluşturacaktır. İzmir İl Milli Eğitim Müdürlüğü ve Karabağlar İlçe Milli Eğitim Müdürlüğü'nün himayelerinde gerçekleştirilecek projeye İzmir Dokuz Eylül Üniversitesi uzman desteği sağlarken Ege Üniversitesi, İzmir Büyükşehir Belediyesi ve Karabağlar Belediyesi ise eğitim desteği sağlamaktadır. Proje etkinliklerinin 2025 yılı Ekim ayının ikinci haftasında ve altı gün boyunca gerçekleştirilmesi planlanmıştır. Geliştirilen etkinlikler, planlanan tarihlerde alanında uzman eğitmen ve akademisyenler tarafından uygulanacaktır. Etkinlikler hedef kitleyi oluşturan öğrenci gurubunun eğitim-öğretim ihtiyaçlarını karşılayacak nitelikte olup deney, doğa hayatı gözlemi, eğitsel oyun, teknoloji destekli öğretim uygulamaları, sergi-gösteri, dijital oyun, spor, sanat, STEAM, tartışma ve yaratıcı drama gibi yöntemlerle zenginleştirilmiştir. Proje çalışması sonunda, projenin hedef kitlesini oluşturan öğrencilerin, bilimsel ve teknolojik konularda bilgi ve farkındalık düzeylerini artırmaları, sanatsal estetik anlayışlarını güçlendirmeleri, doğal ve kültürel değerlerle ilgili derinlemesine bilgi kazanmaları, bağımsız yaşam becerilerini geliştirmeleri, iş birliği yapma ve iletişim becerilerini güçlendirmeleri beklenmektedir. Proje sonunda ulaşılması beklenen sonuçların değerlendirilmesi, yaygınlaştırılması ve hedef kitlenin takibi için gerekli çalışmalar planlanmıştır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (125B595): https://4000.tubitak.gov.tr/4008/125b595

### 4. Çağrı (2025/1) — 27 Yeni Proje

#### T4008-258 | `126B175` — Hayatta Matematik Var: Sosyal Öykülerle Günlük Yaşam Temelli Problem Çözme Atölyeleri

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** FATİH GÜMÜŞ — ATATÜRK ORTAOKULU
- **Kurum Türü (oto):** Özel Eğitim / Resmî Okul
- **İl / Bölge (oto):** Samsun / Karadeniz
- **Etkinlik Tarihleri (Resmî Kart):** 13.07.2026 – 17.07.2026
- **İl (Resmî Kart Alanı):** SAMSUN
- **Resmî Hedef Kitle (Kart):** Otizm spektrum bozukluğu tanılı özel gereksinimli bireyler
- **Resmî Anahtar Kelimeler (Kart):** işlevsel matematik, sosyal öyküler, bağımsız yaşam becerileri
- **Ekip (16 kişi):** Yürütücü: FATİH GÜMÜŞ, Uzman: Doç. Dr. OĞUZHAN HAZIR, Uzman: Doç. Dr. AHMET OĞUZ AKÇAY, Uzman: RECAİ AKDEMİR, Eğitmen: SEMA NUR MALKOÇ, Eğitmen: EBUZER YILANCI (+10 kişi daha)
- **Resmî Çağrı Alanı (oto):** Doğa Bilimleri
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Sanat, Drama, Tiyatro & Kültürel Miras | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Otizm Spektrum Bozukluğu (OSB) *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Etkileşimli Uygulama Atölyesi
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Bu projede hafif düzeyde Otizm Spektrum Bozukluğu (OSB) tanılı ortaokul öğrencilerinin matematiksel problem çözme becerilerini günlük yaşam bağlamında kullanabilmelerinin desteklenmesi amaçlanmaktadır. Alanyazında bu öğrencilerin temel matematiksel işlemleri akademik düzeyde yapabilmelerine rağmen, bu bilgileri market alışverişi, bütçe yönetimi ve paylaşım gibi gerçek yaşam durumlarına transfer etmede güçlük yaşadıkları belirtilmektedir. “Hayatta Matematik Var” projesi, bu transfer sorununa çözüm üretmek üzere matematik öğretimini sosyal öyküler ve gerçek yaşam senaryoları ile bütünleştiren kapsayıcı bir uygulama modeli sunmaktadır. Proje, Samsun ili ve çevre ilçelerde öğrenim gören hafif düzey OSB tanılı 8 ortaokul öğrencisiyle, beş gün süreli bir program şeklinde uygulanacaktır. Program; toplama, çıkarma, çarpma ve bölme işlemlerinin sosyal öyküler, drama, ritim, oyun ve görsel destekli etkinlikler aracılığıyla yapılandırıldığı sınıf içi uygulamalarla başlayacak; ardından bu kazanımların doğa temelli saha çalışmaları ve market alışverişi gibi gerçek yaşam ortamlarına aktarıldığı aşamalı bir transfer süreciyle tamamlanacaktır. Sosyal öykülerin yapısal mimarisi ve şemaya dayalı öğretim stratejileri, öğrencilerin problem durumlarını anlamlandırmalarını ve çözüm sürecini planlamalarını destekleyecek şekilde kullanılacaktır. Proje kapsamında informal ölçme-değerlendirme yöntemleriyle öğrencilerin matematiksel becerileri, problem çözme stratejileri ve günlük yaşamda matematiği kullanma düzeyleri izlenecektir. Projenin sonunda katılımcıların matematiği bağımsız yaşamı destekleyen işlevsel bir araç olarak algılamaları, özgüvenlerinin artması ve günlük yaşam problemlerine daha etkin çözümler üretebilmeleri beklenmektedir. Elde edilen uygulama modeli ve materyallerin öğretmenler ve ailelerle paylaşılmasıyla, projenin kapsayıcı toplum uygulamaları alanında yaygın etki oluşturması hedeflenmektedir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B175): https://4000.tubitak.gov.tr/4008/126b175
  - [Haber / Duyuru] Proje Web / Kaynak Bağlantısı: https://www.19mayisgazetesi.com/haber-tubitak-destekli-hayatta-matematik-var-projesiyle-matematik-gunluk-yasama-tasiniyor-12962.html

#### T4008-259 | `126B331` — Arkadaşimin Dünyasi

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** GÜLAY KOLDAŞ — İSTANBUL ARNAVUTKÖY İLÇE MİLLİ EĞİTİM MÜDÜRLÜĞÜ
- **Kurum Türü (oto):** MEB (İl/İlçe MEM)
- **İl / Bölge (oto):** İstanbul / Marmara
- **Etkinlik Tarihleri (Resmî Kart):** 20.05.2026 – 06.11.2026
- **İl (Resmî Kart Alanı):** İSTANBUL
- **Resmî Hedef Kitle (Kart):** Zihin yetersizliği tanılı özel gereksinimli bireyler
- **Ekip (6 kişi):** Yürütücü: GÜLAY KOLDAŞ, Uzman: BANU SULTAN KOÇYİĞİT, Eğitmen: GİZEM DEMİREL, Eğitmen: FATMA ÖZTÜRK, Uzman: MUSTAFA YILMAZ, Uzman: BERAT DEMİRTAŞ
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Sanat, Drama, Tiyatro & Kültürel Miras | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Tipik Gelişen Akranlar / Kardeşler *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | STEM/STEAM, Deney & Mühendislik Tasarımı | Yaratıcı Drama, Tiyatro, Sanat & Masal | Eğitsel Oyun, Oyunlaştırma & İstasyon | Akran Aracılı / Tersine Kaynaştırma / Mentörlük
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Projenin ana amacı akran öğrenmesi yoluyla okul öncesi kademesinde bulunan hafif düzeyde zihinsel yetersizliğe sahip öğrencilere oyun, drama ve STEM etkinlikleri yapılarak öğrenmeler gerçekleştirilmesidir. Uygulanacak etkinliklerle hem öğretici hem de öğrenen öğrencilerin sosyal becerilerinin geliştirilmesi, kaynaştırma yoluyla öğretimin sağlanması ve özel gereksinimli bireylerin en az kısıtlanmış ortamda öğrenmelerinin sağlanması hedeflenmektedir. Bu kapsamda Arnavutköy ilçesinde bulunan Erdoğan Demirören Özel Eğitim Anaokulu?ndan belirlenen 10 öğrenci ile Arnavutköy Devlet Hastanesi Hacı Hüseyin Bursalı Anaokulu?ndan 10 öğrencinin eşlenmesi sağlanacaktır. Etkinlikler 2 Eğitmen- ve rehberlerin gözetiminde ve yönlendirilmesinde gerçekleştirilecektir. Öğretim yöntemi olarak akran uygulaması temelinde oyun, drama ve STEM etkinlikleri gerçekleştirilecektir. Projenin amaçlarına ulaşabilmek için on atölye çalışması planlanmıştır. Yapılacak etkinlikler sonucunda öğrencilerin bilişsel becerilerinin geliştirilmesi yanı sıra sosyalleşmelerinin sağlanması, akranları ile etkileşime girerek çevre farkındalığının artması ve özel gereksinimli öğrenciler konusunda farkındalığın artması beklenmektedir. Ayrıca yapılan taramalarda akran öğretiminin özel eğitim okul öncesi kademesinde uygulamasına rastlanmamış olup, proje bu konuda ilk olma özelliği taşıyacağı için özgünlük içermektedir. Projede ön test ve son test uygulaması yoluyla okul öncesi ve özel eğitim öğretmenlerinin görüşleri alınarak literatüre katkı yapacak bilimsel verilere ulaşılması amaçlanmaktadır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B331): https://4000.tubitak.gov.tr/4008/126b331

#### T4008-261 | `126B339` — Engelsiz Bilim Festivali

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** UMAY BERÇEM ÖZTEKİN — ANTALYA BİLİM MERKEZİ
- **Kurum Türü (oto):** Bilim Merkezi
- **İl / Bölge (oto):** Antalya / Akdeniz
- **Etkinlik Tarihleri (Resmî Kart):** 19.05.2026 – 22.05.2026
- **İl (Resmî Kart Alanı):** ANTALYA
- **Resmî Hedef Kitle (Kart):** Zihin yetersizliği tanılı özel gereksinimli bireyler
- **Ekip (10 kişi):** Yürütücü: UMAY BERÇEM ÖZTEKİN, Uzman: SELENAY OKTAN, Uzman: CİHAD DENİZ, Uzman: HÜSEYİN TEVFİK ÖZDEMİR, Eğitmen: HASAN AYHAN, Eğitmen: BURCU BANU ATEŞ (+4 kişi daha)
- **Resmî Çağrı Alanı (oto):** Sosyal ve Beşeri Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Eğitsel Oyun, Oyunlaştırma & İstasyon
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Yürütülecek dört günlük festival ile katılımcılara toplumun bir parçası olduğunu hissettirerek, bilimsel aktiviteler uygulanacaktır. Bilim Merkezleri bilimi yayma noktaları olarak özel gereksinimli bireylere de bilimsel bilgiyi aktarabilmelidir. Her ne kadar özel gereksinimli bireylerin eğitim süreci ve işleyişi farklı olsa da bilimsel bilgiye bir festival havasında ulaşmaları imkansız değildir. Oyunlaştırılmış aktiviteler, bilimsel modeller ve Bilim Şovlarıyla Antalya Bilim Merkezi'nde bu imkan sağlanacaktır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B339): https://4000.tubitak.gov.tr/4008/126b339

#### T4008-262 | `126B388` — Doğadan Sanata Özel Bir Dokunuş

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** ÖZER AKGÜN — 75. YIL CUMHURİYET İLKOKULU
- **Kurum Türü (oto):** Özel Eğitim / Resmî Okul
- **İl / Bölge (oto):** Ordu / Karadeniz
- **Etkinlik Tarihleri (Resmî Kart):** 15.06.2026 – 19.06.2026
- **İl (Resmî Kart Alanı):** ORDU
- **Resmî Hedef Kitle (Kart):** Otizm spektrum bozukluğu tanılı özel gereksinimli bireyler, Zihin yetersizliği tanılı özel gereksinimli bireyler
- **Ekip (10 kişi):** Yürütücü: ÖZER AKGÜN, Uzman: SERDAR AYDIN, Uzman: İBRAHİM ARSLAN, Eğitmen: HAZAL ERKAN, Eğitmen: MİNE DEĞİRMENCİ AYDIN, Eğitmen: ZERRİN ARSLAN (+4 kişi daha)
- **Resmî Çağrı Alanı (oto):** Doğa Bilimleri
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Sanat, Drama, Tiyatro & Kültürel Miras | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği | Otizm Spektrum Bozukluğu (OSB) *(Grup yapısı: Çoklu Engel Grubu (Paralel/Karma))*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Ebeveyn / Vasi / Bakım Veren | Tipik Gelişen Akranlar / Kardeşler *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: ÖG Birey + Ebeveyn/Vasi Birlikte)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | Yaratıcı Drama, Tiyatro, Sanat & Masal | Akran Aracılı / Tersine Kaynaştırma / Mentörlük
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Özel gereksinimli bireylerin toplumsal yaşama tam ve etkin katılımını sağlamak kapsayıcı bir toplum yapısı için büyük önem taşımaktadır. Özel gereksinimli bireylere grup çalışmalarıyla yürütülecek sosyal etkinliklerle, toplumsal katılımına yönelik gerekli destek sağlanabilir. Projede, özel gereksinimli bireylerin tipik gelişim gösteren akran mentörlüğünde iş birliği yaparak sosyal etkinlikler aracılığıyla ortak bir ürün ortaya koyma ve grupla beraber çalışma sürecinin incelenmesi amaçlanmaktadır. Ayrıca, süreç içerisinde yapılacak doğa gezisi etkinlikleriyle ve sergi etkinlikleriyle öğrencilerin ve ebeveynlerinin toplumsal katılımının arttırılması hedeflenmektedir. Proje, nitel araştırma yöntemlerinden durum çalışması deseniyle yürütülecektir. Ordu ilinde hem ilkokul hem de ortaokul düzeyinde öğrencilerin bulunduğu bir okulda 13 özel eğitim sınıfı öğrencisi projenin hedef kitlesini oluşturmaktadır. Projeye, hafif düzeyde otizm spektrum bozukluğu olan 4 ilkokul, hafif düzeyde zihinsel yetersizliği olan 6 ilkokul, hafif düzeyde zihinsel yetersizliği olan 3 ortaokul öğrencisi ve bu öğrencilere mentörlük yapacak 13 tipik gelişim gösteren öğrenci olmak üzere toplam 26 kişi katılacaktır. Proje etkinlikleri 5 gün sürecek şekilde planlanmıştır. Projede etkinliklerle ilişkili 3 Uzman-, 6 Eğitmen-, 2 rehber personel ve 1 sağlık personeli yer almaktadır. Projedeki veriler; katılımcı bilgi formları, yarı yapılandırılmış görüşme soruları, günlükler, saha notları (katılımcı gözlem), Eğitmen- görüşleri, grup görüşmeleri ve video kaydı ile toplanacaktır. Proje verileri betimsel ve içerik analizi teknikleriyle çözümlenecektir. Kültürel ve sanatsal etkinliklerle ilgili iş birliğine dayalı yürütülecek süreç temelli bir çalışma özel gereksinimli öğrencilerin çeşitli öğrenme ve fiziksel, duygusal, sosyal, motor gelişim alanlarını güçlendirecektir. Projedeki kültürel ve sanatsal etkinlikler; öğrencilerin toplumla bütünleşmesine, sosyalleşmesine, potansiyelini keşfetmesine, problem çözme, grubu katılma, iş birliği ve araştırma yapma becerilerine katkı sağlayacaktır. Proje çıktılarının görünürlük ve yaygınlaşma kapsamında İl MEM aracılığıyla diğer eğitim kurumlarıyla paylaşılması ve bilimsel toplantılarda bildiri olarak sunulması planlanmaktadır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B388): https://4000.tubitak.gov.tr/4008/126b388

#### T4008-263 | `126B430` — Özel Güçlerimle Kontrol Bende

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** NURETTİN ZORLU — MERSİN MEZİTLİ İLÇE MİLLİ EĞİTİM MÜDÜRLÜĞÜ
- **Kurum Türü (oto):** MEB (İl/İlçe MEM)
- **İl / Bölge (oto):** Mersin / Akdeniz
- **Etkinlik Tarihleri (Resmî Kart):** 15.06.2026 – 26.06.2026
- **İl (Resmî Kart Alanı):** MERSİN
- **Resmî Hedef Kitle (Kart):** Öğrenme güçlüğü tanılı özel gereksinimli bireyler
- **Ekip (9 kişi):** Yürütücü: NURETTİN ZORLU, Uzman: EMİN DEMİR, Uzman: UFUK ÖZKUBAT, Eğitmen: SELİN SAFRAN, Eğitmen: REYHAN BASIK, Uzman: MÜSLÜM YILDIZ (+3 kişi daha)
- **Resmî Çağrı Alanı (oto):** Doğa Bilimleri
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Özel Öğrenme Güçlüğü (ÖÖG) *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Bu proje; Mersin?de ilkokul 2, 3 ve 4. sınıf seviyesinde öğrenim gören ve özel öğrenme güçlüğü tanısı bulunan öğrencilerin kendini yönetme becerilerini, bilişsel süreçlerini ve sosyal duygusal ilerlemelerine destek olmayı amaçlamaktadır. Projemiz, özel gereksinimli bireylerin erken yaşta bilimsel, tecrübeye dayalı ve doğa temelli öğrenme süreçleriyle etkileşimini artırarak günlük hayatta daha bağımsız, farkındalıkları daha yüksek ve öz düzenleme becerileri gelişmiş birer bireyler olmalarına katkı sunmayı hedeflemektedir. Projede, 2 farklı etkinlik dönemi planlanmış olup, her 2 dönemde de aynı içerik ve yöntemler uygulanacaktır. Toplamda 20 öğrenci projemizden direkt olarak faydalanacaktır. Etkinlikler; okul dışı öğrenme ortamları esas alınarak, Mersin Bilim Köyü, Mersin Engelsiz Gençlik Merkezi ve Mersin Orman Okulu Uygulama Merkezi gibi projeye uygun kurumlar, doğal açık alanlar ve uygun uygulama sahalarında gerçekleştirilecektir. Doğal ortamlar; öğrencilerin duyusal farkındalıklarını artırmak, dikkat ve odaklanmadaki becerilerini desteklemek, hareket vasıtasıyla öğrenmeyi güçlendirmek ve sosyal etkileşimi teşvik etmek amacıyla aktif bir öğrenme aracı olarak kullanılacaktır. Planlanan etkinlikler küçük gruplar hâlinde, yapılandırılmış ancak esnek bir program çerçevesi etrafında yürütülecektir. Projemizde; doğal öğretim yaklaşımı, eğitsel oyunlar, yaratıcı drama, doğa gözlemi, hareket temelli etkinlikler ve deneyimsel öğrenme yöntemleri gibi yöntemler kullanılacaktır. Proje ekibinde yer alan Uzman- ve Eğitmen-lerin büyük kısmı, üniversitelerde görev yapan akademisyenler ile çocuk gelişimi, özel eğitim, psikoloji, rehberlik ve eğitim bilimleri alanlarındaki Uzman- kişilerden oluşmaktadır. Bu güçlü akademik ve uygulama temelli ekip yapısı, projenin bilimsel sac ayaklarına sahip, kaliteli ve güvenilir biçimde yürütülmesini sağlayan önemli bir ayrıcalık sağlamaktadır. Ön test?son test temelli ölçme ve değerlendirme süreciyle öğrencilerin gelişimleri çok boyutlu olarak izlenecek; proje sonunda öğrencilerin kendini yönetme becerilerinde, dikkat sürelerinde ve sosyal uyumlarında anlamlı gelişmeler elde edilmesi beklenmektedir. Proje, kapsayıcı toplum uygulamaları için özgün, uygulanabilir ve yaygınlaştırılabilir bir model ortaya koymayı amaçlamaktadır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B430): https://4000.tubitak.gov.tr/4008/126b430

#### T4008-264 | `126B433` — Okula İlk Adım: Özel Gereksinimli Çocukların Okul Öncesi Eğitime Geçiş Sürecinde Okul Öncesi Öğretmenlerinin Desteklenmesi

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** ŞEYMA RAMAZAN — AHMET MECBUR EFENDİ BİLİM VE SANAT MERKEZİ
- **Kurum Türü (oto):** BİLSEM
- **İl / Bölge (oto):** Çankırı / İç Anadolu
- **Etkinlik Tarihleri (Resmî Kart):** 24.08.2026 – 16.10.2026
- **İl (Resmî Kart Alanı):** ÇANKIRI
- **Resmî Hedef Kitle (Kart):** Bir kurum veya kuruluşta çalışan öğretmenler
- **Ekip (11 kişi):** Yürütücü: ŞEYMA RAMAZAN, Uzman: MENEKŞE UYSAL SARAÇ, Uzman: ÇAĞATAY ERSİN, Eğitmen: ŞEYDA DEMİR, Eğitmen: NECDET KARASU, Uzman: NİHAN FEYMAN GÖK (+5 kişi daha)
- **Resmî Çağrı Alanı (oto):** Sosyal ve Beşeri Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Sanat, Drama, Tiyatro & Kültürel Miras | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Genel / Çoklu Özel Gereksinim *(Grup yapısı: Genel / Karma Özel Gereksinim)*
- **Paydaşlar (oto):** Öğretmenler | Tipik Gelişen Akranlar / Kardeşler *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Yaratıcı Drama, Tiyatro, Sanat & Masal | Akran Aracılı / Tersine Kaynaştırma / Mentörlük
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Proje Özeti a) Amaç: Okul yaşamı tüm çocukların gelişimlerini ve öğrenmelerini destekleyecek yaşantılar içermekle birlikte okula başlangıç süreci çocuklar için alışılması zor özellikler barındırabilmektedir. Özellikle gelişim ve öğrenme özellikleri olarak akranlarından farklı olan özel gereksinimli çocuklar için bu süreç desteklenmesi gereken bir durum olarak karşımıza çıkmaktadır. Bu projede kapsayıcı okul öncesi sınıflarda eğitim almaya başlayacak özel gereksinimli çocukların anaokuluna geçiş sürecini öğretmenleri aracılığıyla desteklemek amaçlanmaktadır. b) Kapsam ve Hedef Kitle: Proje, özel gereksinimli çocukları birincil derecede etkileyen okul öncesi öğretmenlerinin mesleki gelişimlerini destekleyerek okul öncesi dönemdeki özel gereksinimli çocukların eğitim yaşamlarına nitelikli bir başlangıç yapmalarını sağlamaya yöneliktir. Hedef kitle Çankırı ili Merkez ilçesinde bulunan özel gereksinimli çocukların tipik gelişim gösteren akranlarıyla devam ettiği kapsayıcı eğitim uygulanan sekiz adet resmî ve bağımsız anaokullarına başlayacak farklı tanılara sahip özel gereksinimli çocukların öğretmenlerinden oluşmaktadır. Proje kapsamında sınıflarında özel gereksinimli çocuklar bulunan öğretmenlerin okula geçiş ve uyumu destekleyen uygulamalar konusunda bilgi ve becerilerinin artması sağlanacaktır. c) Yöntem ve Sonuç: Projede nicel ve nitel araştırma yöntemlerinin birlikte kullanıldığı eş zamanlı karma yöntem kullanılacaktır. Çalışmanın nitel ve nicel boyutunda öğretmenlerin özel gereksinimli çocukların okula uyumunu kolaylaştırıcı mesleki bilgi ve becerilerinin değişimi belirlenecektir. Projede eğitim öğretim yılı başlamadan önce öğretmenlere mesleki gelişimlerini destekleyecek etkinlikler yapılacak, sonrasında bu öğretmenlerin sınıflarındaki özel gereksinimli çocukların gereksinimlerine yönelik bu etkinlikleri uygulaması sağlanmaya çalışılacaktır. Araştırmacılarca çevrimiçi ve sahada geri bildirim verilerek öğretmenler desteklenecektir. Proje sonucunda öğretmenlerin okula başlangıç sürecinde zorlanan çocukları nasıl destekleyebileceklerine ilişkin bilgi ve becerilerinin artması, bu çocuklar için gereken desteği nasıl, ne zaman sunabileceklerine ilişkin veriye dayalı karar verme becerilerinin gelişmesi, süreç içerisinde geri bildirimlerin etkisiyle geçiş uygulamalarının daha nitelikli hâle gelmesi beklenmektedir. Okul öncesi sınıflarda eğitim almaya başlayacak özel gereksinimli çocukların sınıflarındaki öğrenme etkinliklerine katılımlarının kolaylaşması, akranları tarafından sosyal kabul düzeylerinin artması, sınıf ortamına dâhil olabilmelerinin sağlanması projenin beklenen sonuçlarındandır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B433): https://4000.tubitak.gov.tr/4008/126b433

#### T4008-265 | `126B509` — Serebral Palsi'De Anne Destek Programı: Farkındalık Ve İyilik Hali Projesi

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** SEDANUR GÜRLEK — AFYONKARAHİSAR SAĞLIK BİLİMLERİ Ü.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Afyonkarahisar / Ege
- **Etkinlik Tarihleri (Resmî Kart):** 17.09.2026 – 25.09.2026
- **İl (Resmî Kart Alanı):** AFYONKARAHİSAR
- **Resmî Hedef Kitle (Kart):** Özel gereksinimli çocuğa sahip ebeveynler
- **Ekip (7 kişi):** Yürütücü: SEDANUR GÜRLEK, Uzman: RABİA KOCA, Uzman: GÜLŞEN TAŞKIN, Uzman: ÜMRAN ARICAN CAN, Eğitmen: TUĞBA ÇAVAŞ, Eğitmen: RECEP CAN (+1 kişi daha)
- **Resmî Çağrı Alanı (oto):** Doğa Bilimleri
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Öğretmen, Aile/Vasi & Akran Ekosistemi | Sağlık, Rehabilitasyon, Beslenme & Spor
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Fiziksel Yetersizlik *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Ebeveyn / Vasi / Bakım Veren *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: ÖG Birey + Ebeveyn/Vasi Birlikte)*
- **Yapılış Şekilleri (oto):** Etkileşimli Uygulama Atölyesi
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Serebral Palsi'de Anne Destek Programı: Farkındalık ve İyilik Hali Projesi?nde; Serebral Palsi (SP)`li çocuklarına bakım veren annelerin karşılaştıkları problemlerin belirlenmesi, bilgi ve beceri düzeylerinin artırılması ve iyilik hallerinin desteklenmesi amaçlanmaktadır. Proje kapsamında, belirlenen dâhil edilme kriterlerine göre seçilecek SP tanılı çocuğa sahip 15 anne katılımcı olarak yer alacaktır. Katılımcılara Afyonkarahisar Rehberlik ve Araştırma Merkezi ve Afyonkarahisar Kardelen Kaya Özel Eğitim ve Rehabilitasyon Merkezi aracılığı ile ulaşılacaktır. Projeye Afyonkarahisar merkezde ikamet eden anneler dahil edilecektir. Proje 17, 18, 24 ve 25 Eylül 2026 tarihlerinde, 4 gün boyunca, Afyonkarahisar Sağlık Bilimleri Üniversitesi Bilim Kafe'de gerçekleştirilecektir. Proje etkinliği, teorik ve interaktif olmak üzere iki aşamalıdır. Program, annelerin aktif katılımını destekleyecek şekilde teorik ve interaktif bölümlerin bütüncül olarak yer aldığı bir yapı ile tasarlanmıştır. Teorik aşamada; alanında Uzman- Eğitmen-ler tarafından annelerin yaşadığı güçlüklerin belirlenmesi, aile yapısı ve bakım rolleri, günlük rutinlerin oluşturduğu yük, çocuğa bakım verme süreci, bakıma yönelik eğitimler, annenin güçlü yönlerinin ortaya çıkarılması, aile içi iletişim ve bağlanma ile anne-çocuk bağının gelişimi gibi konular ele alınacaktır. İnteraktif aşamada ise annelerin Uzman-lar eşliğinde aktif olarak yer alacağı oturumlar planlanmıştır. Bu kapsamda; annelerin kendi hikâyelerini konuştuğu, aileler ve fizyoterapistin rehabilitasyon sürecindeki iletişimi ve beklentileri paylaştığı oturumlar gerçekleştirilecektir. Ayrıca annelerin yaşam dengelerini gözden geçirmeleri, sürdürülebilir ev içi ve kişisel yaşam planları oluşturmaları ve iyilik hâllerini değerlendirmelerine yönelik uygulamalara yer verilecektir. İnteraktif oturumlar ebru aktivitesi ve mandala boyama aktivitesi gibi rekreasyonel aktivitelerle birlikte aktif katılımlı egzersiz oturumu da içermektedir. Bu kapsamda; SP tanılı çocuğa sahip annelerin bakım sürecinde yaşadıkları güçlüklerin fark edilmesi, bilgi ve farkındalık düzeylerinin artırılması, aile içi iletişim ve anne-çocuk bağının güçlendirilmesi, yaşam dengelerini gözden geçirerek sürdürülebilir ev içi ve kişisel yaşam planları oluşturmaları ve genel iyilik hâllerinin artırılması hedeflenmektedir. Eğitim sürecine ilişkin tüm materyaller ile servis ve iaşe giderleri proje bütçesinden karşılanacak olup, katılımcılardan herhangi bir ücret talep edilmeyecektir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B509): https://4000.tubitak.gov.tr/4008/126b509

#### T4008-266 | `126B528` — Dijital İz'imin Farkındayım 2.0

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** YASEMİN KIVRAK — BURSA İL MİLLİ EĞİTİM MÜDÜRLÜĞÜ
- **Kurum Türü (oto):** MEB (İl/İlçe MEM)
- **İl / Bölge (oto):** Bursa / Marmara
- **Etkinlik Tarihleri (Resmî Kart):** 09.06.2026 – 25.06.2026
- **İl (Resmî Kart Alanı):** BURSA
- **Resmî Hedef Kitle (Kart):** Zihin yetersizliği tanılı özel gereksinimli bireyler
- **Ekip (13 kişi):** Yürütücü: YASEMİN KIVRAK, Uzman: ŞEHNAZ BALTACI, Uzman: MUSTAFA KURT, Eğitmen: YAŞAR DİLBER, Eğitmen: SELİM ÇELİK, Eğitmen: ZEHRA UZUN (+7 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Yapay Zekâ Merkezli | Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Öğretmen, Aile/Vasi & Akran Ekosistemi | Afet, Koruyucu Güvenlik, Mahremiyet & Dijital Güvenlik
- **YZ Merkezli (oto):** EVET — Doğrudan ÖG Birey / Aile İçin Erişilebilir YZ Kullanımı
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Yapay Zekâ Uygulamaları / Üretken YZ | Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal
- **Seri (oto):** Dijital İz'imin Farkındayım (1–2)
- **Benzerlik (oto):** Yüksek (Doğrudan Referans & Farklılaşma) (YZ merkezli tasarım, Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Bu projenin amacı; özel eğitim meslek okullarında öğrenim gören hafif düzeyde zihinsel engelli öğrencilerin ve örgün ortaokullarda öğrenim gören kaynaştırma öğrencilerinin dijital okuryazarlık ve teknoloji becerilerini güçlendirmek, onların günlük yaşamlarında karşılaşabilecekleri siber zorbalık, dijital istismar ve internet güvenliğine yönelik konulardaki farkındalıklarını artırmak ve potansiyel iş fırsatlarında daha bağımsız ve başarılı olmalarını desteklemektir. Proje; hedef kitlesindeki öğrencilerin dijital dünyada etkili ve güvenli bir şekilde iletişim kurmalarını, bilgiye erişmelerini, yapay zekâ ve güncel teknolojilerin kolaylaştırıcı yönünden faydalanmalarını sağlayarak bağımsız ve aktif yaşamlarını desteklemeyi amaçlamaktadır. Mesleki eğitim faaliyetleriyle birlikte dijital teknolojilerle ilgili projelerin de yürütüldüğü, ülkemiz sanayisinin lokomotif kuruluşlarından olan Bursa Ticaret ve Sanayi Odası (BTSO) Eğitim Vakfı (BUTGEM), Bursa İl MEM?e bağlı İnovasyon Merkezi, alanında Uzman- akademisyenleriyle Bursa Uludağ Üniversitesi, sanayi odaklı uygulamalı eğitim deneyimi ve sanal gerçeklik temelli simülasyon çalışmalarıyla Borçelik Teknik Akademi, dijital bağımlılık alanında önleyici ve koruyucu çalışmalar yürüten Türkiye Yeşilay Cemiyeti Bursa Şubesi, engelli istihdamına yönelik Uzman- birimleri ve engelli iş koçluğu uygulamasıyla İŞKUR ve teknoloji sektörlerinde faaliyet gösteren işletmeleri bünyesinde barındıran Bilişim Sektörü İş Adamları ve Profesyonelleri Derneği, proje kapsamında iş birliği yapılan kurum/kuruluşlardır. Planlanan etkinliklerde; proje hedef kitlesini tanıyan ve her biri kendi alanlarında Uzman- olan öğretmenler, bilim insanları ve sektör Uzman-ları görev alacaktır. Projenin hedef kitlesi; Bursa?daki Özel Eğitim Meslek Okullarında öğrenim gören hafif düzeyde zihinsel engelli 24 öğrenci ile örgün ortaokullarda kaynaştırma yoluyla eğitim alan hafif düzeyde zihinsel engelli 24 öğrenci olmak üzere toplam 48 öğrenciden oluşmaktadır. 9?25 Haziran 2026 tarihleri arasında iki ayrı etkinlik dönemi içinde gerçekleştirilecek projede, özel gereksinimli öğrencilerin dijital teknolojiler, siber güvenlik ve dijital tehlikelerden korunma konularında bilgi ve becerilerini artıracak, gelecek kariyerlerine yönelik hazırlanmalarını sağlayacak eğitimler, atölye çalışmaları ve teknik gezileri içeren bir program uygulanacaktır. Proje faaliyetleri, iki etkinlik dönemi için toplam 10 gün sürecek şekilde planlanmıştır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B528): https://4000.tubitak.gov.tr/4008/126b528

#### T4008-268 | `126B119` — Doğadan Yaşama: Özel Gereksinimli Bireyler Ve Aileleri İçin Yetişkinliğe Geçiş Süreci Destek Kampı

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** MEHTAP KOT — TRABZON Ü. FATİH EĞİTİM F. ÖZEL EĞİTİM B.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Trabzon / Karadeniz
- **Etkinlik Tarihleri (Resmî Kart):** 21.09.2026 – 25.09.2026
- **İl (Resmî Kart Alanı):** TRABZON
- **Resmî Hedef Kitle (Kart):** Otizm spektrum bozukluğu tanılı özel gereksinimli bireyler, Özel gereksinimli çocuğa sahip ebeveynler, Zihin yetersizliği tanılı özel gereksinimli bireyler
- **Ekip (15 kişi):** Yürütücü: MEHTAP KOT, Uzman: ORHAN ÇAKIROĞLU, Eğitmen: BURCU AKTAŞ, Uzman: RAZİYE ERDEM, Eğitmen: BERNA KAYHAN OCAK, Eğitmen: HÜLYA ATALAY (+9 kişi daha)
- **Resmî Çağrı Alanı (oto):** Doğa Bilimleri
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği | Otizm Spektrum Bozukluğu (OSB) *(Grup yapısı: Çoklu Engel Grubu (Paralel/Karma))*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Ebeveyn / Vasi / Bakım Veren *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: ÖG Birey + Ebeveyn/Vasi Birlikte)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Zihin yetersizliği ve/veya otizm spektrum bozukluğu olan bireylerin toplumda bağımsız bireyler olarak yaşamlarını sürdürebilmeleri, eğitim sonrası dönemde kazandıkları becerileri gerçek yaşam bağlamlarında kullanabilmeleri ve ailelerinin bu süreçte etkili rehberlik ile destek hizmetlerine erişebilmesiyle yakından ilişkilidir. Ancak eğitimden yetişkinliğe geçiş döneminde bireylerin bağımsız yaşam ve sosyal katılım becerileri yeterince desteklenememekte; aileler ise bilgi, yönlendirme ve psikososyal destek gereksinimleri açısından sınırlılıklar yaşayabilmektedir. Bu gereksinimlerden hareketle önerilen proje, doğa temelli ve deneyimsel öğrenme yaklaşımıyla yapılandırılmış, aile katılımlı bir geçiş destek kampı programını hedeflemektedir. Projenin iki temel amacı bulunmaktadır. İlk amaç, özel gereksinimli bireylerin bağımsız yaşam, sosyal etkileşim, sorumluluk alma, problem çözme ve psikososyal dayanıklılık becerilerini yapılandırılmış doğa temelli etkinlikler aracılığıyla güçlendirmektir. İkinci amaç ise ailelerin yetişkinliğe geçiş sürecine ilişkin bilgi ve farkındalıklarını artırarak baş etme kapasitelerini ve destek sistemlerini kullanma becerilerini güçlendirmektir. Proje özel eğitim meslek okulunda eğitimini sürdüren temel öz bakım becerilerini büyük ölçüde kazanmış ve grup temelli etkinliklere katılım sağlayabilecek 15 özel gereksinimli birey ile bu bireylerin birincil bakım veren 15 aile üyesiyle yürütülecektir. Dört gün sürecek proje, erişilebilirliği sağlanmış bir doğa eğitim merkezi veya gençlik kampında gerçekleştirilecektir. Program süresince bireylere yönelik günlük yaşam becerileri, güvenli yaşam, sosyal katılım ve fiziksel dayanıklılığı destekleyen deneyimsel etkinlikler uygulanırken; ailelere eş zamanlı olarak yetişkinliğe geçiş, bağımsız yaşam planlaması, psikososyal dayanıklılık ve destek sistemleri konularında psikoeğitsel oturumlar yürütülecektir. Tüm etkinlikler katılımcıların gelişimsel özellikleri ve bireysel gereksinimleri dikkate alınarak uyarlanacaktır. Bu proje, Türkiye?de sınırlı sayıda bulunan aile katılımlı ve doğa temelli geçiş destek uygulamalarına özgün ve yaygınlaştırılabilir bir model sunmayı; özel gereksinimli bireylerin toplumsal yaşama daha etkin katılımını ve ailelerin güçlenmesini desteklemeyi amaçlamaktadır. Proje çıktılarının bilim-toplum etkileşimini güçlendiren, sürdürülebilir bir iyi uygulama örneği oluşturması beklenmektedir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B119): https://4000.tubitak.gov.tr/4008/126b119

#### T4008-269 | `126B161` — Almanca Öğretiminde Kapsayıcı Sınıflar: Öğretmenlerin Güçlendirilmesi

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** BORA BAŞARAN — ANADOLU Ü. EĞİTİM F.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Eskişehir / İç Anadolu
- **Etkinlik Tarihleri (Resmî Kart):** 24.09.2026 – 03.10.2026
- **İl (Resmî Kart Alanı):** ESKİŞEHİR
- **Resmî Hedef Kitle (Kart):** Milli Eğitim Bakanlığına bağlı bir kurum veya kuruluşta çalışan öğretmenler
- **Ekip (5 kişi):** Yürütücü: BORA BAŞARAN, Uzman: SUNAGÜL SANİ BOZKURT, Eğitmen: CEM KALAYCI, Eğitmen: GİZEM YILDIZ, Eğitmen: YAŞAR ALİ SARKİLER
- **Resmî Çağrı Alanı (oto):** Sosyal ve Beşeri Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Genel / Çoklu Özel Gereksinim *(Grup yapısı: Genel / Karma Özel Gereksinim)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Öğretmenler *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Etkileşimli Uygulama Atölyesi
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Bu proje, kapsayıcı Almanca öğretiminde öğretmenlerin bilgi, beceri ve öz-yeterliklerini birlikte geliştirmeyi hedefleyen bütüncül ve kanıt temelli bir mesleki gelişim modeli olarak tasarlanmıştır. Proje çerçevesinde kapsayıcı eğitim ortamlarında Almanca öğretimini gerçekleştirebilmeleri amacıyla Almanca öğretmenlerine yönelik olarak eğitim atölyeleri tasarlanacak ve eğitimler gerçekleştirilecektir. Bu doğrultuda Almanca öğretmenlerinin bilgi ve beceri kazanmaları hedeflenmektedir. Eğitim atölyeleri, pedagoji alanındaki ampirik araştırmalardan elde edilen kanıtlara dayanmaktadır ve Eskişehir ili genelindeki kapsayıcı sınıflarda öğrenim gören yaklaşık 1.751 Özel gereksinimli (ÖG) öğrenciyle çalışan öğretmenleri hedeflemektedir. Bu yönüyle çalışma, ulusal bağlamda daha önceki stratejik belgeler ve araştırmalarla tanımlanan yabancı dil öğretmeni yetiştirme alanındaki yapısal eksikliklere doğrudan yanıt veren bir model niteliği taşımaktadır. Eğitim atölyelerinde kullanılan eğitim programı, alan yazında etkinliği ampirik olarak desteklenen çeşitli pedagojik yaklaşımları bütüncül bir biçimde içermektedir. Bunlar arasında Evrensel Tasarım Öğrenme (UDL) 3.0 İlkeleri (CAST, 2024), çok duyulu yapılandırılmış dil öğretimi, Total Physical Response (TPR), görsel destek stratejileri, yapılandırılmış öğretim yöntemleri, uyarlanabilir öğretim teknikleri ve dijital-kapsayıcı dönüşüm stratejileri yer almaktadır. Bu mesleki gelişim programı, üç gün süreli yoğunlaştırılmış bir atölye modeli aracılığıyla uygulanacaktır. Program; uygulamalı gösterimler, mikro öğretim alıştırmaları, materyal tasarım etkinlikleri ve olgu temelli çözümlerin entegrasyonunu içermektedir. Bu kapsamda öğretmenlerin; ÖEG öğrenenlerinin dil edinim süreçlerine ilişkin farkındalıklarının artırılması, bireyselleştirilmiş ve uyarlanabilir öğretim planları geliştirme becerilerinin güçlendirilmesi, kapsayıcı sınıf ortamları oluşturma yetkinliklerinin desteklenmesi ve materyal ile ölçme-değerlendirme araçlarını dijital ortamlar için etkili şekilde uyarlayabilme kapasitelerinin geliştirilmesi amaçlanmaktadır. Bu programın, öğretmenlerin kapsayıcı Almanca öğretimine ilişkin hazırlık düzeylerini artırması, öğretimsel uygulamalarının belirgin biçimde iyileşmesini sağlaması ve yaygınlaştırılabilir nitelikte sürdürülebilir dijital kaynakların oluşturulmasına katkı sunması beklenmektedir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B161): https://4000.tubitak.gov.tr/4008/126b161

#### T4008-270 | `126B249` — Toprağa Dokun, Fideyi Büyüt, Ellerinin Gücünü Keşfet

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** BİRKAN SONEL TUR — ANKARA Ü. TIP F.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Ankara / İç Anadolu
- **Etkinlik Tarihleri (Resmî Kart):** 25.09.2026 – 27.10.2026
- **İl (Resmî Kart Alanı):** ANKARA
- **Resmî Hedef Kitle (Kart):** Fiziksel yetersizlik tanılı özel gereksinimli bireyler
- **Ekip (8 kişi):** Yürütücü: BİRKAN SONEL TUR, Uzman: SEVGİ ALAY, Uzman: GAMZE ÇAKIRER SEYREK, Eğitmen: MERVE ALTINAY, Uzman: ŞEHİM KUTLAY, Eğitmen: FURKAN SUNGUR (+2 kişi daha)
- **Resmî Çağrı Alanı (oto):** Tarımsal Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Fiziksel Yetersizlik *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Amaç: Bu projenin amacı, özel gereksinimli kol ve el fonksiyonları etkilenmiş serebrel palsili(SP?li) çocuklarda doğa destekli rehabilitasyon uygulamalarını bütüncül bir yaklaşımla ele alarak somatosensoriyel girdiyi artırmak ve buna bağlı olarak kol ve el motor fonksiyonları, iki elin birlikte kullanımı ve/veya etkilenen elin fonksiyonel kullanımı, seçilmiş bilişsel beceriler ile günlük yaşam aktivitelerine katılımın desteklenmesini ve geliştirilmesini hedeflemektir. Kapsam ve Hedef Kitle: Proje, 5?18 yaş aralığında, kol ve el fonksiyonları etkilenmiş SP tanılı çocukları kapsamaktadır. Müdahale süreci; rehabilitasyon uygulamaları ile doğal çevre deneyimlerini bir araya getiren, birbirini tamamlayan ve öğrenilen becerilerin farklı ortamlarda desteklenmesini amaçlayan entegre bir uygulama yaklaşımı çerçevesinde planlanmıştır. Bu bütüncül yaklaşım, çocukların rehabilitasyon sürecine aktif katılımını desteklerken kazanılan becerilerin günlük yaşam aktivitelerine aktarımını güçlendirmeyi amaçlamaktadır. Yöntem ve Beklenen Sonuç: Altı hafta sürecek müdahale programı kapsamında çocuklar haftada iki gün günlük yaşam aktivitelerine yönelik rehabilitasyon merkezi ve Ziraat Fakültesindeki uygulamalara katılacaktır. SP?li çocukların bireysel ihtiyaç ve hedefleri doğrultusunda kol ve el fonksiyonlarına yönelik doğal çevre unsurlarıyla zenginleştirilmiş etkinlikler yaptırılacaktır. Bu proje disiplinlerarası yapısı ile, rehabilitasyon uygulamalarının yalnızca klinik ortamla sınırlı kalmayıp doğal çevreyle bütünleştirilebileceğini gösteren uygulanabilir bir model sunmaktadır. Elde edilecek bulguların, SP?li çocuklarla çalışan sağlık ve eğitim alanındaki profesyoneller için yol gösterici olması; benzer yaklaşımların farklı kurum ve ortamlarda planlanmasına katkı sağlaması amaçlanmaktadır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B249): https://4000.tubitak.gov.tr/4008/126b249

#### T4008-271 | `126B253` — Tabiat Odam Sanat Pencerem

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** EYUP ERDOĞAN — İSMAİL KULAK ANADOLU LİSESİ
- **Kurum Türü (oto):** Özel Eğitim / Resmî Okul
- **İl / Bölge (oto):** Adana / Akdeniz
- **Etkinlik Tarihleri (Resmî Kart):** 23.11.2026 – 28.11.2026
- **İl (Resmî Kart Alanı):** ADANA
- **Resmî Hedef Kitle (Kart):** Duygu/davranış bozukluğu tanılı özel gereksinimli bireyler
- **Ekip (8 kişi):** Yürütücü: EYUP ERDOĞAN, Eğitmen: MÜFİDE ÖTER EREN, Eğitmen: TUĞÇE EREN, Eğitmen: MUHAMMED YILDIRIM, Uzman: NAZMİYE NAZLI ATEŞGÖZ, Eğitmen: ADNAN KOCABUĞA (+2 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Sanat, Drama, Tiyatro & Kültürel Miras
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Duygu ve Davranış Bozukluğu *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal | Yaratıcı Drama, Tiyatro, Sanat & Masal | Klinik / Terapötik Müdahale & Spor/Hareket
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Günümüz kentsel yaşam koşulları, çocukların doğayla bağlarının zayıflamasına, buna bağlı olarak da "doğa yoksunluğu" sendromu ile duygusal ve davranışsal sorunların artmasına neden olmaktadır. Özellikle duygu ve davranış bozukluğuna (DDB) sahip öğrenciler için bu durum; sosyal uyum, öz düzenleme ve iletişim becerilerinde belirgin güçlükler ortaya çıkarmaktadır. Literatürde insanın doğayla olan derin bağını vurgulayan Biyofili Hipotezi ve doğanın yenileyici etkisini açıklayan Dikkat Yenileme Teorisi, bu tür sorunların çözümünde doğa tabanlı yaklaşımların önemine işaret etmektedir. Doğa terapisi (ekoterapi), bireyin fizyolojik stres seviyesini düşürerek parasempatik sinir sistemini aktive ederken; sanat terapisi, sözel ifade güçlüğü çeken bu bireyler için sembolik ve güvenli bir dışavurum alanı sağlar. Sanatın iyileştirici gücü ile doğanın duyusal zenginliğinin birleşmesi, beynin duygusal işlemleme bölgelerini destekleyerek bireyin iç dünyası ile dış dünya arasında sağlıklı bir köprü kurmasına olanak tanır. Bu bağlamda projemiz, 23?28 Kasım 2026 tarihleri arasında gerçekleştirilecek olup, DDB tanısı bulunan 9. ve 10. sınıf öğrencilerinden seçilen 15 öğrencinin, doğa temelli öğrenme ortamlarında sanat terapisi uygulamalarıyla desteklenmesini amaçlamaktadır. Projenin temel amacı; öğrencilerin doğa ile doğrudan temas kurarak duygularını tanımaları, ifade etmeleri ve olumlu davranış geliştirmelerine katkı sağlamaktır. Bu kapsamda doğa gözlemleri, yaratıcı yazma ve drama çalışmaları, toprakla etkileşim ve bitki yetiştirme gibi faaliyetler; resim, origami ve doğal materyallerle gerçekleştirilecek sanat çalışmalarıyla bütünleştirilecektir. Süreçte doğa ve sanat terapisinin yanı sıra oyun temelli öğrenme ve duyusal bütünleme yaklaşımları yöntem olarak kullanılacaktır. Uygulama başarısını ve gelişimsel takibi sağlamak amacıyla; sanat ürünü analizi, yansıtıcı günlükler ve Uzman- gözlem formları gibi nitel yöntemlerin yanı sıra, duygu tanıma ve sosyal uyum ölçeklerinden oluşan nicel değerlendirme tekniklerinden faydalanılacaktır. Proje sonunda öğrencilerin duygusal farkındalıklarının artması, davranış kontrolü becerilerinin güçlenmesi ve doğaya karşı sürdürülebilir bir olumlu tutum geliştirmeleri beklenmektedir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B253): https://4000.tubitak.gov.tr/4008/126b253

#### T4008-272 | `126B261` — Yaşam Becerilerinden Dijital Yetkinliklere: Yenilikçi Sınıflarda Öğrenme Yolculuğu

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** FATMA TARAKÇI — KAPTAN AHMET ERDOĞAN ANADOLU İMAM HATİP LİSESİ
- **Kurum Türü (oto):** Özel Eğitim / Resmî Okul
- **İl / Bölge (oto):** Rize / Karadeniz
- **Etkinlik Tarihleri (Resmî Kart):** 28.09.2026 – 02.10.2026
- **İl (Resmî Kart Alanı):** RİZE
- **Resmî Hedef Kitle (Kart):** Zihin yetersizliği tanılı özel gereksinimli bireyler
- **Ekip (13 kişi):** Yürütücü: FATMA TARAKÇI, Uzman: MİRAÇ BAKKALOĞLU, Eğitmen: AYSEL ÖZDEN, Eğitmen: AYŞE KALYON GÜNTÜRK, Uzman: DERYA KAYA USTA, Eğitmen: ARZU CİHAN (+7 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Projenin temel amacı, hafif düzey zihinsel yetersizliği bulunan ilkokul öğrencilerinin dijital yetkinliklerini günlük yaşam becerileri temelli etkinlikler aracılığıyla geliştirmektir. Proje, öğrencilerin dijital araçları güvenli, amaçlı ve işlevsel biçimde kullanabilmelerini desteklerken; bağımsız yaşam, sosyal uyum, problem çözme ve yaratıcı düşünme becerilerini güçlendirmeyi hedeflemektedir. Proje, 2025 2026 eğitim-öğretim yılında Rize ili ilkokul düzeyinde öğrenim gören ve hafif düzey zihinsel yetersizliği bulunan 15 özel gereksinimli öğrenci ile gerçekleştirilecektir. Hedef kitle, Rehberlik ve Araştırma Merkezleri (RAM) rehberliğinde belirlenen 15 asil ve 5 yedek öğrenci arasından seçilecektir. Uygulamalar, Rize ilinde Yenilikçi Sınıf (Future Classroom Lab -FCL) altyapısına sahip Kaptan Ahmet Erdoğan Anadolu İmam Hatip Lisesinde yürütülecektir. 5 gün sürecek 8 etkileşimli atölyelerin bazılarında aile katılımı ve bilim merkezi ziyareti sağlanarak öğrenmenin okul dışına taşınması ve öğrenme çıktılarının sürdürülebilirliği desteklenecektir. Proje, Yenilikçi Sınıflar yaklaşımı doğrultusunda etkileşim, iş birliği, araştırma, üretim, geliştirme ve sunum basamaklarını içeren bütüncül bir öğrenme modeliyle uygulanacaktır. Proje kapsamında gerçekleştirilecek atölyelerdeki yaşam becerileri; öz bakım, sosyal iletişim, çevre farkındalığı, sağlıklı yaşam ve dijital okuryazarlık temaları etrafında yapılandırılmıştır. Atölyelerde gerçekleştirilecek etkinlikler; STEAM yaklaşımı, biyomimikri temelli tasarım çalışmaları, geri dönüşüm ve sürdürülebilirlik uygulamaları, Makey Makey, yapay zekâ destekli dijital hikâyeleştirme, dijital web araçları, artırılmış gerçeklik ve 3B yazıcı destekli üretim etkinlikleri ile zenginleştirilmiştir. Ölçme ve değerlendirme sürecinde yarı yapılandırılmış gözlem formları ile ön ve son değerlendirme, performans değerlendirmeleri, saha notları, veli odak grup görüşmeleri ve emoji destekli öz değerlendirme yöntemleri kullanılacaktır. Proje sonucunda, hafif düzey zihinsel yetersizliği bulunan ilkokul öğrencilerinin dijital araçları günlük yaşamlarında daha güvenli, işlevsel ve amaçlı kullanabilmeleri beklenmektedir. Öğrencilerin dijital yetkinliklerinin yanı sıra bağımsız yaşam, problem çözme ve sosyal uyum becerilerinde gelişim sağlanacağı öngörülmektedir. Proje sürecinde geliştirilen atölye tasarımları ve öğrenme materyalleri; öğretmenler, veliler ve özel eğitim alanında çalışan Uzmanlar için uygulanabilir bir model sunacaktır. Proje çıktılarının dijital ortamlarda ve kurumsal kanallar aracılığıyla paylaşılmasıyla, kapsayıcı ve teknoloji temelli iyi uygulamaların yaygınlaştırılması hedeflenmektedir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B261): https://4000.tubitak.gov.tr/4008/126b261
  - [Proje Web Sitesi] Proje Web / Kaynak Bağlantısı: https://www.instagram.com/yasamdandijitale.4008?stkn=aTdsaW1sbmxmYzE%3D&utm_source=qr
  - [Haber / Duyuru] Basın / Proje Bağlantısı: https://kaptanahmeterdoganaihl.meb.k12.tr/icerikler/tubitak4008projemizbasariylatamamlandi_17725685.html
  - [Haber / Duyuru] Basın / Proje Bağlantısı: https://www.haberetanik.com/haber/tubitak-4008-projesi-basariyla-tamamlandi-180194.html
  - [Haber / Duyuru] Basın / Proje Bağlantısı: https://www.caytvhaber.com/rize/rizede-tubitak-4008-projesi-tamamlandi-ogrenciler-5-gun-boyunca-uretti-kesfetti-74580h
  - [Haber / Duyuru] Basın / Proje Bağlantısı: https://kafkasyahaber.com/tubitak-4008-projesi-basariyla-tamamlandi/
  - [Haber / Duyuru] Basın / Proje Bağlantısı: https://www.manset53.com/mobil/haber/tubitak-4008-projesi-basariyla-tamamlandi-5337.html

#### T4008-273 | `126B291` — Sinirlarin Ötesinde Havacilik Ve Uzay Keşfi

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** KÜBRA ŞAHİN TOPÇU — PENDİK BİLİM VE SANAT MERKEZİ
- **Kurum Türü (oto):** BİLSEM
- **İl / Bölge (oto):** İstanbul / Marmara
- **Etkinlik Tarihleri (Resmî Kart):** 15.06.2026 – 19.06.2026
- **İl (Resmî Kart Alanı):** İSTANBUL
- **Resmî Hedef Kitle (Kart):** İşitme yetersizliği tanılı özel gereksinimli bireyler
- **Ekip (17 kişi):** Yürütücü: KÜBRA ŞAHİN TOPÇU, Uzman: GÜLŞAH GÜĞÜL, Uzman: EVREN ÖZŞAHİN, Eğitmen: NEZİH MUHAMMED ŞENSOY, Eğitmen: ÖZGE ERİNÇ ŞİMŞEK, Eğitmen: SÜLEYMAN SEREN (+11 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Sanat, Drama, Tiyatro & Kültürel Miras | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** İşitme Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** STEM/STEAM, Deney & Mühendislik Tasarımı | Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal | Yaratıcı Drama, Tiyatro, Sanat & Masal
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Havacılık ve uzay, gün geçtikçe genişleyen, heyecan veren ve stratejik öneme sahip çalışma alanlarıdır. Ülkemizde, işitme engelli bireylere havacılık ve uzay alanında bu heyecan verici dünyayı tanıtmak büyük önem taşımaktadır. İşitme engelli bireyler için havacılık ve uzayla ilgili yeterince çalışma bulunmamaktadır. Bu projenin temel amacı, İşitme yetersizliği olan bireylerin havacılık ve uzay bilimlerine yönelik temel kavramları deneyim temelli etkinliklerle tanımalarını sağlamak, bu alanlardaki meslekler hakkında farkındalık kazandırmak ve bilimsel ilgilerini artırmaktır. Proje kapsamında; ülkemizdeki havacılık faaliyetlerinin tanıtılması, model uçak atölyesi, İstanbul Hava Kuvvetleri Müzesi gezisi, uzay temalı etkinliklerin ( astronot kıyafeti tasarlama, güneş sitemi tasarlanması, yıldızlar tanıyalım, Bursa GUHEM gezisi,) gerçekleştirilmesi planlanmaktadır. Projenin hedef kitlesi: İstanbul ilinde yaşayan 10-13 yaş aralığındaki işitme engelli bireyler oluşturmaktadır. Bu yaş grubunun fen bilimleri bireyselleştirilmiş eğitim planı incelendiğinde uzay ile ilgili kazanımlar bulunmaktadır. Bu sebeple havacılık ve uzay ile ilgili etkinliklerden daha iyi verim alacağı düşünülmektedir. Yöntem ve sonuç: Proje, işitme engelli bireylerin öğrenme özellikleri dikkate alınarak görsel, uygulamalı ve deneyim temelli yöntemlerle yürütülecektir. Etkinliklerin etkililiği; kavramsal kazanımları ölçmek amacıyla bilgi testi, süreç odaklı rubrikler, ürün değerlendirmeleri ve görüşme formlarıyla izlenecektir. Duyuşsal tepkiler ve bilimsel farkındalık, günlükler ve anketlerle değerlendirilecektir. Proje sonunda katılımcıların havacılık ve uzay alanlarına yönelik bilgi, ilgi ve özgüvenlerinin artması beklenmektedir. Projenin beklenen etkisi: İşitme engelli bireylerin havacılık ve uzay alanlarındaki bilgi düzeyini arttırarak, bu alandaki meslek dallarını öğrenmelerini sağlamak ve proje tamamlandıktan sonra edindikleri bilgileri topluma örnek oluşturmak ve katılımcıların sosyal etkileşimde bulunmalarını teşvik etmektir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B291): https://4000.tubitak.gov.tr/4008/126b291

#### T4008-274 | `126B341` — Bilimle Mümkün

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** MUSTAFA SAİD ÇAKALLI — ŞAHİNBEY BELEDİYESİ - GAZİANTEP
- **Kurum Türü (oto):** Belediye
- **İl / Bölge (oto):** Gaziantep / Güneydoğu Anadolu
- **Etkinlik Tarihleri (Resmî Kart):** 26.05.2026 – 29.05.2026
- **İl (Resmî Kart Alanı):** GAZİANTEP
- **Resmî Hedef Kitle (Kart):** Fiziksel yetersizlik tanılı özel gereksinimli bireyler
- **Ekip (9 kişi):** Yürütücü: MUSTAFA SAİD ÇAKALLI, Eğitmen: MEHMET ALİ ÖZŞANLI, Eğitmen: MEHTAP YAŞAR, Eğitmen: CANSU NACAROĞLU, Eğitmen: SULTAN ÖZKAN, Eğitmen: DENİZ BOZKURT DEMİR (+3 kişi daha)
- **Resmî Çağrı Alanı (oto):** Doğa Bilimleri
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Fiziksel Yetersizlik *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** STEM/STEAM, Deney & Mühendislik Tasarımı
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Bu proje, alt ekstremite kısıtlılığı bulunan fiziksel engelli ortaokul ve lise düzeyindeki öğrencilerin bilimsel öğrenme süreçlerine aktif, eşit ve sürdürülebilir biçimde katılımını sağlamak amacıyla tasarlanmıştır. Proje, Bilim Şahinbey bünyesinde erişilebilir öğrenme ilkeleri doğrultusunda yapılandırılmış uygulamalı atölyeler aracılığıyla yürütülecek; katılımcıların fiziksel gereksinimleri gözetilerek düzenlenen öğrenme ortamlarında bilimi yalnızca izleyen değil, doğrudan deneyimleyen bireyler olmaları hedeflenecektir. Planlanan etkinlikler; öğrencilerin problem çözme, gözlem yapma, neden?sonuç ilişkisi kurma ve üretme becerilerini destekleyen, dokunsal ve etkileşim temelli yöntemler üzerine kuruludur. Süreç boyunca öğrencilerin bireysel hızları, fiziksel kapasiteleri ve öğrenme stilleri dikkate alınarak esnek ve kapsayıcı bir uygulama yaklaşımı benimsenmektedir. Bu sayede öğrencilerin bilimsel süreçlere katılım konusunda özgüven kazanmaları, akademik motivasyonlarının artması ve bilimle kurdukları ilişkinin kalıcı hâle gelmesi beklenmektedir. Proje yalnızca bilişsel kazanımlarla sınırlı kalmayıp, katılımcıların sosyal etkileşimlerini güçlendirmeyi, akranlarıyla birlikte üretme deneyimi yaşamalarını ve kendilerini bilimsel ortamlarda ifade edebilmelerini de amaçlamaktadır. Ayrıca proje kapsamında, öğrencilere ilham verecek bir söyleşi programı düzenlenerek, benzer engel durumlarına sahip ya da farklı engel gruplarından başarılı bireylerin deneyimlerinin paylaşılması yoluyla öğrencilerin bilimsel ve toplumsal hayata dair farkındalıklarının güçlendirilmesi hedeflenmektedir. Bu yönüyle proje, aileler ve toplum nezdinde de özel gereksinimli bireylerin bilimsel etkinliklere katılımına yönelik farkındalık oluşturarak, bilim merkezlerinde erişilebilir ve kapsayıcı uygulamaların yaygınlaşmasına katkı sunan örnek bir bilim eğitimi modeli ortaya koymayı amaçlamaktadır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B341): https://4000.tubitak.gov.tr/4008/126b341

#### T4008-275 | `126B459` — "Bilimi Hisset: Özel Gereksinimli Bireyler İçin Eğlenceli Fen Bilimleri Etkinlikleri"

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** GAMZE AKKAYA — İNÖNÜ Ü. EĞİTİM F. ÖZEL EĞİTİM ÖĞRETMENLİĞİ B.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Malatya / Doğu Anadolu
- **Etkinlik Tarihleri (Resmî Kart):** 29.09.2026 – 02.10.2026
- **İl (Resmî Kart Alanı):** MALATYA
- **Resmî Hedef Kitle (Kart):** Zihin yetersizliği tanılı özel gereksinimli bireyler
- **Ekip (12 kişi):** Yürütücü: GAMZE AKKAYA, Uzman: ABDULLAH ERHAN AKKAYA, Uzman: ARZU TANRIVERDİ, Eğitmen: FATİH BULUT, Eğitmen: TURGAY SEÇKİN, Eğitmen: AHMET GÜLTEK (+6 kişi daha)
- **Resmî Çağrı Alanı (oto):** Doğa Bilimleri
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Öğretmen, Aile/Vasi & Akran Ekosistemi | Afet, Koruyucu Güvenlik, Mahremiyet & Dijital Güvenlik
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** STEM/STEAM, Deney & Mühendislik Tasarımı
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Bu proje, hafif düzey zihinsel yetersizlik yaşayan 40 ortaokul öğrencisinin fen bilimleri alanındaki öğrenme deneyimlerini zenginleştirerek bilimsel süreçlere etkin katılımlarını desteklemeyi ve bilim okuryazarlıklarını artırmayı amaçlamaktadır. Proje, 2023 Kahramanmaraş merkezli depremlerden doğrudan etkilenen Malatya ilinde yürütülmekte olup, deprem sonrası süreçte eğitim ortamları ve öğrenme motivasyonu olumsuz etkilenen özel gereksinimli öğrencilerin bilimle yeniden bağ kurmalarını desteklemeyi hedeflemektedir. TÜBİTAK 4008 Bilim ve Toplum Destekleme Programı?nın; özel gereksinimli bireylerin bilimsel bilgiye erişimini artırma, bilimi toplumun tüm kesimleri için ulaşılabilir kılma ve kapsayıcı bilim eğitimi uygulamalarını yaygınlaştırma hedefleri doğrultusunda tasarlanan proje, fen bilimlerini öğrenciler için somut, anlaşılır ve deneyim temelli bir öğrenme alanına dönüştürmeyi amaçlamaktadır. Bu yönüyle proje, deprem bölgesinde yaşayan öğrenciler için bilimi aynı zamanda destekleyici ve motive edici bir öğrenme aracı olarak ele almaktadır. Proje kapsamında öğrencilerin bilimsel süreç becerilerinin (gözlem yapma, tahmin etme, sınıflama ve neden?sonuç ilişkisi kurma) geliştirilmesi, özgüvenlerinin desteklenmesi ve fen bilimlerine yönelik olumlu tutum kazanmaları hedeflenmektedir. Öğrenme süreci, eğlenceli, erişilebilir ve katılımcı bir yapıda kurgulanmıştır. Yöntem: Proje süresince tanışma etkinlikleri ile başlayan; kimya, biyoloji ve fizik alanlarında deney temelli uygulamaları içeren dört günlük bir etkinlik programı uygulanacaktır. Etkinlikler, katılımcıların bilişsel ve algısal düzeylerine uygun olarak sadeleştirilmiş, görsel ve dokunsal materyallerle desteklenmiş ve yapılandırılmış öğretim ilkelerine göre tasarlanmıştır. Süreç boyunca rehber öğretmenler ve Eğitmen-ler tarafından sistematik gözlemler gerçekleştirilecektir. Beklenen Çıktılar: Proje sonucunda, depremden etkilenen hafif düzey zihinsel yetersizlik yaşayan 40 öğrencinin fen bilimlerine yönelik farkındalıklarının artması, bilimsel süreç becerilerinin güçlenmesi ve bilime karşı olumlu tutum geliştirmeleri beklenmektedir. Ayrıca proje çıktılarının, deprem bölgesindeki özel gereksinimli bireylere yönelik uygulanabilir ve örnek teşkil edebilecek kapsayıcı bilim eğitimi modellerine katkı sağlaması hedeflenmektedir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B459): https://4000.tubitak.gov.tr/4008/126b459

#### T4008-276 | `126B494` — Su Kadar Özel Öğrencilerin Su Okuryazarliği-2

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** ŞAHİKA YILDIZ KAPŞIR — ANTALYA İL MİLLİ EĞİTİM MÜDÜRLÜĞÜ
- **Kurum Türü (oto):** MEB (İl/İlçe MEM)
- **İl / Bölge (oto):** Antalya / Akdeniz
- **Etkinlik Tarihleri (Resmî Kart):** 05.10.2026 – 13.10.2026
- **İl (Resmî Kart Alanı):** ANTALYA
- **Resmî Hedef Kitle (Kart):** Öğrenme güçlüğü tanılı özel gereksinimli bireyler
- **Ekip (13 kişi):** Yürütücü: ŞAHİKA YILDIZ KAPŞIR, Uzman: HANİFE CAN ŞEN, Uzman: YAVUZ ERHAN KANPOLAT, Uzman: FATMA ZEYNEP ŞERAN, Eğitmen: FİGEN ERTUĞRUL, Eğitmen: GÜLER DOĞRAYICI (+7 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Özel Öğrenme Güçlüğü (ÖÖG) *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Bu projenin amacı öğrenme güçlüğü olan öğrencilere su okuryazarlığını kazandırmak, temel bilimsel süreç becerilerini geliştirmektir. Etkinlik sürecinde yapılacak grup çalışmalarında farklı okullardan gelen öğrencilerin birbiri ile tanışması, grup çalışması yaparak etkinliklere katılımı ile sosyal becerilerin gelişmesini sağlamak projenin amaçları arasında yer almaktadır. Projenin kapsamı öğrenme güçlüğü, su bilgisi, su kaynakları bilgisi, su kullanım bilgisi, su sorunları bilgisi ile öğrendiği bilgileri davranışlarına yansıtma başlıklarından oluşan su okuryazarlığı ve temel bilimsel süreç becerilerinden oluşmaktadır. 3 farklı okuldan 5. ve 6. sınıfta öğrenim gören öğrenme güçlüğü olan 15 öğrenci ve bu öğrencilere refakat edecek olan 3 öğretmen projede yer alacaktır. Projenin amaçlarına uygun öğrencilerin aktif katılımlarını sağlayacak 15 etkinlik hazırlanmış ve 2 adet gezi planı oluşturulmuştur. Ayrıca öğrencilerin katıldıkları ilk gün birbirleri ve proje ekibi ile tanışabilmeleri için tanışma etkinliği planlanmıştır. Etkinlik aralarında öğrencilerle oynanabilecek su konusunda iki oyun hazırlanmıştır. Öğrencilerin su okuryazarlığını değerlendirebilmek amacıyla yarı yapılandırılmış görüşme soruları ile resim çizimleri kullanılacaktır. Temel bilimsel süreç becerilerini değerlendirmek için Başdağ (2006) tarafından Türkçe?ye uyarlanan ?Bilimsel Süreç Değerlendirme? testinde yer alan temel bilimsel süreç becerilerini ölçen 22 sorunun kullanılmasına karar verilmiştir. Öğrencilerin su okuryazarlığı, temel bilimsel süreç becerileri ile sosyal becerilerinde yaşanan gelişimleri değerlendirmek için öğrencilere refakat eden öğretmenlerle yarı yapılandırılmış görüşmeler gerçekleştirilecektir. Hazırlanan veri toplama araçları önce ön test olarak uygulanacak, etkinlik uygulamaları tamamlandıktan sonra son test olarak tekrar kullanılacaktır. Görüşme verilerinde betimsel analiz ve çizim verilerinde içerik analizi, temel bilimsel süreç becerileri sorularından alınan verilerin analizinde uygun istatistik yöntemlerinden birisi ve ön test ve son testte doğru cevap sayılarının karşılaştırılmasından yararlanılacaktır. Projenin sonucunda öğrenme güçlüğü olan öğrencilerin su okuryazarı olmaları, temel bilimsel süreç becerilerini kazanması ve sosyal becerilerinin gelişimine katkı sağlaması beklenmektedir. Ayrıca gerçekleştirilecek olan yaygınlaştırma çalışmalarıyla öğrenme güçlüğü olan öğrencilerin bilimsel etkinliklere katılımı, suyun önemi ve su okuryazarlığına yönelik toplumsal farkındalık oluşturması beklenmektedir. Beklenen çıktılar bu alanda araştırma yapmak isteyenlere fikir oluşturacaktır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B494): https://4000.tubitak.gov.tr/4008/126b494

#### T4008-277 | `126B511` — Akyazı Kapsayıcı Bilim Ve Sosyal Uyum Projesi

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** VEYSEL BİLAL ARSLANKARA — SAKARYA AKYAZI İLÇE MİLLİ EĞİTİM MÜDÜRLÜĞÜ
- **Kurum Türü (oto):** MEB (İl/İlçe MEM)
- **İl / Bölge (oto):** Sakarya / Marmara
- **Etkinlik Tarihleri (Resmî Kart):** 15.06.2026 – 19.06.2026
- **İl (Resmî Kart Alanı):** SAKARYA
- **Resmî Hedef Kitle (Kart):** Hafif Düzey Zihin yetersizliği tanılı Ortaokul Kaynaştırma Öğrencileri
- **Ekip (30 kişi):** Yürütücü: VEYSEL BİLAL ARSLANKARA, Uzman: MURAT ALİ DEMİRCİ, Eğitmen: HASAN ŞENLENMİŞ, Eğitmen: BÜŞRA ŞAHİNTAŞ DEMİRCİ, Eğitmen: ESRA BAŞ, Eğitmen: FATİH BOYA (+24 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Sanat, Drama, Tiyatro & Kültürel Miras | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Öğretmen, Aile/Vasi & Akran Ekosistemi | Sağlık, Rehabilitasyon, Beslenme & Spor
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | Yaratıcı Drama, Tiyatro, Sanat & Masal | Klinik / Terapötik Müdahale & Spor/Hareket
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Bu proje, Akyazı ilçesinin kırsal bölgelerinde öğrenim gören, hafif düzey zihinsel yetersizliği bulunan ve ortaokul düzeyinde öğrenimine devam eden kaynaştırma öğrencilerinin bilimsel, teknolojik, sosyal-duygusal ve sanatsal gelişimlerini desteklemeyi amaçlamaktadır. Özel gereksinimli öğrencilerin bilim, sanat ve sosyal etkinliklere katılımda yaşadıkları sınırlılıklar dikkate alınarak hazırlanan proje kapsamında; bilim, teknoloji/maker, tasarım-sanat, doğa-spor ve bağımsız yaşam becerileri olmak üzere beş farklı öğrenme alanı bir araya getirilmiştir. Bu alanlar, özel eğitime uyarlanmış bir bilim okulu modeli çerçevesinde, disiplinler arası bir anlayışla ele alınmıştır. Bu yönüyle proje, ilçede bu öğrenci grubuna yönelik bilim okulu yaklaşımının uygulanacağı ilk örneklerden biri olma özelliği taşımaktadır. Planlanan etkinlikler; öğrencilerin gelişim özellikleri, bireysel farklılıkları ve öğrenme hızları göz önünde bulundurularak uygulamalı, etkileşimli ve çoklu duyusal öğrenme süreçleri şeklinde tasarlanmıştır. Günlük yaşamla ilişkilendirilen etkinliklerle öğrencilerin öğrenme sürecine aktif katılım göstermeleri hedeflenmiştir. Projenin hedef kitlesini, belirlenen ölçütler doğrultusunda seçilecek toplam 20 özel gereksinimli öğrenci oluşturmaktadır. Proje, Akyazı İlçe Millî Eğitim Müdürlüğü koordinasyonunda yürütülecek; Akyazı Belediyesi tarafından lojistik destek sağlanacak, Akyazı İlçe Gençlik ve Spor Müdürlüğü ise mekân ve Eğitmen- desteği sunacaktır. Programın 15?19 Haziran 2026 tarihleri arasında, beş gün süreyle uygulanması planlanmaktadır. Proje sürecinde öğrencilerin merak duygularının desteklenmesi, bilimsel süreçleri deneyimlemeleri, problem çözme, dikkat, iletişim ve iş birliği becerilerinin geliştirilmesi amaçlanmaktadır. Bununla birlikte öğrencilerin sosyal uyumlarının ve özgüvenlerinin güçlendirilmesi de proje hedefleri arasında yer almaktadır. Proje sonunda elde edilen kazanımlar; bilime yönelik tutum, sosyal uyum ve etkinliklere katılım gibi göstergeler üzerinden uyarlanmış ölçme araçları kullanılarak değerlendirilecek ve raporlanacaktır. Elde edilen sonuçlar paydaş kurumlarla paylaşılacak; proje, benzer öğrenci profillerine yönelik uygulanabilir bir kapsayıcı bilim eğitimi örneği olarak yaygınlaştırılacaktır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B511): https://4000.tubitak.gov.tr/4008/126b511
  - [Haber / Duyuru] Proje Web / Kaynak Bağlantısı: https://www.bizimakyazi.com/haber/akyazida-tubitak-destekli-kapsayici-bilim-ve-sosyal-uyum-etkinligi-12894.html
  - [Haber / Duyuru] Proje Web / Kaynak Bağlantısı: https://www.akyazihalkinsesi.com/haber/tubitak-destekli-akyazi-kapsayici-bilim-ve-sosyal-uyum-projesi-tamamlandi-20062026-6678.html
  - [Proje Web Sitesi] https://www.instagram.com/p/DZxoMRtDeZa/: https://www.instagram.com/p/DZxoMRtDeZa/
  - [Proje Web Sitesi] Proje Web / Kaynak Bağlantısı: https://www.akyazihavadis.com/akyazi-kapsayici-bilim-ve-sosyal-uyum-projesi-basladi-196446.html
  - [Proje Web Sitesi] https://x.com/akyazimem/status/2067288508234907675: https://x.com/akyazimem/status/2067288508234907675
  - [Proje Web Sitesi] Proje Web / Kaynak Bağlantısı: https://www.akyazi.net/foto/28205005/tubitak-destekli-akyazi-kapsayici-bilim-ve-sosyal-uyum-projesi-tamamlandi

#### T4008-278 | `126B513` — "Kimseyi Görmedin Sen, Bizden Daha Özel-Ii"

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** MEMET TURAÇ — ELBİSTAN BİLİM VE SANAT MERKEZİ
- **Kurum Türü (oto):** BİLSEM
- **İl / Bölge (oto):** Kahramanmaraş / Akdeniz
- **Etkinlik Tarihleri (Resmî Kart):** 01.06.2026 – 05.06.2026
- **İl (Resmî Kart Alanı):** KAHRAMANMARAŞ
- **Resmî Hedef Kitle (Kart):** Otizm spektrum bozukluğu tanılı özel gereksinimli bireyler, Zihin yetersizliği tanılı özel gereksinimli bireyler
- **Ekip (19 kişi):** Yürütücü: MEMET TURAÇ, Uzman: SEDA KARAYAZI ÖZSAYIN, Uzman: İSMAİL YELPAZE, Eğitmen: ÇAĞLAR KARA, Eğitmen: FARUK KISACA, Eğitmen: GONCA GÖZEL (+13 kişi daha)
- **Resmî Çağrı Alanı (oto):** Sosyal ve Beşeri Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Sanat, Drama, Tiyatro & Kültürel Miras | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği | Otizm Spektrum Bozukluğu (OSB) | Görme Yetersizliği *(Grup yapısı: Çoklu Engel Grubu (Paralel/Karma))*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Yaratıcı Drama, Tiyatro, Sanat & Masal
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Eğitim, toplumları dönüştüren ve çağdaş dünyada hak ettiği yeri kazandıran en kritik araçtır. Bu projenin temel amacı; otizm spektrum bozukluğu ve hafif düzey zihinsel yetersizlik tanılı bireylerin bilimsel merak duygularını uyandırmak, öz yeterliliklerini desteklemek ve bağımsız yaşam becerilerini geliştirerek sosyal içerme yoluyla toplumsal hayata aktif katılımlarını sağlamaktır. ?Her birey Özeldir? vizyonuyla hareket eden proje; bireysel farklılıkların birer engel değil, toplumsal zenginlik olarak görülmesini sağlamayı ve özel gereksinimli bireylerin gizil potansiyellerini açığa çıkararak toplumdaki farkındalık düzeyini en üst seviyeye taşımayı hedeflemektedir. Proje, 20?24 Nisan 2026 tarihleri arasında, bölgemizdeki özel eğitim okullarında öğrenim gören 12 otizm ve 12 hafif düzey zihinsel yetersizlik tanılı 24 öğrenci ile onların velileri ve öğretmenlerinden oluşan geniş bir paydaş grubunu kapsamaktadır. Proje içeriği; bilim-teknoloji (Yapay Zeka, Makey Makey, Kahoot), geleneksel ve modern sanatlar (Ebru, Seramik, Vantrolog), matematik ve ekolojik farkındalık (Böcek Oteli, Geri Dönüşüm, Çarktan Matematiğe) gibi çok disiplinli bir yelpazeye yayılmıştır. Özellikle bölgemizin deprem gerçeği göz önüne alınarak; özel gereksinimli bireylere, ailelerine ve eğitimcilere yönelik hazırlanan "yaparak-yaşayarak öğrenme" temelli uygulamalı afet eğitimi ve psikoeğitim çalışmaları projenin özgün ve öncelikli kapsamını oluşturmaktadır. Ayrıca "Kadrajımda Doğa" ve "Özel Öğrenciler İçin Oryantiring" gibi etkinliklerle sosyal alan entegrasyonu sağlanacaktır. Çalışma, nitel araştırma yöntemlerinden fenomenolojik (olgu bilim) desenle tasarlanmıştır. Katılımcılar, amaçlı örnekleme yöntemiyle belirlenecek; veriler yarı yapılandırılmış görüşme formları, odak grup görüşmeleri ve yapılandırılmış gözlemler aracılığıyla toplanarak içerik analizine tabi tutulacaktır. Tüm etkinlikler; oyun temelli öğrenme ve aktif katılım prensiplerine dayalı olarak yürütülecektir. Proje sonucunda; öğrencilerin bağımsız yaşam ve öz bakım becerilerinde akademik ve sosyal anlamda gelişim sağlanması, kendilerini ifade etme düzeylerinin artması ve toplumsal uyumlarının güçlenmesi beklenmektedir. Velilerin ve eğitimcilerin özel bireylere yaklaşım konusundaki bilinç düzeylerinin yükselmesi, toplumun ise "özel bireylerin önündeki engelleri kaldırma" motivasyonunun artması temel çıktılardandır. Elde edilen veriler ve proje sonuçları, ülkemizdeki tüm paydaşlarla paylaşılacak ve kapsayıcı eğitim modeline yönelik özgün bir uygulama örneği teşkil edecektir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B513): https://4000.tubitak.gov.tr/4008/126b513

#### T4008-279 | `126B558` — Bilim Seninle Özel

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** MEHMET EMİN ÖZTÜRK — ERCİYES Ü. EĞİTİM F. ÖZEL EĞİTİM B.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Kayseri / İç Anadolu
- **Etkinlik Tarihleri (Resmî Kart):** 16.11.2026 – 20.11.2026
- **İl (Resmî Kart Alanı):** KAYSERİ
- **Resmî Hedef Kitle (Kart):** Otizm spektrum bozukluğu tanılı özel gereksinimli bireyler
- **Ekip (25 kişi):** Yürütücü: MEHMET EMİN ÖZTÜRK, Uzman: HATİCE KÜBRA KOÇAK, Uzman: ASLI SAYLAN KIRMIZIGÜL, Uzman: ERKAN KARAMAN, Uzman: LÜTFİYE AYDIN, Eğitmen: GÜZİDENUR YOLCU (+19 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Otizm Spektrum Bozukluğu (OSB) *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Otizm spektrum bozukluğu (OSB), nörolojik kökenli bir gelişim bozukluğu olarak tanımlanmaktadır ve sosyal etkileşim, iletişim ve davranışlarda belirgin zorluklarla karakterizedir. OSB olan bireylerin eğitiminde uygun iletişim becerilerinin desteklenmesi önemli bir müdahale alanıdır. İletişim becerilerinin sadece okuldaki bir derste değil okul dışındaki ortamlarda da desteklenmesi uygulamaların etkililiğini ve verimliliğini arttırmaktadır. Dolayısıyla bilimsel verilerle desteklenen nitelikli örneklerin uygulanması ve yaygınlaştırılması OSB olan bireylerle çalışan uygulamacılar için farkındalık kazandıracak ve birçok uygulamanın önünü açacaktır. Projenin amacı, OSB olan bireylerin bilimsel olguları fark etmeleri sağlanarak, merak duygularını, araştırma, sorgulama ve öğrenme isteklerini uyandırarak iletişim becerilerini geliştirmelerine katkı sağlamaktır. Bu amaç doğrultusunda özel eğitim, tıp, eczacılık, sanat, robotik ve fen bilimleri gibi farklı disiplinlerde iletişim becerilerini kazandırmaya yönelik atölye çalışmaları planlanmıştır. Planlanan atölyeler, MEB Öğretim programında yer alan öğrenme alanları dikkate alınarak hazırlanmıştır. Projenin kapsamı, MEB iletişim becerilerini; İstek Bildirme, Yönergelere Uyma, Taklit, Görsel Performans, Alıcı Dil, Ekolali, Adlandırma, Söz-İçi, Sözlü Etkileşim Başlatma ve Karşılıklı Sohbet Etme ve Alternatif Destekleyici İletişim Becerileri (ADİB) olmak üzere 9 ana başlıkta tanımlamıştır. Projede belirlenen kapsam doğrultusunda dokuz hedef belirlenmiştir. Her bir hedef iletişim alt becerilerini geliştirmeye yöneliktir. Bu hedefler doğrultusunda beş gün süren bir etkinlik planı yapılmıştır. Proje süresince dokuz hedefe yönelik 20 farklı etkinlik planlanmıştır. Proje kapsamındaki tüm etkinliklerde sağlık personeli yer alacaktır. Projenin hedef kitlesi, 5., 6. ve 7. sınıflarda öğrenim gören 12 OSB olan öğrenciden oluşmaktadır. Her bir öğrenci bir velisiyle katılım sağlayacaktır. Proje kabul edildikten sonra öğrenci seçimi gerçekleştirilecektir. Katılımcıların iletişim becerilerini geliştirmek için hazırlanan projenin 1 Haziran- 5 Haziran 2025 tarihleri arasında uygulanması planlanmaktadır. Uygulamaların Kayseri ilinde Kayseri Bilim Merkezinde yapılacaktır. Proje süresince her bir etkinlik için kontrol listesi oluşturulacak ve proje Uzman-ları tarafından değerlendirme yapılacaktır. Proje sonunda yarı yapılandırılmış görüşme formundan elde edilen veriler içerik analizi ile analiz edilecektir. Bu süreçte görüşmeler yazıya dökülecek, kodlar ve temalar elde edilecektir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B558): https://4000.tubitak.gov.tr/4008/126b558

#### T4008-280 | `126B563` — Güneşin Çocukları: Aydın'In Işığında Duyusal Gelişim

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** DÜNDAR KORKMAZ — AYDIN KUŞADASI İLÇE MİLLİ EĞİTİM MÜDÜRLÜĞÜ
- **Kurum Türü (oto):** MEB (İl/İlçe MEM)
- **İl / Bölge (oto):** Aydın / Ege
- **Etkinlik Tarihleri (Resmî Kart):** 05.10.2026 – 30.10.2026
- **İl (Resmî Kart Alanı):** AYDIN
- **Resmî Hedef Kitle (Kart):** Otizm spektrum bozukluğu tanılı özel gereksinimli bireyler
- **Ekip (18 kişi):** Yürütücü: DÜNDAR KORKMAZ, Uzman: YELİZ BOLLUK KORKMAZ, Uzman: CEYHUN SERVİ, Eğitmen: OKAY ÖZDEMİR, Eğitmen: NEVROZ KAHRIMAN, Eğitmen: BERNA YILDIRIM (+12 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Sanat, Drama, Tiyatro & Kültürel Miras | Sağlık, Rehabilitasyon, Beslenme & Spor
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Otizm Spektrum Bozukluğu (OSB) *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Doğa Gözlemi, Ekoterapi & Saha Gezisi | STEM/STEAM, Deney & Mühendislik Tasarımı | Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Bu projenin amacı, Aydın ili Kuşadası ilçesinde yaşayan 8-12 yaş aralığındaki hafif düzey otizmli öğrencilerin dokunsal, işitsel, görsel, proprioseptif, vestibüler, koku-tat ve motor planlama alanlarındaki duyusal gelişimlerini desteklerken, aynı zamanda Aydın'ın tarihî, kültürel ve doğal özelliklerini çok duyulu deneyimler yoluyla tanımalarını sağlamaktır. Proje, öğrencilerin duyusal tepkilerini dengelemeleri, çevresel uyaranlara uyumlarını artırmaları ve yaşadıkları çevreyle güçlü, anlamlı bağlar kurmalarını hedeflemektedir. Çalışma grubunu, Kuşadası'nda yaşayan RAM ve sağlık kuruluşları tarafından hafif düzey otizm tanısı doğrulanmış, cinsiyet açısından dengeli seçilmiş 12 öğrenci oluşturmaktadır. Katılımcılar, duyusal uyaranlara temel düzeyde uyum gösterebilen, basit yönergeleri takip edebilen ve kısa süreli grup etkileşimlerine katılabilen öğrenciler arasından seçilecektir. Proje kapsamında dans, müzik, seramik, spor, mutfak, tarım, yaratıcı drama, resim, dokuma, baskı, keçe yapımı, karikatür, heykel yapımı ve bilim/deney atölyeleri Aydın temalı içeriklerle yapılandırılacaktır. Projede Otizmli Çocuklar İçin Duyusal Değerlendirme Formu, ön test-son test olarak uygulanacak; buna ek olarak Yaşanılan Çevreye Yönelik Farkındalık Gözlem Kontrol Listesi, Etkinlik Katılım Gözlem Formu ve yarı yapılandırılmış görüşmeler kullanılacaktır. Nicel veriler SPSS ile, nitel veriler içerik analiziyle değerlendirilecektir. Proje sonrasında çevrim içi öğretmen semineri, bilimsel kongrede sözlü bildiri ve dijital platformlar aracılığıyla yaygınlaştırma yapılacaktır. Beklenen sonuç; öğrencilerin duyusal tepkilerinde, çevre farkındalıklarında ve etkinliklere katılım düzeylerinde anlamlı gelişme sağlanması ve bu modelin sahada çalışan öğretmenler için uygulanabilir bir örnek oluşturmasıdır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B563): https://4000.tubitak.gov.tr/4008/126b563

#### T4008-281 | `126B564` — Engelleri Aşan Öğrenme: Sınıf Dışı Eğitim Yolculuğu

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** LÜTFİYE GÜNEŞ EREZ — HAYRİYE KAYA ORTAOKULU
- **Kurum Türü (oto):** Özel Eğitim / Resmî Okul
- **İl / Bölge (oto):** Antalya / Akdeniz
- **Etkinlik Tarihleri (Resmî Kart):** 22.06.2026 – 01.07.2026
- **İl (Resmî Kart Alanı):** ANTALYA
- **Resmî Hedef Kitle (Kart):** Zihin yetersizliği tanılı özel gereksinimli bireyler
- **Resmî Anahtar Kelimeler (Kart):** özel eğitim, sınıf dışı öğrenme.
- **Ekip (8 kişi):** Yürütücü: LÜTFİYE GÜNEŞ EREZ, Uzman: MEHMET KÜÇÜK, Eğitmen: KEMAL SEVER, Eğitmen: TUBA KOÇ, Eğitmen: ARZU KÜÇÜK, Eğitmen: AYDIN ALTINTAŞ (+2 kişi daha)
- **Resmî Çağrı Alanı (oto):** Sosyal ve Beşeri Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Etkileşimli Uygulama Atölyesi
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Bu projenin temel amacı, hafif zihinsel yetersizlik tanısı almış ortaokul öğrencilerinin informal öğrenme ortamlarında aktif yaşam becerilerini geliştirmelerini sağlayarak, bu ortamlardaki bilimsel olgularla etkileşime girip meraklarını, araştırma ve öğrenme motivasyonlarını artırmaktır. Proje; öğrencilerin bilişsel, sosyal ve motor becerilerini geliştirmeyi amaçlayan yenilikçi öğretim tasarımları sunmayı ve eğitim alanındaki önemli bir boşluğu dolduracak olan "İnformal Öğrenme Uygulama Kılavuzu" nu hazırlamayı hedeflemektedir. Çalışma, özel eğitimde okul dışı öğrenme süreçlerinin planlanması, uygulanması ve değerlendirilmesi konularında metodolojik standartlar belirlemeyi amaçlamaktadır. Hedef kitlesini, Antalya'nın Kepez ilçe merkezindeki ortaokullarda eğitim gören ve hafif zihinsel öğrenme güçlüğü yaşayan 10 öğrenci oluşturmaktadır. Katılımcı seçiminde, bireysel iletişim becerileri, yönerge takip kapasitesi ve sosyal etkileşime açıklık gibi ölçütler esas alınmıştır. Proje, kapsam açısından bilim merkezleri, müzeler, doğa alanları ve ayrıca AVM'ler ile toplu ulaşım gibi kamusal mekanları da içeren geniş bir informal öğrenme ortamı bağlamına sahiptir. Metodolojik olarak, proje, özel eğitim pedagojisini (görsel destekler, somutlaştırma, basitleştirilmiş yönergeler) informal ortamlara entegre eden "Evrensel Tasarım İlkeleri" odaklı disiplinlerarası bir yaklaşım benimsemektedir. Uygulamadan önce, operasyonel riskleri azaltmak amacıyla bir pilot çalışma yapılacaktır. Projenin başarısı, bilişsel, duyuşsal ve psikomotor alanları kapsayan değerlendirme ölçekleri ile görsel destekli öğrenci öz-değerlendirme formlarıyla analiz edilecektir. Beklenen sonuçlar arasında, öğrencilerin bağımsız yaşam becerilerinin gelişmesi, toplumsal kapsayıcılığın artması ve özel eğitim öğretmenlerine okul dışı etkinlikleri yönetebilmeleri için somut ve bilimsel rehberlik sağlanması yer almaktadır. Bu alanla ilgili özgün yapısıyla proje, hem ulusal literatüre hem de Millî Eğitim Bakanlığı'nın kapsayıcı eğitim politikalarına katkıda bulunmayı amaçlamaktadır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B564): https://4000.tubitak.gov.tr/4008/126b564
  - [Proje Web Sitesi] https://www.instagram.com/p/DaXNHIWF3j3/?hl=tr&img_index=1: https://www.instagram.com/p/DaXNHIWF3j3/?hl=tr&img_index=1
  - [Proje Web Sitesi] https://www.instagram.com/p/DaBdlWRDlqs/?hl=tr&img_index=1: https://www.instagram.com/p/DaBdlWRDlqs/?hl=tr&img_index=1

#### T4008-282 | `126B568` — İki Kere Farklı Öğrenciler İçin Kapsayıcı Tasarım Atölyesi: Öğretmenden Sınıfa Zenginleştirilmiş Eğitim İçerikleri

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** MUSTAFA CANKARA — SARIYER BİLİM VE SANAT MERKEZİ
- **Kurum Türü (oto):** BİLSEM
- **İl / Bölge (oto):** İstanbul / Marmara
- **Etkinlik Tarihleri (Resmî Kart):** 02.11.2026 – 06.11.2026
- **İl (Resmî Kart Alanı):** İSTANBUL
- **Resmî Hedef Kitle (Kart):** Bir kurum veya kuruluşta çalışan kadrolu öğretmenler
- **Ekip (17 kişi):** Yürütücü: MUSTAFA CANKARA, Uzman: ERDİ KULBAŞ, Eğitmen: ÖZCAN DURMAZ, Eğitmen: MELİKE ÇETİNKAYA, Uzman: MACİD AYHAN MELEKOĞLU, Eğitmen: MAHMUT ÇİTİL (+11 kişi daha)
- **Resmî Çağrı Alanı (oto):** Sosyal ve Beşeri Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Sanat, Drama, Tiyatro & Kültürel Miras | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Otizm Spektrum Bozukluğu (OSB) | Özel Öğrenme Güçlüğü (ÖÖG) | DEHB *(Grup yapısı: Çoklu Engel Grubu (Paralel/Karma))*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Tipik Gelişen Akranlar / Kardeşler *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Yaratıcı Drama, Tiyatro, Sanat & Masal | Akran Aracılı / Tersine Kaynaştırma / Mentörlük
- **Seri (oto):** Yok
- **Benzerlik (oto):** Düşük (Genel Ekosistem)
- **Tam Resmî Özet (Kesintisiz):**
  > Proje Özeti Özel yetenekli çocuklar, akranlarına kıyasla bilişsel, yaratıcılık veya sanatsal alanlarda belirgin üstünlük gösteren bireylerdir. İki kere farklı çocuklar ise bir yandan üstün yetenek veya yüksek potansiyel gösterirken, diğer yandan komorbid şekilde öğrenme güçlüğü, dikkat eksikliği ve hiperaktivie bozukluğu, otizm spektrum gibi özel gereksinimlilik türleri de eşlik etmektedir. İki kere farklı çocuklar, üstün yetenekleriyle birlikte eş zamanlı bir öğrenmede zorluk veya gelişimsel farklılık göstermeleri nedeniyle, standart öğretim içeriklerinin bu öğrenci grubunun özgün gereksinimlerini karşılamada yetersiz kaldığı görülmektedir. Alanyazında, geleneksel öğretim yaklaşımlarının iki kere farklı öğrencilerin öğrenme ortamlarına uyum süreçlerini olumsuz etkilediği; bu durumun öğrenme süresinin uzamasına, motivasyonun azalmasına ve çeşitli sosyo-duygusal güçlüklerin ortaya çıkmasına zemin hazırladığı ifade edilmektedir (Assouline vd., 2015; Reis vd., 2014). Bu doğrultuda tasarlanan proje, öğretmenlerin iki kere farklı çocuklara ilişkin farkındalık düzeylerini artırmayı, bu alandaki bilgi ve uygulama eksikliklerini gidermeyi ve süreç sonunda söz konusu öğrencilerin gereksinimlerine uygun farklılaştırılmış ve zenginleştirilmiş öğretim uygulamalarını etkili biçimde hayata geçirebilmelerini sağlamayı amaçlamaktadır. İki kere farklı bireylerin gelişim özellikleri ile öğrenme güçlüğü ve otizm spektrum bozukluğu konularına ilişkin kuramsal ve uygulamalı bilgilendirmelerin ardından, bu bireylere yönelik disiplinler arası öğretim yaklaşımları, STEAM temelli uygulamalar ile içerik destekleme ve farklılaştırma çalışmaları gerçekleştirilecektir. Bu kapsamda planlanan etkinlikler, iki kere farklı bireylerin bilişsel, akademik ve sosyal-duygusal gereksinimlerini bütüncül bir bakış açısıyla ele almayı ve öğretim süreçlerini bireysel farklılıklar doğrultusunda yapılandırmayı amaçlamaktadır. Proje, İstanbul ilinde görev yapan ve sınıfında iki kere farklı öğrencisi bulunan sınıf öğretmenleri öncelikli olmak üzere; BİLSEM öğretmenlerini ve özel yetenekli öğrencilerle çalışan sınıf öğretmenlerini kapsamaktadır. Projenin, 16-20 Kasım 2026 tarihleri arasında beş iş günü süresince, Boğaziçi, İstanbul Cerrahpaşa, Gazi, Sinop, Niğde Ömer Halisdemir, Biruni Üniversitelerinden ve Bilim ve Sanat Merkezlerinden 4 Uzman- akademisyen ile 11 deneyimli Eğitmen- eşliğinde, Boğaziçi Üniversitesi Güney Kampüsü Konferans Salonu?nda gerçekleştirilmesi planlanmaktadır.Bu kapsamda gerçekleştirilecek etkinlikler uygulama temelli olarak planlanmış olup tartışma (seminer vb.), doğal öğretim yaklaşımı, okuma ve yazma öğretim yöntemleri, bilgisayar destekli uygulamalar ile yaratıcı drama gibi farklı öğretim yöntemlerine dayalı biçimde yürütülecektir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B568): https://4000.tubitak.gov.tr/4008/126b568

#### T4008-283 | `126B570` — Kapsayıcı Toplum Uygulamaları Yoluyla Özel Gereksinimli Bireylerin Güçlendirilmesi: Deneyim, Üretim Ve Paylaşım Odaklı Bir Uygulama Modeli

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** TOROSLAR BİLİM VE SANAT MERKEZİ
- **Kurum Türü (oto):** BİLSEM
- **İl / Bölge (oto):** Mersin / Akdeniz
- **Etkinlik Tarihleri (Resmî Kart):** 10.06.2026 – 28.06.2026
- **İl (Resmî Kart Alanı):** MERSİN
- **Resmî Hedef Kitle (Kart):** Mersin ili merkez ilçelerinde yaşayan, 11–18 yaş aralığında bulunan ve görme yetersizliği, işitme yetersizliği veya fiziksel yetersizlik tanılarından en az birine sahip olan özel gereksinimli bireyler oluşturmaktadır. Proje kapsamında her bir engel grubundan 24 katılımcı olmak üzere toplam 72 özel gereksinimli bireyin etkinliklere katılımı planlanmıştır. Hedef Kitle Seçim Kriterleri: Katılımcıların seçiminde aşağıdaki ölçütler esas alınacaktır: • 11–18 yaş aralığında olmak ve eğitim–öğretim çağında bulunmak • Görme, işitme veya fiziksel yetersizlik tanılarından birine sahip olmak (tanı oranı %40-100) • Mersin ili merkez ilçelerinde ikamet ediyor olmak • Proje etkinliklerine düzenli katılım sağlayabilecek durumda olmak • Projeye gönüllü olmak • Veli/yasal temsilci onayının alınmış olması • Proje etkinliklerine katılımı engelleyecek ciddi bir sağlık riskinin bulunmaması Katılımcı seçiminde engel gruplarına göre eşit dağılım, cinsiyet dengesi ve fırsat eşitliği ilkeleri gözetilecektir.
- **Resmî Anahtar Kelimeler (Kart):** Bilim Toplum İletişimi, Özel Gereksinimli Çocuklar, Sosyal Etkileşimler, Sosyal İlişkiler, Uygulama Modeli, Okul Dışı Öğrenme Ortamları, Engelli Birey
- **Ekip (1 kişi):** Lokanta ve İkram Hizmetleri Bölümü Aşçılık Programı Dr. Öğr. Üyesi Kamuran ÖZTOP 15 Eğitmen Mersin Üniversitesi Teknik Bilimler Meslek Yüksekokulu El Sanatları Bölümü Kuyumculuk ve Takı Tasarımı Pr. Dr. Öğretim Üyesi Meltem GÜRBÜZ 16 Rehber Mersin Üniversitesi Öğr. Gör. Eda MUŞTU 17 Rehber Mersin Üniversitesi Öğr. Gör. Hicret ERDEM ERDOĞAN 18 Rehber MBB Mersin Yaşam Merkezi Emirhan UKA 19 Rehber MBB Mersin Yaşam Merkezi Onur ÖRBÜK 20 Rehber MBB Mersin Yaşam Merkezi Ahmet TOMBUL 21 Rehber MBB Mersin Yaşam Merkezi Hasan MUTLU 22 Rehber MBB Mersin Yaşam Merkezi Fatma Nur UÇAN 23 Rehber GSB Mersin Engelsiz Gençlik Merkezi Ayşe KIRAÇ 24 Rehber GSB Mersin Engelsiz Gençlik Merkezi Aslıhan ÇATI 25 Rehber GSB Mersin Engelsiz Gençlik Merkezi Raşit ASLANDEREN 26 Rehber GSB Mersin Engelsiz Gençlik Merkezi Zuhal ALTINSÖZ 27 Rehber GSB Mersin Engelsiz Gençlik Merkezi Yahya Kemal AKBAŞ 28 Rehber GSB Mersin Engelsiz Gençlik Merkezi Şeyma DEMİR 29 Rehber GSB Mersin Engelsiz Gençlik Merkezi Ebru ÖZDEMİR 30 Rehber GSB Mersin Engelsiz Gençlik Merkezi Müge TÜZER 31 Rehber GSB Mersin Engelsiz Gençlik Merkezi Serpil YOĞURTOĞLU 32 Rehber GSB Mersin Engelsiz Gençlik Merkezi Kezban Aden BİLGİÇ 33 Rehber GSB Mersin Engelsiz Gençlik Merkezi Elif SU AKKAYA 34 Rehber GSB Mersin Engelsiz Gençlik Merkezi Aysel TURSUN 35 Rehber GSB Mersin Engelsiz Gençlik Merkezi Kamile YÜZER BAL 36 Rehber GSB Mersin Engelsiz Gençlik Merkezi Yaren Nur ŞERBETÇİ 37 Rehber GSB Mersin Engelsiz Gençlik Merkezi Öznur DEMİR 38 Rehber GSB Mersin Engelsiz Gençlik Merkezi Ayşe TOSUN 39 Rehber Mersin Üniversitesi Beden Eğitimi ve Spor Anabilim Dalı YL Öğrencisi Fatma Nazlı CUMA 40 Rehber Mersin Üniversitesi Öğr. Ela Azra ÖZKAN 41 Rehber Mersin Üniversitesi Öğrenci Nuran AKCA 42 Rehber Mersin Üniversitesi Cansu Gül Tıpırdamaz 43 Rehber Mersin Üniversitesi Öğrenci Semanur DOĞANAY 44 Rehber Mersin Üniversitesi Öğrenci Berivan USLU 45 Rehber Mersin Üniversitesi Öğrenci Süeda ÖZGÜN 46 Rehber Mersin Üniversitesi Eğitim Fakültesi Güzel Sanatlar Eğitimi Bölümü Müzik Eğitimi Öğr. Nehir Alya YİĞİT 48 Rehber Mersin Üniversitesi Eğitim Fakültesi Güzel Sanatlar Eğitimi Bölümü Müzik Eğitimi Öğr. Mehmet ÇERÇİ 49 Rehber Mersin Üniversitesi Dr. Öğr. Betül DEMİR 50 Rehber Mersin Üniversitesi YL. Öğr. Leyla KIZILDAĞ 51 Rehber Mersin Üniversitesi Öğr. İpek GÜRBÜZ 52 Rehber Mersin Üniversitesi Öğr. Başak BEŞTAŞ 53 Rehber Mersin Üniversitesi Öğr. Hanne Roza KARAASLAN 54 Rehber Mersin Üniversitesi Endüstriyel tasarım Ezgi GÜRBÜZ 55 Rehber Mersin Üniversitesi Öğretmen Özgür GÜRBÜZ 56 Rehber Mersin Üniversitesi Öğr. Nilay PEKTAŞ 57 Rehber Yenişehir Halk Eğitim Merkezi: AMATEM Drama Eğitmeni Ali Asghar TASOUJİ 58 Rehber Mersin Üniversitesi Özel Eğitim Uzmanı Ebru AKGÜÇ 59 Rehber Toros Üniversitesi Meslek Yüksekokulu Otel
- **Resmî Çağrı Alanı (oto):** Sosyal ve Beşeri Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Sanat, Drama, Tiyatro & Kültürel Miras | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Sağlık, Rehabilitasyon, Beslenme & Spor
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Görme Yetersizliği | İşitme Yetersizliği | Fiziksel Yetersizlik *(Grup yapısı: Çoklu Engel Grubu (Paralel/Karma))*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Ebeveyn / Vasi / Bakım Veren *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: ÖG Birey + Ebeveyn/Vasi Birlikte)*
- **Yapılış Şekilleri (oto):** STEM/STEAM, Deney & Mühendislik Tasarımı | Yaratıcı Drama, Tiyatro, Sanat & Masal
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Görme, işitme ve fiziksel yetersizlik tanılı 11–18 yaş aralığındaki özel gereksinimli bireylerin, kapsayıcı toplum uygulamaları aracılığıyla bilimsel farkındalıklarını artırmak, sosyal yaşama aktif katılımlarını desteklemek ve bağımsız yaşam becerilerini geliştirmektir. Proje, özel gereksinimli bireyleri yalnızca destek alan pasif katılımcılar olarak değil; bilimsel süreçlere dâhil olan, öğrenen, üreten ve toplumsal yaşamın aktif bir parçası olan bireyler olarak konumlandıran bütüncül bir anlayışla tasarlanmıştır. Bu yönüyle proje, kapsayıcı toplum uygulamalarını yalnızca sosyal etkinlikler çerçevesinde ele almamakta; bilimsel temelli öğrenme, deneyimleme, gözlem yapma ve değerlendirme süreçleriyle yapılandırılmış bir bilim–toplum etkileşimi modeli sunmaktadır. ÖA1: Özel gereksinimli bireylerin bilimsel süreç becerilerine yönelik farkındalıklarını artırmak; gözlem yapma, deneyimleme ve sonuç çıkarma gibi temel bilimsel becerilerini desteklemek. ÖA2: Katılımcıların sosyal etkileşim ve iletişim becerilerini geliştirmek; grup çalışmaları yoluyla iş birliği ve birlikte üretme deneyimleri kazanmalarını sağlamak. ÖA3: Günlük yaşam becerilerine yönelik uygulamalar aracılığıyla, özel gereksinimli bireylerin bağımsız yaşam yeterliklerini güçlendirmek. ÖA4: Uyarlanmış spor, sanat ve üretim temelli etkinlikler yoluyla katılımcıların bedensel farkındalıklarını, motor becerilerini ve özgüvenlerini artırmak. ÖA5: Özel gereksinimli bireylerin kamusal alanlara katılımını teşvik etmek ve kapsayıcı toplum anlayışının güçlenmesine katkı sağlamak. ÖA6: Proje sürecinde elde edilen kazanımları ölçme–değerlendirme çalışmalarıyla görünür hâle getirmek ve proje çıktılarının yaygınlaştırılmasına zemin hazırlamak. TÜBİTAK 4008 – Özel Gereksinimli Bireylere Yönelik Kapsayıcı Toplum Uygulamaları Destekleme Programı kapsamında; özel gereksinimli bireylerin bilimsel farkındalıklarını artırmayı, sosyal yaşama aktif katılımlarını desteklemeyi ve bağımsız yaşam becerilerini geliştirmeyi amaçlayan kapsayıcı, deneyim temelli ve toplum odaklı uygulamaları içermektedir. Proje, Mersin ili merkez ilçelerinde yaşayan, 11–18 yaş aralığında bulunan ve görme yetersizliği, işitme yetersizliği veya fiziksel yetersizlik tanılarından birine sahip olan toplam 72 özel gereksinimli bireyi kapsamaktadır. Her bir engel grubundan 24 katılımcı projeye dâhil edilerek, etkinliklerin engel türlerine duyarlı biçimde planlanması ve her katılımcının sürece aktif katılımının sağlanması hedeflenmiştir. Proje kapsamı, özel gereksinimli bireylerin yalnızca eğitim ortamlarında değil; okul dışı öğrenme alanlarında, kamusal mekânlarda ve toplumsal etkileşim ortamlarında bilimsel, sosyal ve günlük yaşam becerilerini deneyimleyerek geliştirmelerine olanak tanıyan uygulamaları içermektedir. Bu yönüyle proje; kapsayıcı toplum anlayışını, bilim–toplum etkileşimi çerçevesinde ele alan bütüncül bir yaklaşım sunmaktadır. Proje kapsamında gerçekleştirilecek etkinlikler; • bilimsel süreç becerilerini (gözlem yapma, deneyimleme, sonuç çıkarma), • sosyal etkileşim ve iletişim becerilerini, • günlük yaşam ve bağımsız yaşam yeterliklerini, • bedensel farkındalık, motor beceriler ve özgüveni, • kamusal alanlara katılım ve toplumsal görünürlüğü, destekleyecek şekilde yapılandırılmıştır. Projenin beklenen etkisi, kısa, orta ve uzun vadede ölçülebilir nicel ve nitel göstergeler çerçevesinde ele alınmaktadır. • Kısa vadede katılımcıların büyük bir bölümünde bilimsel süreç becerilerine yönelik farkındalık, etkinliklere aktif katılım ve sosyal etkileşim düzeylerinde artış sağlanması beklenmektedir. • Orta vadede günlük yaşam becerileri, bağımsız hareket etme ve öz yeterlik algılarında gelişim öngörülmektedir. • Uzun vadede ise projenin, kapsayıcı toplum anlayışının güçlenmesine katkı sunması; geliştirilen etkinlik modeli ve uygulama yaklaşımının benzer hedef kitlelerle çalışacak kurumlar için uygulanabilir ve yaygınlaştırılabilir bir örnek oluşturması hedeflenmektedir. Bu yönüyle proje, yalnızca katılımcı bireyler üzerinde değil; aileler, eğitmenler ve uygulayıcı kurumlar üzerinde de farkındalık ve kapasite artışı sağlayan bütüncül bir bilim–toplum uygulaması niteliği taşımaktadır. I. Dönem: İşitme yetersizliği tanılı bireyler 10 Haziran 2026 Mersin Üniversitesi Engelsiz Yaşam Birimi 11 Haziran 2026 Gençlik ve Spor Bakanlığı Mersin Engelsiz Gençlik Merkezi 12 Haziran 2026 Mersin Büyükşehir Belediyesi Engelsiz Yaşam Merkezi 28 Haziran 2026 PalmCity Alışveriş Merkezi II. Dönem: Görme yetersizliği tanılı bireyler 17 Haziran 2026 Mersin Üniversitesi Engelsiz Yaşam Birimi 18 Haziran 2026 Gençlik ve Spor Bakanlığı Mersin Engelsiz Gençlik Merkezi 19 Haziran 2026 Mersin Büyükşehir Belediyesi Engelsiz Yaşam Merkezi 28 Haziran 2026 PalmCity Alışveriş Merkezi III. Dönem: Fiziksel yetersizlik tanılı bireyler 24 Haziran 2026 Mersin Üniversitesi Engelsiz Yaşam Birimi 25 Haziran 2026 Gençlik ve Spor Bakanlığı Mersin Engelsiz Gençlik Merkezi 26 Haziran 2026 Mersin Büyükşehir Belediyesi Engelsiz Yaşam Merkezi 28 Haziran 2026 PalmCity Alışveriş Merkezi
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B570): https://4000.tubitak.gov.tr/4008/126b570

#### T4008-284 | `126B581` — Güçlü Yarınlar İçin Rehberim Öğretmenim: Otizmli Bireylerin Bağımsız Yaşam Yolculuğunda Yenilikçi Yaklaşımlar

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** NESRİN KARAASLAN — MERSİN AKDENİZ İLÇE MİLLİ EĞİTİM MÜDÜRLÜĞÜ
- **Kurum Türü (oto):** MEB (İl/İlçe MEM)
- **İl / Bölge (oto):** Mersin / Akdeniz
- **Etkinlik Tarihleri (Resmî Kart):** 12.10.2026 – 17.10.2026
- **İl (Resmî Kart Alanı):** MERSİN
- **Resmî Hedef Kitle (Kart):** Bir kurum veya kuruluşta çalışan kadrolu öğretmenler
- **Ekip (17 kişi):** Yürütücü: NESRİN KARAASLAN, Uzman: BURCU YEL, Eğitmen: ÖZCAN ZORLU, Uzman: AHMET SERHAT UÇAR, Uzman: ÖZGÜL KAYA, Uzman: GÜLCAN BOYRAZ ESER (+11 kişi daha)
- **Resmî Çağrı Alanı (oto):** Sosyal ve Beşeri Bilimler
- **Temalar (oto):** Doğa, Ekoterapi, Tarım & İklim | Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** Hayır
- **Tanı Grupları (oto):** Otizm Spektrum Bozukluğu (OSB) *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Öğretmenler *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Eğitsel Oyun, Oyunlaştırma & İstasyon
- **Seri (oto):** Yok
- **Benzerlik (oto):** Orta (Yöntem / Hedef Kitle İlhamı) (Bağımsız yaşam / günlük yaşam becerisi)
- **Tam Resmî Özet (Kesintisiz):**
  > Amacı: Otizmli bireylerin yaşamları boyunca başkalarına bağımlı kalmalarını önlemek, onlara erken yaşlarda bağımsız yaşam becerilerinin kazandırılması ile mümkün olmaktadır. Bu doğrultuda hazırlanan projenin amacı, otizmli bireylerin öğrenmeye en açık, beceri gelişimin en esnek olduğu ilkokul döneminde, rehberlik eden sınıf öğretmenlerinin bağımsız yaşam becerileri ile ilgili yetkinliklerini artırarak otizmli bireylerin bağımsız yaşam becerilerini desteklemektir. Toplumsal kapsayıcılık ve fırsat eşitliği açısından oldukça önemli olan bu proje, sınıf öğretmenlerinin yetkinliklerini güçlendirerek, otizmli bireylerin bireysel, sosyal ve akademik olarak kendi kendilerine yetebilen, bağımsız hareket edebilen bireyler olmalarını hedeflemektedir. Kapsamı ve Hedef Kitlesi: Projenin hedef kitlesi; Mersin ili Akdeniz, Mezitli, Yenişehir, Toroslar ve Tarsus ilçelerinde görev yapan nesnel kritere göre özenle seçilecek 25 sınıf öğretmeninden oluşacaktır. Projenin kapsamını, alanında Uzman- Eğitmen-ler rehberliğinde yapılacak, sınıf öğretmenlerinin mesleki yetkinliklerinin artırılması ile otizmli bireylerin bağımsız yaşam becerilerine yönelik disiplinler arası bir program oluşturmaktadır. Bu projede, sınıf öğretmenlerine yönelik, otizm üzerine farkındalık çalışmaları yapılarak bütüncül bir yaklaşımla çalışılacaktır. Yöntemi ve Beklenen Sonucu: Bu projede, nitel ve nicel verilerin birlikte kullanıldığı karma yöntemden faydalanılacaktır. Bu kapsamında nicel boyutta, ön test-son test ve izleme testli tek gruplu yarı deneysel desen kullanılacaktır. Nicel veriler, belirlenen ölçek ve formlarla hedef kitleye uygulanacak ön test, son test ve izleme testi ile elde edilecektir. Nitel veriler, örneklemin deneyimlerini ve uygulama pratiklerini içerik analizi ile analiz ederek sağlanacaktır. Projenin en önemli somut çıktısı, projedeki sınıf öğretmenlerinin kendi okullarında ''Otizm Elçisi'' misyonunu üstenmeleri olacaktır. Otizm Elçisi misyonu ile sınıf öğretmenleri, edindiği kazanımlar ve kullanılan materyaller ile kendi okullarında farkındalık çalışmaları gerçekleştirecek, okullarında, otizmli bireylere yönelik sürdürülebilir bir sosyal kabul kültürü oluşturarak projenin toplumsal kapsayıcılık hedefine doğrudan hizmet edeceklerdir. Ayrıca, yaygınlaştırma amacıyla ''Proje bülteni'' oluşturulacak, en iyi uygulama yöntemleri derlenecek, ?Otizm Dostu Etkinlik? adlı bir e-kitapçık hazırlanıp yayınlanacak, projenin çıktıları, akademik yayınlar haline getirilip projenin sürdürülebilir, kapsayıcı ve kalıcı olma hedefine katkı sağlanacaktır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (126B581): https://4000.tubitak.gov.tr/4008/126b581

#### T4008-285 | `325B467` — Özel Öğrenme Güçlüğü: Fark Et, Uygula, Geliştir-3

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** ABDULKADİR SAĞLAM — HAKKARİ Ü. EĞİTİM F.
- **Kurum Türü (oto):** Üniversite
- **İl / Bölge (oto):** Hakkâri / Doğu Anadolu
- **Etkinlik Tarihleri (Resmî Kart):** 15.06.2026 – 18.06.2026
- **İl (Resmî Kart Alanı):** HAKKARİ
- **Resmî Hedef Kitle (Kart):** Bir kurum veya kuruluşta çalışan kadrolu öğretmenler
- **Ekip (29 kişi):** Yürütücü: ABDULKADİR SAĞLAM, Uzman: HAYATİ ÇAVUŞ, Uzman: MUSTAFA TÜYSÜZ, Eğitmen: TAHA YASİR CEVHER, Eğitmen: FARUK KAYMAN, Eğitmen: HAZAL YÜKSEKKAYA (+23 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Yapay Zekâ Merkezli | Doğa, Ekoterapi, Tarım & İklim | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** EVET — Öğretmen / Ebeveyn İçin YZ Destekli Materyal ve Öğretim Tasarımı
- **Tanı Grupları (oto):** Özel Öğrenme Güçlüğü (ÖÖG) | DEHB | Dil ve Konuşma Bozukluğu *(Grup yapısı: Çoklu Engel Grubu (Paralel/Karma))*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler | Öğretmenler *(+1 Ek Puan Potansiyeli: Hayır | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Yapay Zekâ Uygulamaları / Üretken YZ | Klinik / Terapötik Müdahale & Spor/Hareket
- **Seri (oto):** ÖÖG: Fark Et, Uygula, Geliştir (1–3)
- **Benzerlik (oto):** Yüksek (Doğrudan Referans & Farklılaşma) (YZ merkezli tasarım)
- **Tam Resmî Özet (Kesintisiz):**
  > Amacı Bu projede, öğrenme güçlüğü yaşayan öğrencilerin erken yaşta tespit edilmesi ve bu öğrencilere yönelik uygulamaların geliştirilmesi konusunda öğretmenlerin bilgi, beceri ve farkındalıklarının artırılması amaçlanmaktadır. Kapsamı ve Hedef Kitlesi Etkinlikler kapsamında özel eğitim ve özel öğrenme güçlüğüne erken müdahale, öğrenme güçlüğü ve diğer engel türleri, toplumsal yaşama entegrasyon, diskalkuli, disleksi, disgrafi, dispraksi ile dil ve konuşma bozuklukları atölyeleri gibi konular yer alacaktır. Ayrıca odyoloji, DEHB, özel yetenekli öğrenciler, öğrenme kaybı ve özel öğrenme güçlükleri, yapay zeka ve Web 2.0 araçlarının (Canva) öğrenim süreçlerine entegrasyonu, öğrenme ve sağlık ilişkisi, öğrenme güçlüğü yaşayan öğrencilerin sosyal-duygusal gelişimleri, fen öğretimi, yabancı dil öğretimi ile drama yöntemleri üzerine çalışmalar da planlanmıştır. Projenin hedef kitlesi, Hakkâri ilinin tüm ilçelerinde ilkokul, ortaokul ve liselerde görev yapan branş öğretmenlerden oluşmaktadır. Projede, Çukurca, Derecik, Şemdinli ve Yüksekova ilçelerinden toplam 20 öğretmen konaklamalı olarak, Hakkâri il merkezinden ise 15 öğretmen konaklamasız olarak yer alacaktır. Böylece toplamda 35 öğretmen projenin hedef kitlesini oluşturmaktadır. Yöntemi ve Beklenen Sonuç Projede etkinlikler, alanında Uzman- akademisyenler ve Eğitmen-ler tarafından görsel, uygulamalı ve etkileşimli şekilde yürütülecektir. Proje kapsamında gerçekleştirilecek etkinlikler, katılımcı öğretmenlerin aktif katılımını sağlayacak şekilde eğitici, öğretici ve etkileşimli bir yapıda tasarlanmıştır. Projenin çıktılarını değerlendirmek için karma bir yöntem kullanılacaktır. Nicel veriler, ?Özel Öğrenme Güçlüğü Farkındalık Ölçeği? aracılığıyla toplanarak istatistiksel analiz programları ile değerlendirilecektir. Nitel veriler ise görüşme formları ve gözlem yöntemleri ile elde edilip içerik analizi yöntemiyle raporlanacaktır. Projenin amacı, katılımcı öğretmenlerin öğrenme sürecine aktif bir şekilde dahil olmalarını sağlamak, edindikleri bilgi ve becerileri mesleki yaşamlarına entegre etmelerine destek olmaktır. Bu sayede öğretmenler, öğrenme güçlüğü yaşayan öğrencilerin eğitimsel ihtiyaçlarını daha fark edebilme, bu öğrencilerle etkili çalışmalar gerçekleştirme ve onların yaşadıkları zorlukları gidermek için uygun yöntemler geliştirme konularında kendilerini geliştirebileceklerdir.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (325B467): https://4000.tubitak.gov.tr/4008/325b467

#### T4008-286 | `325B469` — STEM İle Engelleri Aşıyoruz-3

- **Çağrı Dönemi:** 4. Çağrı (2025/1) (2025)
- **Yürütücü ve Kurum:** Dr. ÇAĞRI AVAN — KASTAMONU İL MİLLİ EĞİTİM MÜDÜRLÜĞÜ
- **Kurum Türü (oto):** MEB (İl/İlçe MEM)
- **İl / Bölge (oto):** Kastamonu / Karadeniz
- **Etkinlik Tarihleri (Resmî Kart):** 23.08.2026 – 28.08.2026
- **İl (Resmî Kart Alanı):** KASTAMONU
- **Resmî Hedef Kitle (Kart):** Bir kurum veya kuruluşta çalışan öğretmenler, Zihin yetersizliği tanılı özel gereksinimli bireyler
- **Resmî Anahtar Kelimeler (Kart):** STEM, Özel Eğitim, Astronomi, Yapay Zeka, AR
- **Ekip (18 kişi):** Yürütücü: Dr. ÇAĞRI AVAN, Eğitmen: Prof. Dr. SERAY OLÇAY, Eğitmen: Doç. Dr. ADEM YILMAZ, Eğitmen: Doç. Dr. ÖZKAN EVCİN, Eğitmen: Doç. Dr. HALİL İBRAHİM AKYÜZ, Uzman: Dr. CİHAN GÜLGÜN (+12 kişi daha)
- **Resmî Çağrı Alanı (oto):** Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler
- **Temalar (oto):** Yapay Zekâ Merkezli | Doğa, Ekoterapi, Tarım & İklim | STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik | Öğretmen, Aile/Vasi & Akran Ekosistemi
- **YZ Merkezli (oto):** EVET — Öğretmen / Ebeveyn İçin YZ Destekli Materyal ve Öğretim Tasarımı
- **Tanı Grupları (oto):** Zihin Yetersizliği *(Grup yapısı: Tek Engel Grubu Odaklı)*
- **Paydaşlar (oto):** Özel Gereksinimli Bireyler *(+1 Ek Puan Potansiyeli: Evet | Aile Modeli: Aile Katılımı Yok / Dolaylı)*
- **Yapılış Şekilleri (oto):** Yapay Zekâ Uygulamaları / Üretken YZ | STEM/STEAM, Deney & Mühendislik Tasarımı | Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal
- **Seri (oto):** STEM İle Engelleri Aşıyoruz (1–3)
- **Benzerlik (oto):** Yüksek (Doğrudan Referans & Farklılaşma) (YZ merkezli tasarım)
- **Tam Resmî Özet (Kesintisiz):**
  > Türkiye'de özel gereksinimli bireyler kendileri için belirlenmiş kazanımlar doğrultusunda eğitimlerini sürdürmektedirler. Bu bireylerden hafif düzeyde olanlar kaynaştırma veya özel eğitim sınıfında bireyselleştirilmiş öğretim programlarıyla eğitim almaktadırlar. Bu programlar, tüm dersler için bireyin yetenekleri ve düzeyine göre seçilmektedir. Bilim öğretimi öğrenci ve öğretmen yeterliliklerinden etkilenmektedir. Özel eğitimde bilim öğretimi, temelde bireyin çevresini anlamasından başlayarak disiplinlerarası bir eğitim yaklaşımı içerecek şekilde bireyi merkeze alarak gerçekleşmelidir. Son yıllarda bilim öğretimi için disiplinlerarası yaklaşımların başında gelen STEM eğitimi, bilişim teknolojileri ile sanayiyi bir araya getirmeyi hedefleyen Endüstri 4.0?a temel oluşturmaktadır. Bu eğitim yaklaşımı okul öncesinden üniversiteye her düzeyde bireye birçok konuda yaşayarak öğrenmeyi öğretmekte kullanılmaktadır. Ayrıca bireyin öğrenme hedeflerine ulaşabilmesi için sorgulayarak öğrenme, farklı bakış açıları geliştirme ve kodlama gibi kişisel ve toplumsal gereksinimlere cevap verecek bir yapıdadır. Özellikle bir ürün ortaya koymayı hedeflemesi kişinin özgüvenini geliştirmesini sağlamakta sonuç olarak da başarısını artırmaktadır. Bu süreçler öğretmenlerin sınıftaki rolünü değiştirmektedir. Özellikle bireyselleşmiş eğitimde STEM yeterliliklerine sahip olmayan öğretmenlerin mentörlük yapması ve çocuğun gelişimini ürün odaklı olarak ortaya koyması zorlaşmaktadır. Proje kapsamında özel eğitim alanında Türkiye?nin farklı illerinde görev yapan öğretmenlerin uygulamalı atölyelerde STEM yeterliliklerinin artırılması amaçlanmaktadır. Çalışmada katılımcıların sorgulama temelli bilim uygulamaları, mühendislik temelli uygulamalar, astronomiyle ilgili eğitim uygulamaları gerçekleştirmeleri ve teknolojiyi eğitimle ilişkili bir şekilde kullanmaları, tasarım yapmaları, ürüne dönüştürebilmeleri, eğitimle ilişkilendirerek öğretmenlik becerilerine katkıda bulunacak kazanımları edinmeleri sağlanacaktır. Ayrıca öğrendiklerini özel eğitim sınıflarında nasıl uygulayacaklarının farkına varmaları sağlanacaktır. Projede dezavantajlı okullarda görev yapan 24 özel eğitim öğretmeni ve Kastamonu?daki farklı okullarda öğrenim gören 6 özel öğrencimiz ile çalışma gerçekleştirilecektir. Katılımcılar özel öğrencilerimizle STEM etkinliklerinin uygulamalı olarak nasıl gerçekleştirilebileceği konusunda farklı bakış açıları kazanıp yeni uygulamalar deneyimleyeceklerdir. Proje sonunda katılımcıların özel eğitimde uygulayabileceği STEM etkinliklerine yönelik içerikler oluşturulacak ve yaygınlaştırılacaktır.
- **Doğrulanmış Bağlantılar:**
  - [TÜBİTAK Proje Kartı] TÜBİTAK 4008 Proje Kartı (325B469): https://4000.tubitak.gov.tr/4008/325b469
  - [Proje Web Sitesi] Basın / Proje Bağlantısı: https://kastamonu.meb.gov.tr/www/quotstem-ile-engelleri-asiyoruz-3quot-projemiz-tubitak-tarafindan-desteklendi/icerik/6677/tr

---

## 5. BÖLÜM B — Mevcut 215 Kayıttan Zenginleştirilen 130 Projenin Tam Değişiklik Raporu

Bu bölüm, orijinal `projects_215.json` içindeki hangi mevcut projelerin canlı tarama ile yeni proje kodu, şehir, yürütücü/kurum, kurum türü, seri etiketi veya yeni doğrulanmış URL kazandığını gösterir.

| ID | Güncel Kod | Çağrı | Proje Adı | Yeni Bulunan / Güncellenen Alanlar |
| :--- | :--- | :--- | :--- | :--- |
| `T4008-001` | `222B089` | 1. Çağrı (2022/1) | STEM İle Engelleri Aşıyoruz | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) · **Seri:** STEM İle Engelleri Aşıyoruz (1–2) → STEM İle Engelleri Aşıyoruz (1–3) |
| `T4008-003` | `222B080` | 1. Çağrı (2022/1) | Doğada Hepimiz Aynıyız | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) |
| `T4008-004` | `222B037` | 1. Çağrı (2022/1) | Otizm Spektrum Bozukluğu Olan Çocukların Sosyal Becerilerinin Geliştirilmesinde Etkili Uygulamalar | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) |
| `T4008-011` | `122B939` | 1. Çağrı (2022/1) | Kapsayıcı Toplum İnşâsında Dijital Vatandaşlık Eğitimi – KATİDVE | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) |
| `T4008-018` | `222B046` | 1. Çağrı (2022/1) | Kanıt Temelli Uygulamalar İle Kaynaştırma Eğitimi | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) |
| `T4008-020` | `122B892` | 1. Çağrı (2022/1) | Ötekileşmiyorum Bilim ve Sanatla Özgürleşiyorum | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) |
| `T4008-021` | `222B095` | 1. Çağrı (2022/1) | Engelsiz Doğa Engelsiz Bilim | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) |
| `T4008-023` | `122B973` | 1. Çağrı (2022/1) | Özel Gereksinimli Bireylerin Eğitimine Yönelik Yenilikçi İçerik Geliştirme Uygulamaları | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) |
| `T4008-027` | `222B005` | 1. Çağrı (2022/1) | Dikkatinizden Kaçmasın! | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) |
| `T4008-029` | `222B072` | 1. Çağrı (2022/1) | Bilimi Yaşıyorum | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) |
| `T4008-037` | `122B957` | 1. Çağrı (2022/1) | Sınır Tanımayan Bilim | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM |
| `T4008-038` | `122B900` | 1. Çağrı (2022/1) | Özel Çocuklarla Doğada Engelsiz Bilim | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM |
| `T4008-043` | `124B575` | 2. Çağrı (2023/1) | Özel Öğrenme Güçlüğü: Fark Et, Uygula, Geliştir | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM · **Seri:** ÖÖG: Fark Et, Uygula, Geliştir (1–2) → ÖÖG: Fark Et, Uygula, Geliştir (1–3) |
| `T4008-044` | `124B170` | 2. Çağrı (2023/1) | Özel Eğitim Meslek Okulu Öğrencilerine Tarım Alanında İstihdama Yönelik İş Kültürü Kazandırılması | **Kod:** `None` → **`124B170`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b170) |
| `T4008-045` | `124B519` | 2. Çağrı (2023/1) | Kaynaştırma Eğitimi Alan Öğrenciler İçin Prososyal Sınıf İklimi Oluşturma: Bibliyoterapinin Gizli Gücü | **Kod:** `None` → **`124B519`** · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b519) |
| `T4008-047` | `124B449` | 2. Çağrı (2023/1) | Otizmli Öğrencilere Yenilikçi Sosyal Beceri Öğretimi: Müzikle Özel – Özelle Müzik | **Kod:** `None` → **`124B449`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b449) |
| `T4008-048` | `124B525` | 2. Çağrı (2023/1) | Serhat İllerinden Doğayı Dinliyorum | **Kod:** `None` → **`124B525`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b525) |
| `T4008-050` | `null` | 2. Çağrı (2023/1) | İstanbul Fuat Sezgin Bilim ve Sanat Merkezinden Artı Bir Zenginlik | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM |
| `T4008-051` | `124B188` | 2. Çağrı (2023/1) | Özel Çocuklar Doğa Ananın Kucağında | **Kod:** `None` → **`124B188`** · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b188) |
| `T4008-052` | `124B602` | 2. Çağrı (2023/1) | Doğada Hepimiz Aynıyız-2 | **Kod:** `None` → **`124B602`** · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b602) |
| `T4008-053` | `124B304` | 2. Çağrı (2023/1) | Yetenekli Eller, Güçlü Gelecek: Zihinsel Yetersizlikten Etkilenen Öğrencilerde İş ve Yaşam Becerisi Geliştirme | **Kod:** `None` → **`124B304`** · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b304) |
| `T4008-057` | `124B528` | 2. Çağrı (2023/1) | Zorlukları Fırsata Çevir Problemleri Çöz | **Kod:** `None` → **`124B528`** · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b528) |
| `T4008-058` | `124B604` | 2. Çağrı (2023/1) | Özel Öğrenciler Doğanın Kucağında Bilim Yolunda İlerliyor | **Kod:** `None` → **`124B604`** · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b604) |
| `T4008-060` | `124B394` | 2. Çağrı (2023/1) | Oyunla Öğreniyorum: Özel Gereksinimli Çocuklar ve Anneleriyle Oyun Grubu Programı | **Kod:** `None` → **`124B394`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b394) |
| `T4008-061` | `124B087` | 2. Çağrı (2023/1) | En Özel Teknoloji – Engelsiz STEAM Eğitimi | **Kod:** `None` → **`124B087`** · **İl:** Belirtilmemiş → **Kars** · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b087) |
| `T4008-062` | `124B586` | 2. Çağrı (2023/1) | Dokunsal Evren: Görme Engelli Öğrencilere Yönelik Ders Materyali Tasarlama Eğitici Eğitimi | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b586) |
| `T4008-063` | `124B593` | 2. Çağrı (2023/1) | Yerel İstihdamda Ben De Varım | **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b593) |
| `T4008-065` | `124B210` | 2. Çağrı (2023/1) | Bedensel Engelli Çocuklarda Bağımsız Yaşamı Desteklemede Beden Güvenliği Animasyon Film Programı İle Kendini Koruma Becerisinin Geliştirilmesi | **Kod:** `None` → **`124B210`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b210) |
| `T4008-066` | `124B088` | 2. Çağrı (2023/1) | STEM İle Güçlükleri Aşıyoruz | **Kod:** `None` → **`124B088`** · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b088) |
| `T4008-067` | `124B132` | 2. Çağrı (2023/1) | Özel Eğitimde Kapsayıcı 5D Uygulamaları: Sürdürülebilir Doğa | **Kod:** `None` → **`124B132`** · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b132) |
| `T4008-068` | `124B183` | 2. Çağrı (2023/1) | Özel Öğrenme Güçlüğü Yaşayan Öğrenciler Mühendislik Tasarım Ürünleri Hazırlıyor | **Kod:** `None` → **`124B183`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b183) |
| `T4008-069` | `124B363` | 2. Çağrı (2023/1) | Oyun ve Fiziki Etkinlikler Dersinde Kaynaştırma Öğrencilerini Anlamak: Sanal Gerçeklik İle Bir Empati ve Farkındalık Çalışması | **Kod:** `None` → **`124B363`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b363) |
| `T4008-071` | `124B379` | 2. Çağrı (2023/1) | Kognitif Yetersizliğe Sahip Yaşlı Bireylerde Egzersiz Atölyesi, Beceri Odaklı Sanat Yaklaşımları ve Farkındalık Çalışmaları | **Kod:** `None` → **`124B379`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b379) |
| `T4008-072` | `124B603` | 2. Çağrı (2023/1) | Hayatımın Dengesi: Yaşam Kalitesi Okulu | **Kod:** `None` → **`124B603`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b603) |
| `T4008-073` | `124B584` | 2. Çağrı (2023/1) | Dikkatinizden Kaçmasın-2 | **Kod:** `None` → **`124B584`** · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b584) |
| `T4008-074` | `124B571` | 2. Çağrı (2023/1) | Dijital Güvenlik: Özel Gereksinimli Bireylerle Dijital Tehlikelere İlişkin Farkındalık Uygulamaları | **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b571) |
| `T4008-075` | `124B510` | 2. Çağrı (2023/1) | Ses(sizliğ)imi Duyan Var Mı? | **Kod:** `None` → **`124B510`** · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b510) |
| `T4008-077` | `124B291` | 2. Çağrı (2023/1) | Kekemeliği Olan Bireylerde Bilişsel Davranışçı Terapi Temelli Uygulamaların Sosyal Anksiyete ve Kekemelik Şiddetine Etkisi | **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b291) |
| `T4008-078` | `124B444` | 2. Çağrı (2023/1) | Kimseyi Görmedin Sen, Bizden Daha Özel | **İl:** Belirtilmemiş → **Kahramanmaraş** · **Yürütücü/Kurum:** MEMET TURAÇ — KAHRAMANMARAŞ ELBİSTAN İLÇE MİLLİ EĞİTİM MÜDÜRLÜĞÜ · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b444) |
| `T4008-080` | `124B460` | 2. Çağrı (2023/1) | Engelsiz Hortikültürel Terapi | **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b460) |
| `T4008-081` | `124B478` | 2. Çağrı (2023/1) | Okuldan Çalışma Yaşamına Geçişte Kariyer Temelli Desteklerin Sunulması | **Yürütücü/Kurum:** KASTAMONU ÜNİVERSİTESİ · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → Üniversite · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b478) |
| `T4008-082` | `124B484` | 2. Çağrı (2023/1) | Güçlü Anne Güçlü Özel Birey | **Yürütücü/Kurum:** HAVVA KAÇAN SOFTA — KASTAMONU Ü. · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → Üniversite · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b484) |
| `T4008-085` | `124B582` | 2. Çağrı (2023/1) | Angelman Sendromu: Sensiz AS'la (GoKid Mobil Uygulaması) | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) |
| `T4008-086` | `124B590` | 2. Çağrı (2023/1) | Engelleri Aşan Yetenekler; Bilim ve Sanatta Benim Hikâyem | **Yürütücü/Kurum:** SÜMEYYE İREM YETER — KÖRFEZ BİLİM VE SANAT MERKEZİ · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b590) |
| `T4008-091` | `124B376` | 2. Çağrı (2023/1) | ÖGEP: Öğretmenler İçin Özel Öğrenme Güçlüğü Eğitimi Programı | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM |
| `T4008-092` | `124B540` | 2. Çağrı (2023/1) | Gören Gözüm Akran Çevrem | **Kod:** `None` → **`124B540`** · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b540) |
| `T4008-094` | `124B616` | 2. Çağrı (2023/1) | Terapim Doğada, Öğretmenim Yanımda | **Kod:** `None` → **`124B616`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b616) |
| `T4008-095` | `124B527` | 2. Çağrı (2023/1) | Doğada Güçlük Yok | **Kod:** `None` → **`124B527`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b527) |
| `T4008-096` | `125B060` | 3. Çağrı (2024/1) | İşitme Engelli Öğrencilerin Yaratıcı Drama İle Sosyal Becerilerini Geliştiriyorum | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM |
| `T4008-099` | `125B106` | 3. Çağrı (2024/1) | Atölyemde Özel Şefim, Mesleğime Yok Engelim | **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/125b106) |
| `T4008-101` | `125B128` | 3. Çağrı (2024/1) | Özel Eğitim Meslek Okulu Öğrencilerine Yönelik Tarım Alanında İş Kültürü Kazandırılması 2 | **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/125b128) |
| `T4008-102` | `125B131` | 3. Çağrı (2024/1) | Biz Birlikte Varız: Özel Gereksinimli Çocuklar ve Onların Ebeveynleri İçin Sosyal İzolasyon Yerine Sosyal Entegrasyon | **Yürütücü/Kurum:** Sibel FURTANA — MERSİN AKDENİZ İLÇE MİLLİ EĞİTİM MÜDÜRLÜĞÜ · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) · **+10 URL:** Proje Web Sitesi (https://www.instagram.com/biz_birlikte_variz?igsh=dHlpYXY4N2R5ZXph&utm_source=qr); Proje Web Sitesi (https://www.instagram.com/p/DRT18CiDBxk/?img_index=3&igsh=ZWZ0MWpyeTlhMG55); Proje Web Sitesi (https://cukurovagazetesi.com/mersinde-ozel-cocuklar-opera-ve-bale-dunyasini-tanidi#gsc.tab=0) (+7 link) |
| `T4008-108` | `125B292` | 3. Çağrı (2024/1) | Özel Gereksinimli Bireyler ve Toplum Arasında Bir Köprü: Tiyatro 2 | **Yürütücü/Kurum:** EBRU ÜNAY — TRABZON Ü. FATİH EĞİTİM F. ÖZEL EĞİTİM B. |
| `T4008-111` | `125B332` | 3. Çağrı (2024/1) | Toprağı Duyuyorum | **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/125b332) |
| `T4008-115` | `125B407` | 3. Çağrı (2024/1) | Doğada Çok Disiplinli Etkinliklerle Otizmli Öğrencilerin Sosyal ve Bireysel Becerilerinin Desteklenmesi | **+5 URL:** Proje Web Sitesi (https://kadirligazetesi.com.tr/15-ozel-egitim-ogrencisi-unutulmaz-bir-deneyim-yapti/); Proje Web Sitesi (https://www.silagazetesi.com.tr/tubitak-4008-projesiyle-otizmli-cocuklar-icin-unutulmaz-bir-deneyim/); Proje Web Sitesi (https://www.hasretgazetesi.com.tr/osmaniyede-dikkat-ceken-calisma-ozel-gereksinimli-ogrenciler-icin-rol-model-proje) (+2 link) |
| `T4008-118` | `125B443` | 3. Çağrı (2024/1) | Bilimle Keşfediyorum Sanatla Üretiyorum | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM |
| `T4008-119` | `125B462` | 3. Çağrı (2024/1) | Dikkatinizden Kaçmasın-3 | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) |
| `T4008-120` | `125B489` | 3. Çağrı (2024/1) | Zorlukları Fırsata Çevir Problemleri Çöz II | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM · **+5 URL:** Proje Web Sitesi (https://www.instagram.com/zorluklarifirsatacevir/); Proje Web Sitesi (http://gazetekirkuc.com/2025/06/26/bilsem-fark-yaratmaya-devam-ediyor-kutahyanin-gelecegi-bilimle-sekilleniyor/); Haber / Duyuru (https://dumlupinargazetesi.com/haber/25256245/kutahyada-ornek-proje-basladi-zorluklar-bilimle-asilacak) (+2 link) |
| `T4008-121` | `125B494` | 3. Çağrı (2024/1) | Özel Eğitimde STEM ve Doğa Temelli Yaklaşımlar: Doğadan İlham Al, STEM İle Engelleri Aş! | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/125b494) |
| `T4008-123` | `125B509` | 3. Çağrı (2024/1) | Tarım Varsa Birlikte Varız | **+3 URL:** Proje Web Sitesi (https://canakkaledemokrat.com/canakkalede-tarim-varsa-birlikte-variz-projesi-95908,); Haber / Duyuru (https://www.haberturk.com/canakkale-haberleri/39121441-canakkalede-tarim-varsa-birlikte-variz-projesi-basladi); TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/125b509) |
| `T4008-124` | `125B512` | 3. Çağrı (2024/1) | Nora'dan Aksaray'a Tarihin Özel İzleri | **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/125b512) |
| `T4008-126` | `125B551` | 3. Çağrı (2024/1) | Özel Eğitimde Etkileşimli STEAM (FeTeMM) Uygulamaları | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM |
| `T4008-127` | `125B557` | 3. Çağrı (2024/1) | Ege–DEÜ–Biruni Ortak Biyoloji ve Özel Eğitim 4008 Projesi | **+7 URL:** Haber / Duyuru (https://www.posta.com.tr/yerel-haberler/izmir/izmirde-ozel-ogrencilere-doga-ve-bilim-yolculu-2922175); Haber / Duyuru (https://www.milliyet.com.tr/yerel-haberler/izmir/izmirde-ozel-ogrencilere-doga-ve-bilim-yolculu-7465814); Haber / Duyuru (https://www.hurriyet.com.tr/yerel-haberler/izmir/izmirde-ozel-ogrencilere-doga-ve-bilim-yolculu-42986416) (+4 link) |
| `T4008-128` | `125B567` | 3. Çağrı (2024/1) | STEM İle Engelleri Aşıyoruz-2 | **Yürütücü/Kurum:** ÇAĞRI AVAN — KASTAMONU İL MİLLİ EĞİTİM MÜDÜRLÜĞÜ · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) · **Seri:** STEM İle Engelleri Aşıyoruz (1–2) → STEM İle Engelleri Aşıyoruz (1–3) · **+6 URL:** Haber / Duyuru (https://www.aciksoz.com.tr/haber/26003038/kastamonuda-ozel-egitim-ogretmenleri-teknoloji-becerilerini-gelistiriyor); Proje Web Sitesi (https://www.ensondakika.com.tr/ozel-egitim-ogretmenleri-ve-adaylari-kastamonu-da-fen-ve-teknoloji-icin-bulustu/498258/); Haber / Duyuru (https://www.karabukderinhaber.com/kastamonuda-ozel-egitimde-stem-becerileri-gelistiriliyor) (+3 link) |
| `T4008-131` | `125B606` | 3. Çağrı (2024/1) | Öğrenme Yolunda Güçlü Çözümler | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM |
| `T4008-132` | `125B607` | 3. Çağrı (2024/1) | Özel Eğitimde İlk Okuma Yazma Öğretimi İçin Yapay Zekâ Destekli Öğretim Materyalleri Hazırlanması | **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/125b607) |
| `T4008-133` | `224B758` | 3. Çağrı (2024/1) | Olmazsam Olmaz-II | **+2 URL:** Haber / Duyuru (https://tto.trabzon.edu.tr/Haber/4991/akademisyenimize-tebrik-prof-dr-tulay-senel-coruhlu); TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/224b758) |
| `T4008-134` | `224B764` | 3. Çağrı (2024/1) | Özel Öğrenme Güçlüğü: Fark Et, Uygula, Geliştir-2 | **Seri:** ÖÖG: Fark Et, Uygula, Geliştir (1–2) → ÖÖG: Fark Et, Uygula, Geliştir (1–3) · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/224b764) |
| `T4008-135` | `125B279` | 3. Çağrı (2024/1) | Hayata Karış: Doğa, Spor ve Sanatla Güçlen | **Kod:** `None` → **`125B279`** · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → Özel Eğitim / Resmî Okul · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/125b279) |
| `T4008-136` | `125B361` | 3. Çağrı (2024/1) | Okul Ortamında Akran Zorbalığını Azaltmaya Yönelik Stratejiler | **Kod:** `None` → **`125B361`** · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/125b361) |
| `T4008-137` | `125B417` | 3. Çağrı (2024/1) | Güçlükleri Aşma Yolunda Sosyal Keşif Yolculuğu | **Kod:** `None` → **`125B417`** · **Yürütücü/Kurum:** BEKİR YILDIZ — ERDEMLİ BİLİM VE SANAT MERKEZİ · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/125b417) |
| `T4008-138` | `125B133` | 3. Çağrı (2024/1) | Birlikte Daha Güçlüyüz: Nöroçeşitliliği Olan Bireyler ve Bakım Veren Ebeveynlerle Doğa ve Sanatla Geleceğe | **Kod:** `None` → **`125B133`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/125b133) |
| `T4008-139` | `125B572` | 3. Çağrı (2024/1) | Kırsaldan Kosmosa Bilim 3 – Doğada Bilimle Kaynaşıyoruz | **Kod:** `None` → **`125B572`** · **İl:** Belirtilmemiş → **Balıkesir** · **Yürütücü/Kurum:** SATİ CEYLAN — BURHANİYE BİLİM VE SANAT MERKEZİ · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM · **Başlık güncellendi** · **Özet güncellendi** · **+13 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/125b572); Proje Web Sitesi (https://www.facebook.com/share/p/19moT5ANSR/); Proje Web Sitesi (https://www.facebook.com/share/p/17Fq1LRbmm/) (+10 link) |
| `T4008-140` | `125B540` | 3. Çağrı (2024/1) | Mahremiyet Eğitimi Bilinci (MEB): Otizm Spektrum Bozukluğu Olan Çocukların Öğretmen ve Ebeveynlerine Mahremiyet Eğitimi | **Kod:** `None` → **`125B540`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/125b540) |
| `T4008-141` | `125B597` | 3. Çağrı (2024/1) | Egzersizin Renkli Yolculuğu: Özel Eğitimde Öğretmen–Öğrenci İş Birliğine Dayalı Egzersiz Programı | **Kod:** `None` → **`125B597`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/125b597) |
| `T4008-142` | `125B549` | 3. Çağrı (2024/1) | Özel Çocukların Rüyası Arıların Dünyası | **Kod:** `None` → **`125B549`** · **İl:** Belirtilmemiş → **Düzce** · **+12 URL:** Proje Web Sitesi (https://www.instagram.com/reel/DPiXXQWDI7G/); Proje Web Sitesi (https://www.instagram.com/p/DPlW0IGDeQ7/); Proje Web Sitesi (https://egundem.com/yerel/ozel-cocuklarin-ruyasi-arilarin-dunyasi-projesi-tamamlandi-f16a2cca) (+9 link) |
| `T4008-143` | `null` | 3. Çağrı (2024/1) | Özel Öğrenciler Doğanın Kucağında Bilim Yolunda İlerliyor 2 | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) |
| `T4008-146` | `126B574` | 4. Çağrı (2025/1) | Çocuğumla Yolculuğumda İlk Rehberim: Ailelerin Güçlendirilerek Özel Gereksinimli Çocukların Toplumsal Yaşama Katılımının Desteklenmesi | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM |
| `T4008-148` | `126B579` | 4. Çağrı (2025/1) | Bilim ve Sanatta Ben De Varım! | **İl:** Belirtilmemiş → **Kocaeli** · **Yürütücü/Kurum:** ELİF DİLEK — DERİNCE BİLİM VE SANAT MERKEZİ · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b579) |
| `T4008-149` | `126B527` | 4. Çağrı (2025/1) | Hayallerine Sınır Yok; Sanatla Üret Gücünü Keşfet | **+7 URL:** Haber / Duyuru (https://www.iha.com.tr/samsun-haberleri/canik-belediyesinden-ozel-proje-448073225); Haber / Duyuru (https://yerel-haberler.haberturk.com/samsun-haberleri/canik-belediyesinden-ozel-proje-118587175); Proje Web Sitesi (https://www.samsungazetesi.com/canik-belediyesine-tubitaktan-cifte-destek/amp) (+4 link) |
| `T4008-150` | `126B580` | 4. Çağrı (2025/1) | Engelleri Aşan Becerilerle Kapsayıcı Toplum Yolculuğu | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) |
| `T4008-152` | `325B435` | 4. Çağrı (2025/1) | Akçaağaç Şurubu İdrar Hastalığı ve Üre Döngüsü Bozukluklarında Düşük Proteinli Beslenme Becerilerinin Geliştirilmesi | **Kod:** `None` → **`325B435`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/325b435) |
| `T4008-153` | `126B545` | 4. Çağrı (2025/1) | Ellerim Toprakta, Ayaklarım Sahada: Özel Gereksinimli Öğrenciler İçin Beceri ve Toplumsal Katılım Projesi | **Kod:** `None` → **`126B545`** · **Yürütücü/Kurum:** NAZLI KORUK — MARDİN İL MİLLİ EĞİTİM MÜDÜRLÜĞÜ · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b545) |
| `T4008-155` | `126B549` | 4. Çağrı (2025/1) | Her Farklılık Bir Tat, Her Tat Bir Fırsat: Otizmli Gençler Sürdürülebilir Mutfakta Beceriden İstihdama Yeşeren Bir Yolculuk Başlatıyor | **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b549) |
| `T4008-156` | `325B445` | 4. Çağrı (2025/1) | Okul Dışı Öğrenme Ortamı Olan Bilim Merkezlerinde Kapsayıcı Eğitim Uygulamaları Tasarımı | **Kod:** `None` → **`325B445`** · **Yürütücü/Kurum:** HÜSEYİN ATAKAN KOÇAK — KONYA BÜYÜKŞEHİR BELEDİYESİ · **Kurum Türü:** Özel Eğitim / Resmî Okul → Belediye · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/325b445) |
| `T4008-157` | `126B551` | 4. Çağrı (2025/1) | Yeniden Başlasın: Ekoterapi İle Psikososyal Güçlenme | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b551) |
| `T4008-160` | `126B542` | 4. Çağrı (2025/1) | Bozkırda Matematik Çiçekleriyle El Ele: Teknolojiyle Harmanlanmış Disiplinler Arası Bir Öğrenme Deneyimi | **İl:** Belirtilmemiş → **Balıkesir** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b542) |
| `T4008-161` | `325B433` | 4. Çağrı (2025/1) | Doğa ve Sanatın İzinde Engelleri Aşıyoruz | **İl:** Belirtilmemiş → **Manisa** · **Yürütücü/Kurum:** MELİS ALTUN — YUNUSEMRE BELEDİYESİ · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → Belediye · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/325b433) |
| `T4008-162` | `126B463` | 4. Çağrı (2025/1) | Engelsiz Yaşam İçin Doğa Yolculuğu-2 | **+6 URL:** Proje Web Sitesi (https://www.instagram.com/p/DXrWfwFjOeL/); Proje Web Sitesi (https://www.facebook.com/andirinpostasi/posts/kahramanmara%C5%9F-il-mill%C3%AE-e%C4%9Fitim-m%C3%BCd%C3%BCrl%C3%BC%C4%9F%C3%BC-taraf%C4%B1ndan-haz%C4%B1rlanan-%C3%B6zel-%C3%B6%C4%9Frenciler-i%C3%A7/1568523875281237/); Haber / Duyuru (https://www.marastanhaber.com.tr/tubitaktan-kahramanmarasa-destek-engelsiz-yasam-icin-2-proje-kabul-edildi-82079h.htm) (+3 link) |
| `T4008-163` | `126B466` | 4. Çağrı (2025/1) | Özel Eğitim Anaokulu Öğretmenlerinin Doğrudan Öğretime Dayalı Drama (DÖDD) ve Web 2.0 Entegrasyonu İle Sosyal Beceri Öğretimi Yeterliliklerinin Geliştirilmesi | **Kod:** `None` → **`126B466`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b466) |
| `T4008-164` | `126B417` | 4. Çağrı (2025/1) | Öğrenme Güçlüğünü Biliyorum Öğrencimi Destekliyorum | **İl:** Belirtilmemiş → **İstanbul** · **Yürütücü/Kurum:** YILMAZ KOÇ — BEŞİKTAŞ BİLİM VE SANAT MERKEZİ · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b417) |
| `T4008-165` | `126B498` | 4. Çağrı (2025/1) | Engelsiz Zihinlerle Arkeolojik Keşifler | **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b498) |
| `T4008-166` | `126B420` | 4. Çağrı (2025/1) | Meslekleri Tanıyorum, İşimi Seçiyorum: Meslek Okullarına Meslek Atölyeleri | **+2 URL:** Haber / Duyuru (https://stream.interpress.com/temp/4fb5b69b-dabe-4796-82a4-3994e11c86cc.html); TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b420) |
| `T4008-167` | `126B502` | 4. Çağrı (2025/1) | Kapsayıcı Bilim Atölyeleri: Birlikte Keşfediyoruz | **Kod:** `None` → **`126B502`** · **Yürütücü/Kurum:** NUR SEDA KARAKOÇ — SAMSUN BÜYÜKŞEHİR BELEDİYESİ · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → Belediye · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b502) |
| `T4008-168` | `126B428` | 4. Çağrı (2025/1) | Kapsayıcı Sınıflarda Drama Uygulamaları | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM |
| `T4008-169` | `126B503` | 4. Çağrı (2025/1) | Kendi Kanatlarını Keşfeden Çocuklar: Sosyal Beceriler ve Öz Bakım Becerileri Yolculuğu | **Kod:** `None` → **`126B503`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b503) |
| `T4008-170` | `126B479` | 4. Çağrı (2025/1) | Beslenme Problemlerinin Üstesinden Gelebiliriz; Otizmli Çocuklarda Beslenme İle İlişkili Sorunları İyileştirmeye Yönelik Bir Ebeveyn Eğitim Programı | **Kod:** `None` → **`126B479`** · **İl:** Belirtilmemiş → **Aydın** · **Yürütücü/Kurum:** AYŞE KÜBRA SÖYLER — AYDIN ADNAN MENDERES Ü. · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → Üniversite · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b479) |
| `T4008-171` | `126B401` | 4. Çağrı (2025/1) | Dokun–Gör–Yap Yaklaşımlarıyla Bilimle Tanışıyorum | **Kod:** `None` → **`126B401`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b401) |
| `T4008-172` | `126B480` | 4. Çağrı (2025/1) | Becerikli Kalpler | **+2 URL:** Haber / Duyuru (https://www.nnchaber.com/ozel-gereksinimli-cocuklar-icin-becerikli-kalpler-bucak-ta-basladi); TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b480) |
| `T4008-173` | `126B410` | 4. Çağrı (2025/1) | Gökyüzünden Toprağa; Engelsiz Bilim | **Kod:** `None` → **`126B410`** · **İl:** Belirtilmemiş → **Samsun** · **Yürütücü/Kurum:** SEDA ACAR — VEZİRKÖPRÜ BELEDİYESİ · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → Belediye · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b410) |
| `T4008-174` | `126B482` | 4. Çağrı (2025/1) | Tuvalden Sahaya: Sanat ve Spor Akademisi | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) |
| `T4008-176` | `126B335` | 4. Çağrı (2025/1) | Öğretmenin Dijital Asistanı: DEHB'li Çocuklar İçin Yapay Zekâ Destekli Öğretim Tasarımı | **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b335) |
| `T4008-177` | `126B206` | 4. Çağrı (2025/1) | Matematik Evde Başlar: Diskalkulik Çocuklar ve Aileler Matematiği Yeniden Keşfediyor | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM |
| `T4008-178` | `126B337` | 4. Çağrı (2025/1) | Güçlükleri Aşma Yolunda Sosyal Keşif Yolculuğu-2 | **Kod:** `None` → **`126B337`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b337) |
| `T4008-179` | `126B209` | 4. Çağrı (2025/1) | Doğaya Özel Dokunuş: Özel Gereksinimli Öğrencilerle Sürdürülebilir Çevre ve Gönüllülük Yolculuğu | **Kod:** `None` → **`126B209`** · **İl:** Belirtilmemiş → **Kırşehir** · **Yürütücü/Kurum:** EMİNE YALMAN — KIRŞEHİR İL MİLLİ EĞİTİM MÜDÜRLÜĞÜ · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b209) |
| `T4008-180` | `126B338` | 4. Çağrı (2025/1) | N.E.F.E.S. - Sp (Nitelikli Eğitimle Farkındalık, Erişilebilir Solunum: Serebral Palsi): Oyunlaştırılmış Solunum Ve Postür Farkındalık Eğitim Modeli | **Kod:** `None` → **`126B338`** · **İl:** Belirtilmemiş → **İstanbul** · **Yürütücü/Kurum:** RASMİ MUAMMER — YEDİTEPE Ü. SAĞLIK BİLİMLERİ F. FİZYOTERAPİ VE REHABİLİTASYON B. (ortak: TSÇV) · **Kurum Türü:** Kamu Kurumu / HEM / Vakıf → Üniversite · **Başlık güncellendi** · **Özet güncellendi** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b338) |
| `T4008-181` | `126B217` | 4. Çağrı (2025/1) | STREAM Yaklaşımı ve Yapay Zekâ: Özel Eğitim Öğretmenlerine Özel Eğitim Programı (ÖZDEĞER) | **Kod:** `None` → **`126B217`** · **+4 URL:** Proje Web Sitesi (https://www.instagram.com/ozdeger2026/); Proje Web Sitesi (https://ozdeger.mcbu.edu.tr/); Proje Web Sitesi (https://ozdeger.mcbu.edu.tr/katilimcilar.php) (+1 link) |
| `T4008-183` | `126B276` | 4. Çağrı (2025/1) | Orta–Ağır Zihinsel Yetersizliği Olan Öğrenciler İçin Uygulama Evinde Yaşam Becerileri ve Aile Eğitimi | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) |
| `T4008-184` | `126B351` | 4. Çağrı (2025/1) | Doğa Seninle Güzel, Bilim Seninle Özel | **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b351) |
| `T4008-185` | `126B159` | 4. Çağrı (2025/1) | İklimde Yeşeren Özel Umutlar | **Kod:** `None` → **`126B159`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b159) |
| `T4008-186` | `126B279` | 4. Çağrı (2025/1) | Okuma Güçlüğüyle Baş Etmek: Öğrenciler ve Öğretmenler İçin Kapsayıcı ve Uygulamalı Yaklaşımlar | **İl:** Belirtilmemiş → **Diyarbakır** · **Yürütücü/Kurum:** ZÜLFÜ ÖZKAN — DİYARBAKIR İL MİLLİ EĞİTİM MÜDÜRLÜĞÜ · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) |
| `T4008-187` | `126B353` | 4. Çağrı (2025/1) | Doğa Her Çocuğu Kucaklar; Kapsayıcı Çevre Eğitimi | **Kod:** `None` → **`126B353`** · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM · **+4 URL:** Haber / Duyuru (https://hakmyo.kocaeli.edu.tr/haberler/tubitak-4008-kapsaminda-kapsayici-cevre-egitimi-e85); Haber / Duyuru (https://izmitmyo.kocaeli.edu.tr/haberler/tubitak-4008-projesi-kapsaminda-ozel-gereksinimli-cocuklara-doga-ve-surdurulebilir-uretim-egitimi-57d); Proje Web Sitesi (https://www.instagram.com/p/DYfrN3EAJnB/?igsh=MXB5Z3p6N3JybjR0Zg) (+1 link) |
| `T4008-188` | `126B192` | 4. Çağrı (2025/1) | STEAM İle Deneyimsel Öğrenme: OSB'li Mucitlerle Bilime Yolculuk | **Kod:** `None` → **`126B192`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b192) |
| `T4008-189` | `126B333` | 4. Çağrı (2025/1) | Bağımsız Hareket, Dijital Üretkenlik: Görme Engelli Kamu Çalışanları İçin Yapay Zekâ Temelli Uygulamalar | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → Özel Eğitim / Resmî Okul |
| `T4008-190` | `126B203` | 4. Çağrı (2025/1) | STEM İle Kuraklığa Dokunuyorum: Özel Eğitim Öğrencileri İçin Uygulanabilir Bir Farkındalık Modeli | **Kod:** `None` → **`126B203`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b203) |
| `T4008-192` | `126B039` | 4. Çağrı (2025/1) | Sarsıntıyı Tanıyorum, Kendimi Koruyorum | **Kod:** `None` → **`126B039`** · **İl:** Belirtilmemiş → **İstanbul** · **Yürütücü/Kurum:** SELİM ÖZTÜRK — İSTANBUL MALTEPE İLÇE MİLLİ EĞİTİM MÜDÜRLÜĞÜ · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b039) |
| `T4008-193` | `126B085` | 4. Çağrı (2025/1) | Geleceğe Kök Salan Özel Adımlar | **Kod:** `None` → **`126B085`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b085) |
| `T4008-194` | `126B088` | 4. Çağrı (2025/1) | Çiğdem Der Ki: Başka Bir Dünya Mümkün | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → BİLSEM · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b088) |
| `T4008-195` | `126B096` | 4. Çağrı (2025/1) | Kapsayıcı Eğitimde Teknolojik Dönüşüm: Sınıf Öğretmenleri İçin Yapay Zekâ ve Dijital Empati | **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b096) |
| `T4008-196` | `126B099` | 4. Çağrı (2025/1) | Zihinsel Engelli Bireylere Yönelik Kent Okuryazarlığı ve Güvenli Mekânsal İletişim Eğitimi Projesi | **Kod:** `None` → **`126B099`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b099) |
| `T4008-197` | `126B103` | 4. Çağrı (2025/1) | Öğretmen Adaylarının Kapsayıcı Eğitimde Farkındalığını Artırma Eğitimi: Sınıfımda Herkes Öğrenir | **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b103) |
| `T4008-199` | `126B269` | 4. Çağrı (2025/1) | STEM İle Duyudan Algoritmaya: Duyu-Kod Atölyesi | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) |
| `T4008-206` | `126B461` | 4. Çağrı (2025/1) | Kırıkkale İl MEM 4008 Projesi (Sanat/Drama ve Bağımsız Yaşam Odaklı) | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) |
| `T4008-207` | `126B508` | 4. Çağrı (2025/1) | Gökyüzüne İz Bırakan Zihinler (GÖKİZ) | **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) |
| `T4008-210` | `124B340` | 2. Çağrı (2023/1) | Dijital İz'imin Farkındayım | **Kod:** `None` → **`124B340`** · **Çağrı:** 4. Çağrı (2025/1) → 2. Çağrı (2023/1) · **İl:** Belirtilmemiş → **Bursa** · **Yürütücü/Kurum:** YASEMİN KIVRAK — MİLLİ EĞİTİM BAKANLIĞI - BURSA İL MİLLİ EĞİTİM MÜDÜRLÜĞÜ · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → MEB (İl/İlçe MEM) · **Seri:** Dijital İz'imin Farkındayım (2.0) → Dijital İz'imin Farkındayım (1–2) · **Başlık güncellendi** · **Özet güncellendi** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/124b340) |
| `T4008-211` | `126B460` | 4. Çağrı (2025/1) | Disiplinlerarası Sanat Atölyeleri İle Renklenen Hayaller | **Kod:** `None` → **`126B460`** · **İl:** Belirtilmemiş → **Mardin** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b460) |
| `T4008-212` | `325B471` | 4. Çağrı (2025/1) | Özel Eğitim Öğretmen Adaylarının STEAM Temelli Keşif ve Tasarım Macerası | **Kod:** `None` → **`325B471`** · **Yürütücü/Kurum:** YILMAZ SARIER — ESKİŞEHİR ODUNPAZARI İLÇE MİLLİ EĞİTİM MÜDÜRLÜĞÜ · **Kurum Türü:** Üniversite → MEB (İl/İlçe MEM) · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/325b471) |
| `T4008-213` | `126B189` | 4. Çağrı (2025/1) | Özel Adımlarla Fark Ediyorum, Tehlike Var Biliyorum | **Kod:** `None` → **`126B189`** · **İl:** Belirtilmemiş → **Kırşehir** · **Yürütücü/Kurum:** DENİZ AKDAL — KIRŞEHİR AHİ EVRAN Ü. EĞİTİM F. · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → Üniversite · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b189) |
| `T4008-214` | `126B185` | 4. Çağrı (2025/1) | Engelleri Bilimle Aşalım | **Kod:** `None` → **`126B185`** · **İl:** Belirtilmemiş → **İstanbul** · **Yürütücü/Kurum:** YUSUF SERHAT YAZICI — İSTANBUL FATİH BELEDİYESİ · **Kurum Türü:** Belirtilmemiş / Portal Kaydı → Belediye · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b185) |
| `T4008-215` | `126B473` | 4. Çağrı (2025/1) | Farkı Fark Etmek: Okul Öncesi Dönemde Kapsayıcı Eğitim | **Kod:** `None` → **`126B473`** · **+1 URL:** TÜBİTAK Proje Kartı (https://4000.tubitak.gov.tr/4008/126b473) |
