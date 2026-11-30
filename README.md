# Modül 4: Deepfake Ses ve Görsel Tespiti

> **İGÜ Genç Yazılımcılar Kulübü • ÜNİDES Projesi** — “Güvenli Dijital Gelecek: Gençler İçin Siber Güvenlik ve Yapay Zekâ Okuryazarlığı Atölyesi” 2. hafta uygulamalı atölye (8–12 Şubat 2027) için eğitim simülasyonu.

⚠️ **Bu bir eğitim simülasyonudur.** Hiçbir gerçek kurumu taklit etmez, hiçbir veri toplamaz veya kaydetmez.

| | |
|---|---|
| **Tür** | Medya Doğrulama |
| **Süre** | 5–7 dakika |
| **Zorluk** | Zor (içerik üretimi nedeniyle) |
| **Hedeflenen kazanım** | Yapay zekâ destekli ses klonlama dolandırıcılıkları, görseldeki el/arka plan/ışık tutarsızlıkları ve ikinci kanaldan teyit kuralı. |
| **Sorumlu** | _(doldurulacak)_ |
| **Son teslim** | 15 Ocak 2027 |

Detaylı görev tanımı: [docs/gorev-tanimi.pdf](docs/gorev-tanimi.pdf)

## Amaç
Katılımcının ses ve görsellerde yapay zekâ üretimine işaret eden ipuçlarını tanıması ve daha önemlisi “ses/görüntü ne kadar gerçek görünürse görünsün, para veya şifre isteğini başka bir kanaldan teyit et” alışkanlığını kazanması hedeflenir.

Ana mesaj: “Deepfake’i her zaman kulakla/gözle yakalayamazsın. Asıl savunma, ikinci kanaldan teyittir.”

## Kullanıcı akışı (3 adım)
1. **Senaryo Ekranı:** Kullanıcı ses kayıtlarını dinler ve görselleri yakınlaştırarak inceler.
2. **Karar / Etkileşim:** Her çift için “Hangisi yapay zekâ üretimi?” sorusu cevaplanır ve ipuçları çoklu seçimle işaretlenir (ör. tekdüze tonlama, nefes sesi yok, anormal parmak sayısı, bozuk yazı, ışık-gölge tutarsızlığı).
3. **Anında Geri Bildirim:** Doğru cevap ve ipuçları görselin üzerinde işaretlenerek gösterilir; “ikinci kanaldan teyit” kuralı vurgulanır.

## Tuzak noktaları
| Tuzak | Nasıl fark edilir? |
|---|---|
| Ses: tekdüze tonlama | Klon seslerde duygu ve vurgu genelde düz, cümle sonları yapaydır. |
| Ses: nefes ve ortam sesi | Gerçek kayıtlarda nefes, yutkunma ve arka plan sesi olur; klonlarda çoğu zaman eksiktir ya da tutarsızdır. |
| Ses: aciliyet + para/şifre isteği | Teknik ipuçlarından bağımsız olarak, acil para veya şifre isteyen her mesaj başka bir kanaldan (bilinen numarayı arayarak) teyit edilmelidir. |
| Görsel: eller ve detaylar | Fazla/eksik parmak, birbirine karışmış takılar, asimetrik gözlük veya küpe. |
| Görsel: arka plan ve yazılar | Bulanık veya mantıksız arka plan, okunamayan ya da anlamsız tabela/yazılar. |
| Görsel: ışık ve gölge | Yüzdeki ışığın yönü ile gölgelerin uyumsuz olması, aşırı pürüzsüz cilt. |

## Teknoloji
- **HTML + CSS + JavaScript**

## Klasör yapısı
```
index.html
css/style.css
js/script.js
assets/        → görseller, ses dosyaları, logolar
docs/          → görev tanımı PDF
```

## KVKK kuralları (zorunlu)
- ❌ Hiçbir veri bir yere gönderilmez veya kaydedilmez (isim, numara, e-posta, şifre, IP…).
- ❌ Harici bağlantı yok: analitik, Google Fonts, CDN.
- ❌ Gerçek kurum/banka/marka logosu veya tasarımı kopyalanmaz; kurgusal isimler kullanılır.
- ❌ Gerçek tarayıcı izinleri (konum, kamera, rehber) istenmez.
- ✅ Her ekranın altında: “Bu ekran İGÜ Genç Yazılımcılar Kulübü ÜNİDES Projesi kapsamında eğitim simülasyonu amacıyla hazırlanmıştır. Hiçbir veriniz kaydedilmemektedir.”
- ✅ Teslimden önce DevTools → **Network** sekmesinde dışarı giden istek olmadığı kontrol edilir.

## Kontrol noktaları
| Tarih | Beklenen |
|---|---|
| 7 Aralık 2026 | Geliştirmeye başlama |
| 18 Aralık 2026 | 1. kontrol: 3 adımlı akış çalışıyor |
| 8 Ocak 2027 | 2. kontrol: içerik ve tasarım tamam |
| 15 Ocak 2027 | Son teslim + KVKK denetimi |
| 29 Ocak 2027 | 100 telefonla saha testi |

## Teslim kriterleri
- [ ] 3 adımlı akış uçtan uca çalışıyor
- [ ] Tüm tuzak noktaları geri bildirim ekranında doğru gösteriliyor
- [ ] Android + iOS telefonda ve 1 dizüstünde test edildi
- [ ] Network sekmesinde dışarı giden istek yok (ekran görüntüsü)
- [ ] KVKK alt bilgisi tüm ekranlarda görünüyor
