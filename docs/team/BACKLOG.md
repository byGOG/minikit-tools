# MiniKit ortak iş listesi

Koordinatör her turda bu listedeki somut işlerden bağımsız olanları ajanlara dağıtır. Durumlar: hazırlanıyor → doğrulanıyor → tamamlandı. Yeni işin tetikleyicisi ve kabul ölçütü yazılır; yalnız varsayıma dayalı işler açık olarak tutulmaz.

| İş | Sahip | Kapsam ve kabul ölçütü | Durum |
|---|---|---|---|
| TEAM-001 | Koordinatör | Üç geçerli TOML rolü, proje concurrency sınırı, dosya sahipliği ve çalışma döngüsü | Tamamlandı |
| DEV-001 | Geliştirme | QR girdisi değişince bekleyen eski üretim sonucu gösterilmez; sonraki üretim doğru indirilir | Tamamlandı |
| CONTENT-001 | SEO/içerik | Büyük harf örneği 50 dilde gerçek fonksiyonla eşleşir; JSON karşılaştırma örneği gerçek JSON Pointer çıktısını gösterir | Tamamlandı |
| CONTENT-002 | SEO/içerik | Üç JSON/YAML rehberinde mevcut çevrilmiş girdi/sayı sınırları 50 dilde görünür | Tamamlandı |
| QA-001 | Kalite/güvenlik | Aynı PR güncellemeleri birbirini iptal eder; PR ve main yayın grupları farklıdır | Tamamlandı |
| QA-002 | Kalite/güvenlik | Markdown önizlemesi dış kaynak isteği/çalıştırılabilir HTML taşımaz; iframe sandbox ve CSP testi iki motorda geçer | Tamamlandı |

## Rol genişletme — 27 Ekim 2026

| İş | Sahip | Kabul ölçütü | Durum |
|---|---|---|---|
| TEAM-002 | Koordinatör | Yeni araç geliştirici ve ürün araştırma/UX/analitik rolleri tanımlı; yedi profil geçerli; aynı anda üç uzman sınırı korunuyor | Tamamlandı |

Yeni araç geliştirme işine başlarken katalogda bulunmayan adaylar ürün araştırmasıyla değerlendirilir. Kullanıcı seçimi ekibe bıraktığında koordinatör uygun adayı seçip geliştirici, içerik ve kalite işlerini tamamlatır.

## Sonraki tur adayları

- GitHub’daki mevcut Dependabot bağımlılık/Actions güncelleme önerilerini uyumluluk açısından incelemek; ana sürüm geçişlerini test etmeden birleştirmemek.
- Kullanıcı yeni hedef verdiğinde somut işler eklenecek. Henüz doğrulanmamış büyüme veya gelir varsayımları otomatik geliştirme işi değildir.
- Zamanlanmış çalışma sıklığı kullanıcı tercihine göre ayrıca belirlenir; bu dosya bir zamanlayıcı değildir.

## İlk turun doğrulaması

108 birim testi, 53 dil/SEO testi ve 192 Chromium/WebKit testi geçti (toplam 353). Üç TOML rolü ve concurrency ayarı parse edilerek doğrulandı. PR/main concurrency anahtarlarının ayrıldığı ayrıca kontrol edildi. Astro check: sıfır hata, uyarı ve ipucu. İlk yerel geniş tarayıcı turu zaman aşımına uğramıştı; odaklı dört test ve sonraki tam 192 testlik tur başarılı tamamlandı.

Koordinatörün PR/CI ve canlı yayın doğrulaması sonuç raporunda saklanır.

Rol genişletmesi: yedi TOML profilinin zorunlu alanları, benzersiz adları, dosya/rol adı eşleşmesi, doküman bağlantıları ve üç uzman sınırı doğrulandı. Geliştirme, içerik ve kalite ajanları rol sınırlarını salt okunur olarak inceledi; gerekli bir düzeltme bulmadı. Bu tur uygulama kodunu veya araç kataloğunu değiştirmez.

## Yeni araç turu — 27 Ekim 2026

| İş | Sahip | Kabul ölçütü | Durum |
|---|---|---|---|
| TOOL-001 | Yeni araç geliştirici + içerik + kalite | Dosya SHA-256: en fazla 50 MiB, boş/ikili dosya, isteğe bağlı 64 HEX özet, eski işlem sonucunu geçersiz kılma; 50 dil ve rehber. 113 birim + 53 dil + 204 tarayıcı testi geçti. | Tamamlandı; PR #40 birleştirildi, canlıda 10 tarayıcı kontrolü geçti |

Ürün araştırması dosya SHA-256 doğrulayıcıyı seçti. Mevcut SHA aracı yalnız UTF-8 metin işler; yeni araç dosyanın özgün baytları için ayrı kullanım sağlar. Trafik/gelir üstünlüğü iddiası yok.

## Lorem Ipsum turu — 27 Ekim 2026

| İş | Sahip | Kabul ölçütü | Durum |
|---|---|---|---|
| TOOL-002 | Yeni araç geliştirici + içerik + kalite | Lorem Ipsum: 1–50 paragraf × 5–200 kelime, en fazla 10.000 kelime; tam sayım, girdi doğrulama, 50 dil, rehber, bağımsız testler ve canlı kontrol | Tamamlandı; PR #41 birleştirildi. 118 birim + 53 dil + 214 tarayıcı testi ve canlıda 8 kontrol geçti. |

## Roma rakamları turu — 27 Ekim 2026

| İş | Sahip | Kabul ölçütü | Durum |
|---|---|---|---|
| TOOL-003 | Yeni araç geliştirici + içerik + kalite | 1–3999 ↔ standart Roma rakamları, 100 karakter sınırı, geçersiz biçimleri reddetme, 50 dil, rehber, bağımsız test ve canlı kontrol | Tamamlandı; PR #42 birleştirildi. 124 birim + 53 dil + 226 tarayıcı testi ve canlıda 10 kontrol geçti. |

## Mors kodu turu — 27 Ekim 2026

| İş | Sahip | Kabul ölçütü | Durum |
|---|---|---|---|
| TOOL-004 | Yeni araç geliştirici + içerik + kalite | A–Z/0–9 iki yönlü Mors, ham 1000/6000 karakter sınırı, boş kelime ve bilinmeyen kodu reddetme, 50 dil, rehber, bağımsız test ve canlı kontrol | Tamamlandı; PR #43 birleştirildi. Linux CI 130 birim + 53 dil + 238 tarayıcı, önizleme ve canlıda 10’ar kontrol geçti. |

## CSS renk geçişi turu — 27 Ekim 2026

| İş | Sahip | Kabul ölçütü | Durum |
|---|---|---|---|
| TOOL-005 | Yeni araç geliştirici + içerik + kalite | İki HEX renk ve 0–360° tam sayı açı, güvenli önizleme/CSS kopyalama, renk seçici eşitleme, 50 dil, rehber, bağımsız test ve canlı kontrol | Tamamlandı; PR #44 birleştirildi. Linux CI 134 birim + 53 dil + 250 tarayıcı, önizleme ve canlıda 10’ar kontrol geçti. |

## CSS gölge turu — 27 Ekim 2026

| İş | Sahip | Kabul ölçütü | Durum |
|---|---|---|---|
| TOOL-006 | Yeni araç geliştirici + içerik + kalite | Tek outer/inset box-shadow, tam sayı piksel/opacity sınırları, güvenli önizleme/CSS kopyalama, 50 dil, rehber, bağımsız test ve canlı kontrol | Tamamlandı; PR #45 birleştirildi. 139 birim + 53 dil + 262 tarayıcı testi ve canlı kontroller geçti. |

## En boy oranı turu — 28 Ekim 2026

| İş | Sahip | Kabul ölçütü | Durum |
|---|---|---|---|
| TOOL-007 | Yeni araç geliştirici + içerik + kalite | 1–100000 tam sayı boyutlardan sadeleştirilmiş oran, 50 dil, rehber, bağımsız test ve canlı kontrol | Tamamlandı; PR #46 birleştirildi. 143 birim + 53 dil/SEO + 274 tarayıcı testi ve canlı kontroller geçti. |

## CSS köşe yuvarlama turu — 28 Ekim 2026

| İş | Sahip | Kabul ölçütü | Durum |
|---|---|---|---|
| TOOL-008 | Yeni araç geliştirici + içerik + kalite | Dört fiziksel köşe için 0–200px tam sayı, güvenli önizleme/CSS kopyalama, 50 dil, rehber ve bağımsız testler | Tamamlandı; PR #47 birleştirildi. 147 birim + 53 dil/SEO + 288 tarayıcı testi ve canlı kontroller geçti. |

## Metin / ikili kod turu — 28 Ekim 2026

| İş | Sahip | Kabul ölçütü | Durum |
|---|---|---|---|
| TOOL-009 | Yeni araç geliştirici + içerik + kalite | UTF-8 metin ↔ 8 bit gruplar, Unicode ve girdi sınırları, 50 dil, rehber ve bağımsız testler | Tamamlandı; PR #48 birleştirildi. 152 birim + 53 dil/SEO + 302 tarayıcı testi ve canlı kontroller geçti. |

## Kesir hesaplayıcı turu — 29 Ekim 2026

| İş | Sahip | Kabul ölçütü | Durum |
|---|---|---|---|
| TOOL-010 | Yeni araç geliştirici + içerik + kalite | İki kesirde dört işlem, tam aritmetik/sadeleştirme, sıfır ve sayı sınırları, 50 dil, rehber ve bağımsız testler | Tamamlandı; PR #49 birleştirildi. 157 birim + 53 dil/SEO + 316 tarayıcı testi ve canlı kontroller geçti. |

## Ondalıktan kesre turu — 29 Ekim 2026

| İş | Sahip | Kabul ölçütü | Durum |
|---|---|---|---|
| TOOL-011 | Yeni araç geliştirici + içerik + kalite | Nokta/virgülle sonlu ondalıktan tam sadeleştirilmiş kesir, sayı/ham girdi sınırları, 50 dil, rehber ve bağımsız testler | Tamamlandı; PR #50 birleştirildi. 162 birim + 53 dil/SEO + 330 tarayıcı testi ve canlı kontroller geçti. |

## Rastgele sayı üretici turu — 30 Ekim 2026

| İş | Sahip | Kabul ölçütü | Durum |
|---|---|---|---|
| TOOL-012 | Yeni araç geliştirici + içerik + kalite | Dahil alt/üst sınır, 1–100 tam sayı, tekrara izin verme ve Web Crypto kaynağı, 50 dil, rehber ve bağımsız testler | Tamamlandı; PR #51 birleştirildi. 167 birim + 53 dil/SEO + 346 tarayıcı testi ve canlı kontroller geçti. |

## Gösterim alan araçlara odaklanma — 1 Kasım 2026

| İş | Sahip | Kabul ölçütü | Durum |
|---|---|---|---|
| GROW-001 | Koordinatör + geliştirme + içerik + kalite | Gösterim alan yüzde, kelime ve sıralama araçlarında başlık/açıklama, örnek eylemleri, anlaşılır alanlar ve formdan sonra rehber; 50 dil ve mevcut araçlar korunur | Tamamlandı; PR #52 birleştirildi, 589 CI testi ve 22 canlı kontrol geçti. Kanıt outputs/MINIKIT-SEARCH-FOCUS-DOGRULAMA.json. |

## Kullanım içerikleri — 1 Kasım 2026

| İş | Sahip | Kabul ölçütü | Durum |
|---|---|---|---|
| GROW-002 | Koordinatör + içerik + kalite | Üç göreve yönelik özgün TR/EN rehber, iki dizin, çalışan araç bağlantıları, karşılıklı dil bağlantıları, canonical/sitemap, bağımsız örnek doğrulaması | Uygulama ve doğrulama sürüyor; son kanıt outputs/MINIKIT-USAGE-GUIDES-DOGRULAMA.json içinde tutulacak. |

## Arama başlığı ve açıklama iyileştirmesi — 6 Kasım 2026

| İş | Sahip | Kabul ölçütü | Durum |
|---|---|---|---|
| GROW-003 | Koordinatör + SEO/içerik + kalite | Mevcut sorgularla uyumlu kelime, sıralama ve yüzde aracı başlık/açıklamaları; 7 dilde 9 araç sayfası, 50 dil yapısı ve gerçek işlevler korunur | İçerik incelemesi tamamlandı; derleme, dil/SEO doğrulaması ve yayın sürüyor. Değişiklik tıklama veya sıralama garantisi değildir. |

## İçerik ve reklam incelemesi — 20 Kasım 2026

| İş | Sahip | Kabul ölçütü | Durum |
|---|---|---|---|
| GROW-004 | Koordinatör + SEO/içerik + kalite | ads.txt/crawler/index kontrolleri, gerçek örneklerle 5 dilde 15 odak araç rehberi, TR/EN çalışma yöntemi sayfaları, bağlantı ve sitemap doğrulaması, yayın sonrası AdSense yeniden incelemesi | Kaynak kontrolleri ve içerik hazır; doğrulama ve yayın sürüyor. ads.txt canlıda doğru ve HTTP200, Google canlı URL testi başarılı; manuel işlem/güvenlik raporlarında sorun yok. Onay ve sıralama kararları Google'a ait. |

## Araç başına içerik ve kullanılabilirlik — 3 Aralık 2026

| İş | Sahip | Kabul ölçütü | Durum |
|---|---|---|---|
| GROW-005 | Koordinatör + üç içerik uzmanı + bağımsız kalite | 97 mevcut aracın TR/EN adımları, gerçek örnekleri ve sorun giderme metni; 50 dil yapısal denetimi, somut çeviri düzeltmeleri, mobil/RTL akışları; CI, canlı doğrulama ve AdSense yeniden incelemesi | Uygulama ve doğrulama sürüyor. Yeni araç veya reklam etkinleştirme yok; Google onayı garanti edilmez. |
