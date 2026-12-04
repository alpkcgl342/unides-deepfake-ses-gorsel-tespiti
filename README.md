# Modül 4: Deepfake Ses ve Görsel Tespiti

> **İGÜ Genç Yazılımcılar Kulübü • ÜNİDES Projesi** — “Güvenli Dijital Gelecek: Gençler İçin Siber Güvenlik ve Yapay Zekâ Okuryazarlığı Atölyesi” 2. hafta uygulamalı atölye (8–12 Şubat 2027) için eğitim simülasyonu.

⚠️ **Bu bir eğitim simülasyonudur.** Hiçbir gerçek kurumu taklit etmez, hiçbir veri toplamaz veya kaydetmez.

| | |
|---|---|
| **Tür** | Medya Doğrulama |
| **Süre** | 5–7 dakika (grup başına) |
| **Ortam** | Salonda bu modüle ayrılmış 1 masa bilgisayarı (masaüstü/dizüstü, en az 1280 px genişlik) |
| **Hedeflenen kazanım** | Yapay zekâ destekli ses klonlama dolandırıcılıkları, görseldeki el/arka plan/ışık tutarsızlıkları ve ikinci kanaldan teyit kuralı. |

Detaylı görev tanımı: [docs/gorev-tanimi.pdf](docs/gorev-tanimi.pdf)

## Modül akışı

| Ekran | Ne olur? |
|---|---|
| **Giriş** | Senaryo tanıtılır: Kulüp başkanından iki sesli mesaj, biri gerçek biri klon. |
| **Bölüm A: Ses** | Grup iki sesli mesajı dinler → hangisinin klon olduğunu seçer → fark ettiği ipuçlarını işaretler → “Bu mesaj gelseydi ne yapardınız?” sorusunu cevaplar. |
| **A: Geri bildirim** | Doğru cevap, kayıtlar etiketli olarak tekrar dinlenebilir, ipuçlarının değerlendirmesi, doğru davranış, kırmızı bayraklar ve “ikinci kanaldan teyit” kuralı. |
| **Bölüm B: Görsel** | Grup iki fotoğrafı büyüterek inceler → hangisinin YZ üretimi olduğunu seçer → ipuçlarını işaretler. |
| **B: Geri bildirim** | YZ fotoğrafı üzerinde numaralı işaretlerle tutarsızlıklar, gerçek fotoğrafla karşılaştırma, ipucu değerlendirmesi. |
| **Sonuç** | 3 ana sorudan kaç doğru, ipucu skorları ve “Akılda kalsın” maddeleri. **120 sn** işlem yapılmazsa modül kendiliğinden başa döner. |

- Gerçek/YZ dosyaları her grupta **A/B yerlerine rastgele** dağıtılır; önceki grup cevabı söylese bile işe yaramaz.
- Sağ üstteki **↺ Baştan başla** ve sonuç ekranındaki **Yeni grup için baştan başla** tüm cevapları siler.

## Masa bilgisayarında çalıştırma

1. Repoyu bilgisayara indirin (`git clone` veya GitHub → Code → Download ZIP).
2. `index.html` dosyasına **çift tıklayın** (Chrome veya Edge). İnternet gerekmez.
3. **F11** ile tam ekran yapın.
4. Ses için hoparlör veya kulaklık bağlı olduğunu kontrol edin.

> Çift tıklamayla ses/görsel açılmazsa klasörde terminal açıp `npx serve .` çalıştırın ve verilen adresi açın.

## Medya hazırlama (yapılması gereken)

Modül, aşağıdaki dosyalar eklenene kadar ekranda “dosya bulunamadı” uyarısı gösterir.

| Dosya | İçerik |
|---|---|
| `assets/ses/gercek.m4a` | Ekip üyesinin **gerçek** ses kaydı (15–25 sn), Windows Ses Kaydedici ile |
| `assets/ses/klon.wav` | Aynı metnin, aynı kişinin sesinden **yapay zekâ ile klonlanmış** hali |
| `assets/gorsel/gercek.jpg` | Gerçek bir fotoğraf (portre veya etkinlik) |
| `assets/gorsel/yapay.jpg` | Yapay zekâ ile üretilmiş benzer bir fotoğraf |

Dosya adları farklı olacaksa `js/icerik.js` içindeki `dosya:` satırlarını güncelleyin.

**Ses kaydı için:**
- Her iki kayıtta **aynı metin** okunmalı (metin `js/icerik.js` içinde yorum satırı olarak duruyor). Böylece grup içeriğe değil sese odaklanır.
- Gerçek kaydı normal bir odada telefonla alın (doğal nefes ve oda sesi kalsın).
- Klon için bir ses klonlama aracına aynı kişinin birkaç dakikalık kaydını verip aynı metni okutun.
- Format: mp3, m4a veya wav; dosya başına ~1 MB altı.

**Görseller için:**
- Gerçek fotoğraf: Ekipten birinin (izinli) veya telifsiz bir fotoğraf.
- YZ görseli: Bir görsel üretme aracıyla benzer bir sahne. Eller, arka planda yazı ve aksesuar olan sahneler ipuçlarını daha görünür kılar.
- Format: jpg/webp, en fazla ~1600 px genişlik, dosya başına ~300 KB altı.

**Dosyalar hazır olunca:**
1. `js/icerik.js` → `ses.ipuclari` ve `gorsel.ipuclari` listelerinde `dogru: true/false` değerlerini **kendi dosyalarınıza göre** düzeltin.
2. İşaret yerlerini ayarlayın: Adres çubuğuna `index.html?ayar=1` ekleyip Bölüm B geri bildirim ekranına gelin, YZ fotoğrafında işaretlemek istediğiniz noktaya tıklayın. Ekranda çıkan `x`, `y` değerlerini `gorsel.isaretler` listesine yazın.

### ⚠️ Rıza ve etik (zorunlu)
- Ses klonu **yalnızca yazılı rızası alınmış** bir ekip üyesinin sesiyle üretilir.
- Gerçek akademisyen, yönetici veya ünlülerin sesi/yüzü **kullanılmaz**; YZ görseli gerçek bir kişiye benzetilmez.
- Klonlama aracında oluşan ses modeli, içerik üretildikten sonra **silinir**.

## Klasör yapısı
```
index.html          → ekranlar (giriş, ses, görsel, sonuç) + KVKK alt bilgisi
css/style.css       → tasarım
js/icerik.js        → TÜM metinler, ipuçları, dosya yolları ve ayarlar (düzenlenecek dosya)
js/script.js        → modül mantığı
assets/ses/         → ses dosyaları
assets/gorsel/      → fotoğraflar
docs/               → görev tanımı PDF
```

## KVKK kuralları
- ✅ Hiçbir veri bir yere gönderilmez veya kaydedilmez; cevaplar yalnızca bellekte tutulur, sayfa yenilenince silinir.
- ✅ Kullanıcının yazı yazdığı bir alan yoktur.
- ✅ `index.html` içindeki **Content-Security-Policy** satırı dışarıya her türlü isteği tarayıcı seviyesinde engeller. **Bu satırı silmeyin.**
- ✅ Harici font, CDN veya analitik yoktur.
- ✅ Her ekranın altında KVKK bilgilendirme ibaresi sabittir.
- Teslimden önce DevTools → **Network** sekmesinde dışarı giden istek olmadığını kontrol edin.

## Teslim kriterleri
- [x] Giriş → Ses → Görsel → Sonuç akışı uçtan uca çalışıyor
- [x] Tüm tuzak noktaları geri bildirim ekranlarında gösteriliyor
- [x] Dışarı giden istek yok, tarayıcıya kayıt yok
- [x] KVKK alt bilgisi tüm ekranlarda görünüyor
- [ ] Gerçek ses kaydı ve klon eklendi (rıza formu alındı)
- [ ] Gerçek ve YZ fotoğrafı eklendi
- [ ] İpuçlarının `dogru` değerleri ve işaret koordinatları dosyalara göre ayarlandı
- [ ] Salondaki masa bilgisayarında hoparlör/kulaklıkla denendi
