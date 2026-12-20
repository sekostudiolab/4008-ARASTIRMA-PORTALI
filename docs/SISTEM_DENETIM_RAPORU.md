# TÜBİTAK 4008 Stratejik Proje Analiz ve İlham Portalı — Uçtan Uca Sistem Denetim Raporu

- **Denetim Tarihi:** 2026-12-20
- **Denetim Modu:** Salt Denetim (Proje kaynak kodları ve veri dosyaları değiştirilmemiştir)
- **Denetlenen Sürüm:** 284 doğrulanmış tekil proje (`data/projects_complete.json`, `%99,0` kapsam) · Üretim derlemesi (`vite preview` @ `http://localhost:4173/`)

---

## 1. Genel Sağlık Skoru ve Özet Tablo

**Genel Sağlık Skoru:** **91 / 100** *(Üretimde yayına hazır; `0` kritik hata, `5` yüksek öncelikli veri/UX iyileştirmesi, `5` orta ve `4` düşük öncelikli bulgu tespit edildi.)*

| Denetim Alanı | Durum | Geçti | Uyarı / Orta-Düşük | Hata / Yüksek-Kritik | Kısa Özet |
| :--- | :---: | ---: | ---: | ---: | :--- |
| **1. Veri Bütünlüğü, Mükerrer & İstatistik** | ⚠️ | 14 | 3 | 3 | 284/284 benzersiz ID, 0 mükerrer kod, OPUS H10 %100 uyumlu; 2 çapraz kart URL'si, 1 virgüllü URL, 2 kesik/`?` özet var |
| **2. Derleme, Tip Güvenliği & GitHub Pages** | ✅ | 7 | 1 | 0 | `tsc --noEmit` (0 hata), `vite build` (0 hata), `base: './'`, 0 root `/` yolu, `deploy.yml` & `.gitignore` tam; 1 chunk >1200 kB uyarısı |
| **3. 6 Modül Canlı Tarayıcı & Etkileşim** | ⚠️ | 21 | 2 | 1 | 0 konsol hatası, 0 HTTP 4xx/5xx, tüm arama/filtre/sıralama/çekmece/kalıcılık çalıştı; PBS varsayılan 8'li taslak 1.551 kelime (600 sınırını aşıyor) |
| **4. Responsive (4 Boyut) & WCAG 2.1 AA** | ⚠️ | 11 | 3 | 1 | 4 ekranda 0 sayfa yatay taşması, 0 adsız buton/link, Yüksek Kontrast & A++ uyumlu; `390×844` mobilde `<dialog>` 15px sola taşıyor |
| **TOPLAM** | **91/100** | **53** | **9** | **5** | **0 Kritik · 5 Yüksek · 5 Orta · 4 Düşük** |

### Doğrulanan Temel Sayısal Metrikler (Birebir Eşleşme)
- **Toplam Tekil Proje:** `284 / 287` (`%99,0` — `1. Çağrı: 42`, `2. Çağrı: 67`, `3. Çağrı: 79`, `4. Çağrı: 96`; `T4008-144` tamamen silinmiş)
- **Dosya Eşitliği:** `data/projects_215.json` === `data/projects_complete.json` (`sha256: 4a53205a1f7c`), `data/projects_215.csv` === `data/projects_complete.csv` (`UTF-8 BOM: True`, `284` satır, `27` sütun, `0` bozuk satır)
- **YZ Merkezli (`is_ai_focused: true`):** `17` proje (`2022: 1`, `2023: 1`, `2024: 3`, `2025: 12`; `125B579`, `126B528`, `126B261` dâhil; `325B467`, `325B469`, `126B513`, `124B460` kesinlikle `false`; 0 rol/tema/yöntem tutarsızlığı)
- **Tekrar Desteklenen Seriler:** `46` kayıt / `21` benzersiz seri (`0` tek kayıtlı yetim seri)
- **Yüksek Benzerlik:** `25` proje · **Hakemli Yayın:** `13` proje · **+1 Ek Puan Potansiyeli:** `154` proje
- **Benzersiz İl:** `67` il (`Belirtilmemiş`: 4, `Türkiye Geneli`: 1)
- **`program_meta_2026.json` Stratejik Boşluk Doğrulaması:** 6 boşluğun tamamı gerçek JSON verisiyle birebir eşleşti (Yaşlılık `2/284 = %0,7`, Dil-Konuşma `6/284 = %2,1`, Çoklu/Nadir `4/284 = %1,4`, Fiziksel `14 = %4,9` / Görme `14 = %4,9` / İşitme `15 = %5,3`, Afet/Güvenlik `18/284 = %6,3`, Belediye `9/284 = %3,2`, Doğu+Güneydoğu `35/284 = %12,3`).
- **Canlı Tarayıcı Türkçe Arama Sonuçları:** `İstanbul` (`33`) === `istanbul` (`33`), `Iğdır` (`1`) === `ığdır` (`1`), `Şanlıurfa` (`2`), `126B528` (`1` — *Dijital İz'imin Farkındayım 2.0*).

---

## 2. Önceliklendirilmiş Bulgu Listesi

### 🔴 KRİTİK (`0` Bulgu)
Kritik seviyede (uygulama çökmesi, derleme hatası, mükerrer `id`/`project_code`, kırık GitHub Pages yolu veya çalışmayan ana akış) herhangi bir kusur tespit edilmemiştir.

---

### 🟠 YÜKSEK (`5` Bulgu)

#### `YUK-01` — Çapraz / Yanlış TÜBİTAK Proje Kartı Bağlantıları (2 Proje)
- **Konum / Proje ID:** `data/projects_complete.json` & `data/projects_215.json` → `T4008-027` (`222B005`) ve `T4008-108` (`125B292`)
- **Somut Kanıt:**
  - `T4008-027` (`222B005`, *Dikkatinizden Kaçmasın!*, 1. Çağrı) kaydında 3. faz projenin kart bağlantısı yer alıyor: `https://4000.tubitak.gov.tr/4008/125b462` (`TÜBİTAK 4008 Proje Kartı (125B462)`).
  - `T4008-108` (`125B292`, *Toplum Arasında Bir Köprü: Tiyatro 2*, 3. Çağrı) kaydında kendi kartına ek olarak 1. faz projenin kart bağlantısı da bulunuyor: `https://4000.tubitak.gov.tr/4008/124b301` (`TÜBİTAK 4008 Proje Kartı (124B301)`).
- **Önerilen Kesin Çözüm:** `T4008-027` içindeki yanlış `125b462` kart bağlantısı kaldırılıp (2022/1 Resmî PDF + Arşiv bağlantısı korunarak) yalnızca kendi kaynakları bırakılmalı; `T4008-108` içinden faz-1'e ait `124b301` kart linki temizlenmelidir.

#### `YUK-02` — Sonda Fazla Virgül Bulunan Bozuk Haber URL'si (1 Proje)
- **Konum / Proje ID:** `data/projects_complete.json` & `data/projects_215.json` → `T4008-123` (`125B509`, *Tarım Varsa Birlikte Varız*)
- **Somut Kanıt:** `urls[0].url` değeri `https://canakkaledemokrat.com/canakkalede-tarim-varsa-birlikte-variz-projesi-95908,` şeklinde sonunda `,` (virgül) ile bitiyor; bu bağlantı dış sitede 404/hatalı yönlendirmeye yol açar.
- **Önerilen Kesin Çözüm:** Sondaki `,` karakteri silinip `https://canakkaledemokrat.com/canakkalede-tarim-varsa-birlikte-variz-projesi-95908` yapılmalı ve CSV dosyaları yeniden üretilmelidir.

#### `YUK-03` — Mobil (`390×844`) Görünümde Detay Çekmecesinin (`<dialog>`) Sol Kenardan 15px Taşması
- **Konum:** `src/index.css` satır `182–194` (`dialog.project-drawer`)
- **Somut Kanıt:** `390×844` mobil görünümde (15px klasik kaydırma çubuğu nedeniyle `document.documentElement.clientWidth === 375px` iken) `width: min(720px, 100vw); max-width: 100vw;` kuralı `<dialog>` kutusunu `width: 390px`, `x: -15px` konumuna iterek sol kenardan `15px` kırpmaya yol açıyor.
- **Önerilen Kesin Çözüm:** `src/index.css` satır `187–188` değerleri `width: min(720px, 100%); max-width: 100%;` olarak güncellenmelidir (`100vw` yerine yüzde genişlik kaydırma çubuğu taşmasını sıfırlar).

#### `YUK-04` — Modül 5 PBS Taslak Üreticisinin Varsayılan Çıktısının 600 Kelime Sınırını Aşması (`1.551 / 600`)
- **Konum:** `src/utils/exportData.ts` satır `166–203` (`generatePbsProjectsDraft`)
- **Somut Kanıt:** Canlı testte *"Önerilen 8 Referansı Yükle"* → *"Karşılaştırmalı PBS Taslağı Oluştur"* tıklandığında özel not girilmemişse her proje için tüm `summary_and_outputs` + ~45 kelimelik varsayılan `uniqueDiff` eklenerek **`1.551 / 600 kelime`** (`Sınır aşıldı (+951 kelime kısaltılmalı)`) üretilmektedir. Kullanıcı tek tıkta ideal `510–575` bandına yakın bir taslak beklemektedir.
- **Önerilen Kesin Çözüm:** `generatePbsProjectsDraft` içinde proje sayısına (`projects.length`) göre dinamik kelime bütçesi hesaplayan kompakt özet modu (örn. toplam hedef ~540 kelime: giriş ~45 + kapanış ~45 + proje başına ~`(450 / N)` kelimelik kısa özet ve tek cümlelik özgün fark) ve isteğe bağlı *"Kompakt (510–575 Hedefli)" / "Detaylı"* mod seçimi eklenmelidir.

#### `YUK-05` — Eski Birleştirilmiş 2 Kayıtta Kesilmiş (`...`) ve Bozuk `?` Karakterli Özet
- **Konum / Proje ID:** `data/projects_complete.json` & `data/projects_215.json` → `T4008-139` (`125B572`) ve `T4008-180` (`126B338`)
- **Somut Kanıt:**
  - `T4008-139` (`125B572`, *Kırsaldan Kosmosa Bilim 3*): Özet metninde tırnak bozulması (`"...yatırımdır.? ilkesiyle"`) ve kesilmiş son (`"...okul temelli yalnızlık düzeyler..."`) mevcut.
  - `T4008-180` (`126B338`, *N.E.F.E.S. - SP*): Özet metni cümle ortasında kesilmiş (`"...Proje kap..."`).
- **Önerilen Kesin Çözüm:** Bu iki projenin `summary_and_outputs` alanı diğer 282 projedeki gibi temiz, eksiksiz, 2–3 cümlelik (kesintisiz ve `?` hatasız) kurumsal Türkçe özetle yenilenmelidir.

---

### 🟡 ORTA (`5` Bulgu)

#### `ORT-01` — Vite Üretim Paketi Chunk Boyutu Uyarısı (`1.235,76 kB > 1200 kB`)
- **Konum:** `vite.config.ts` satır `15–18`
- **Somut Kanıt:** `npm run build` çıktısında `dist/assets/index-8Uwikxds.js` (`1,235.76 kB │ gzip: 269.70 kB`) için `(!) Some chunks are larger than 1200 kB after minification` uyarısı üretiliyor.
- **Önerilen Kesin Çözüm:** `vite.config.ts` içine `build.rollupOptions.output.manualChunks` eklenerek `recharts`, `lucide-react`, `react` ve `data` ayrı önbelleklenebilir parçalara bölünmelidir.

#### `ORT-02` — Modül 3 Yatay Çubuk Grafiklerinde Y-Ekseni Etiket Kısaltmaları (`…`)
- **Konum:** `src/modules/AnalyticsTab.tsx` satır `65` (`shortenLabel`) ve `YAxis width` ayarları
- **Somut Kanıt:** Canlı tarayıcı testinde 4 yatay çubuk grafikte uzun Türkçe etiketler `…` ile kesiliyor: Tema grafiğinde `8` etiket (`Doğa, Ekoterapi, Tarım & İk…`), Tanı grafiğinde `5` etiket, Kurum grafiğinde `3` etiket, Bölge grafiğinde `1` etiket (Tooltip ve erişilebilir Veri Tablosu tam metni gösterse de görsel tarama zayıflıyor).
- **Önerilen Kesin Çözüm:** `shortenLabel` sınırları (`28` → `34–38`) ve geniş ekranda `YAxis width` değerleri artırılmalı veya 2 satırlı özel `tick` bileşeni kullanılmalıdır.

#### `ORT-03` — Analitik → Kaşif Çapraz Filtrelemesinde Sol Filtre Akordeonunun Kapalı Kalabilmesi
- **Konum:** `src/modules/ProjectExplorerTab.tsx` satır `93` (`FilterGroup`)
- **Somut Kanıt:** `FilterGroup` yalnızca ilk mount anında `useState(defaultOpen || selected.length > 0)` ile açılıyor; `selected.length` sonradan dışarıdan (çapraz filtre) değiştiğinde ilgili akordeon grubu kapalı kalabiliyor (üstteki aktif çip yine de gösteriliyor).
- **Önerilen Kesin Çözüm:** `FilterGroup` içinde `useEffect(() => { if (selected.length > 0) setOpen(true); }, [selected.length]);` eklenmelidir.

#### `ORT-04` — Kök Klasörde Stale (`215` Satırlık) CSV Dosyası ve Çift Kopya Veri/Betik Riski
- **Konum:** `kit_data_projects_215.csv` (`215` satır, `sha256: 6ef6c1b38b8a`), ayrıca çift kopyalar: `data/projects_215.json` ↔ `data/projects_complete.json`, `data/projects_215.csv` ↔ `data/projects_complete.csv`, `data/fetch_missing_4008.py` ↔ `docs/fetch_missing_4008.py`
- **Somut Kanıt:** `kit_data_projects_215.csv` dosyası hâlâ 215 eski kayıt içeriyor (güncel 284 kayıtlı CSV ile uyumsuz). Çift kopyalar gelecekte güncelleme sırasında sürüm kayması (drift) riski taşır.
- **Önerilen Kesin Çözüm:** `kit_data_projects_215.csv` kaldırılmalı veya güncel 284 satırla senkronize edilmeli; `docs/fetch_missing_4008.py` tek kaynağa (`scripts/fetch_missing_4008.py` veya `data/fetch_missing_4008.py`) indirilmelidir.

#### `ORT-05` — Sıfırlama Butonu Etiket Tutarsızlığı ve `skip-link` Yerleşimi
- **Konum:** `src/modules/ProjectExplorerTab.tsx` satır `518` (`Sıfırla`) vs. satır `748` (`Tüm Filtreleri Temizle`); `src/components/PortalHeader.tsx` satır `39` (`<a href="#main-content" className="visually-hidden skip-link">`)
- **Somut Kanıt:** Sol filtre başlığında `"Sıfırla"`, sonuç üst şeridinde `"Tüm Filtreleri Temizle"` yazıyor. Ayrıca skip-link `<header>` içinde yer aldığından `<header>` öncesi kontrol eden otomatik denetleyiciler tarafından atlanabiliyor.
- **Önerilen Kesin Çözüm:** İki düğmede tutarlı etiket (`Filtreleri Temizle` / `Tüm Filtreleri Temizle`) kullanılmalı ve `skip-link` `App.tsx` içinde `<header>` hemen öncesine (sayfanın ilk odak durağına) taşınmalıdır.

---

### 🔵 DÜŞÜK (`4` Bulgu)

#### `DUS-01` — Kalan 4 Kodsuz (`project_code: null`) ve 4 `"Belirtilmemiş"` İl Kaydı
- **Konum / Proje ID:**
  - Kodsuz 4 kayıt: `T4008-050`, `T4008-093`, `T4008-143`, `T4008-145` (arayüzde `getDisplayCode` null-safe çalışıyor, tablo sıralamasında hata yok).
  - `"Belirtilmemiş"` 4 il: `T4008-009` (`222B040`), `T4008-110` (`125B328`), `T4008-114` (`125B356`), `T4008-118` (`125B443`); ayrıca `T4008-156` (`325B445`, Konya BB) `"Türkiye Geneli"` olarak etiketli.
- **Önerilen Kesin Çözüm:** Bir sonraki TÜBİTAK arşiv kontrolünde bu 4 okul/kurumun il bilgisi (örn. Abdulkadir İmral Kızılay Anaokulu, TOBB BİLSEM, Hacı Hidayet Türkseven ÖEUO) resmî kayıtlardan teyit edilip eklenebilir.

#### `DUS-02` — Başlığında `-2` / `3` Geçen Ancak 4008 Arşivinde Tek Kayıtlı 2 Proje
- **Konum / Proje ID:** `T4008-042` (`122B882`, *Tarım Engel Tanımaz ...-2*) ve `T4008-139` (`125B572`, *Kırsaldan Kosmosa Bilim 3*).
- **Somut Kanıt:** Önceki aşamaları 4008 kapsamında yer almadığı için `is_recurring_series: false` bırakılmış (doğru karar; yetim 1 kayıtlı seri oluşmamış). Ayrıca `T4008-066` (`124B088`, Antalya Serik MEM, *STEM İle Güçlükleri Aşıyoruz*) ile `T4008-001` (*STEM İle Engelleri Aşıyoruz*, Kastamonu MEM) başlık benzerliği `0,873` olmakla birlikte farklı il ve yürütücülere ait bağımsız projelerdir.
- **Önerilen Kesin Çözüm:** Değişiklik gerekmez; veri hijyeni notu olarak dokümante edilmesi yeterlidir.

#### `DUS-03` — `localStorage` Geçersiz ID (`T4008-144`) Temizliğinin Otomatik Birim Test Kapsamı
- **Konum:** `src/hooks/usePortalState.ts` satır `17–45` (`sanitizeState`)
- **Somut Kanıt:** Kod incelemesi `basketIds`, `comparisonNotes` ve `aiNotes` alanlarının başlangıçta ve JSON geri yüklemede `PROJECTS_BY_ID.has(id)` ile temizlendiğini doğruladı; ancak tarayıcı sandbox politikası canlı `localStorage` enjeksiyonunu kısıtladığı için otomatik birim test mevcut değil.
- **Önerilen Kesin Çözüm:** İsteğe bağlı olarak küçük bir Node/Vitest testiyle `sanitizeState` + `matchesTurkishSearch` + `generatePbsProjectsDraft` fonksiyonları CI'a bağlanabilir.

#### `DUS-04` — Yüksek Kontrast Modunda Recharts Eksen Renklerinin `#334155` Kalması
- **Konum:** `src/modules/AiLabTab.tsx` ve `src/modules/AnalyticsTab.tsx` (`XAxis` / `YAxis` `tick={{ fill: '#334155' }}`)
- **Somut Kanıt:** Beyaz zemin üzerinde `#334155` WCAG AAA kontrastını (~11,5:1) zaten geçiyor, ancak `data-contrast="high"` modunda diğer tüm metinler saf `#000000` olurken grafik eksenleri koyu gri kalıyor.
- **Önerilen Kesin Çözüm:** `highContrast` prop'u veya `var(--text-primary)` ile grafik eksen metinleri yüksek kontrast modunda `#000000` yapılabilir.

---

## 3. Otomatik Onarım Planı (Onayınızla Uygulanacak Sıra)

Onay verdiğinizde aşağıdaki 4 adımı tek seferde, sıfır regresyonla uygulayıp yeniden derleyebilirim:

1. **Veri Hijyeni Onarımı (`YUK-01`, `YUK-02`, `YUK-05`):**
   - `T4008-027` (`222B005`) ve `T4008-108` (`125B292`) çapraz kart URL'lerini düzelt.
   - `T4008-123` (`125B509`) URL sonundaki fazla virgülü kaldır.
   - `T4008-139` (`125B572`) ve `T4008-180` (`126B338`) kesilmiş/`?` karakterli özetlerini temiz tam cümlelerle güncelle.
   - `data/projects_complete.json`, `data/projects_215.json`, `data/projects_complete.csv`, `data/projects_215.csv` dosyalarını yeniden senkronize et ve eski `kit_data_projects_215.csv` dosyasını temizle/güncelle (`ORT-04`).
2. **Mobil `<dialog>` ve Erişilebilirlik Düzeltmesi (`YUK-03`, `ORT-05`, `DUS-04`):**
   - `src/index.css` içinde `dialog.project-drawer` genişliğini `min(720px, 100%)` yaparak `390×844` sol taşmayı gider.
   - `skip-link` öğesini `App.tsx` içinde `<header>` öncesine al, sıfırlama düğme etiketlerini tutarlı yap ve yüksek kontrastta grafik eksenlerini `var(--text-primary)` ile besle.
3. **PBS Taslak Üretici ve Grafik/Filtre İyileştirmesi (`YUK-04`, `ORT-02`, `ORT-03`):**
   - `src/utils/exportData.ts` içindeki `generatePbsProjectsDraft` fonksiyonunu 8 referans proje seçili olsa bile varsayılan olarak **510–575 kelime bandına** oturacak kompakt modla (ve isteğe bağlı "Detaylı" anahtarıyla) güncelle.
   - `ProjectExplorerTab.tsx` `FilterGroup` akordeonunu dışarıdan çapraz filtre geldiğinde otomatik aç; `AnalyticsTab.tsx` yatay grafik eksen genişliklerini iyileştir.
4. **Chunk Bölme ve Son Doğrulama (`ORT-01`):**
   - `vite.config.ts` içine `manualChunks` ekleyerek 1200 kB chunk uyarısını gider.
   - `npx.cmd tsc --noEmit` + `npm.cmd run build` ile sıfır hata ve sıfır uyarı doğrula.
