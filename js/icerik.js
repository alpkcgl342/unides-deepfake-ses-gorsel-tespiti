/* =====================================================================
 * Modül 4: Deepfake Ses ve Görsel Tespiti — İÇERİK VE AYARLAR
 * ---------------------------------------------------------------------
 * Ekranda görünen bütün metinler ve medya dosyalarının yolları burada.
 * Metinleri değiştirmek için bu dosyayı düzenlemeniz yeterli.
 *
 * NOT: Tüm kişiler kurgusaldır. Ses klonu yalnızca yazılı rızası alınmış
 * bir ekip üyesinin sesiyle üretilmelidir (bkz. README → Medya hazırlama).
 * ===================================================================== */

var ICERIK = {
  // true ise gerçek/YZ dosyaları her grupta A/B yerlerine rastgele dağıtılır
  // (bir önceki grup cevabı söylese bile işe yaramaz).
  karistir: true,

  // Sonuç ekranında bu kadar saniye işlem yapılmazsa modül başa döner (0 = kapalı)
  otomatikSifirlamaSaniye: 120,

  giris: {
    baslik: "Bu ses gerçekten o mu?",
    metin: [
      "Kulüp başkanından iki sesli mesaj geldi. İkisi de aynı şeyi söylüyor ve kulağa aynı kişi gibi geliyor.",
      "Ama mesajlardan biri gerçek kayıt, diğeri yapay zekâ ile klonlanmış ses.",
      "Ardından iki fotoğraf göreceksiniz: Biri gerçek, diğeri yapay zekâ üretimi.",
      "Bakalım tuzağı yakalayabilecek misiniz?",
    ],
    sure: "Yaklaşık 5–7 dakika",
  },

  /* -------------------------- BÖLÜM A: SES -------------------------- */
  ses: {
    baslik: "Bölüm A: Sesli mesajlar",
    gonderen: "Kulüp Başkanı",
    aciklama: "İki sesli mesajı da sonuna kadar dinleyin. Kulaklık takabilir veya sesi açabilirsiniz.",
    // Her iki kayıtta okunan metin (ekranda gösterilmez; kayıt yaparken kullanın):
    // "Selam, ben kulüp başkanı. Acil bir durum var, etkinlik salonu için hemen ödeme yapmamız lazım.
    //  Şu an toplantıdayım, arayamıyorum. Sana IBAN'ı atıyorum, 2.000 lirayı hemen gönderebilir misin?
    //  Şimdilik kimseye söyleme, sonra açıklarım."
    // Tarayıcının çalabildiği her biçim olur: mp3, m4a (Windows Ses Kaydedici), wav.
    dosyalar: [
      { dosya: "assets/ses/gercek.m4a", yapayZeka: false },
      { dosya: "assets/ses/klon.wav", yapayZeka: true },
    ],
    soru: "Sizce hangisi yapay zekâ ile klonlanmış ses?",
    ipucuSorusu: "Hangi ipuçlarını fark ettiniz? (Birden fazla seçebilirsiniz)",
    // dogru: true → klon kayıtta gerçekten bulunan ipucu. Kayıtlarınızı dinledikten sonra güncelleyin!
    ipuclari: [
      { metin: "Tonlama tekdüze, duygusuz", dogru: true, aciklama: "Klon seslerde vurgu ve duygu genelde düz kalır; cümle sonları yapay duyulur." },
      { metin: "Nefes alma veya yutkunma sesi yok", dogru: true, aciklama: "Gerçek konuşmada nefes ve küçük duraksamalar olur; klonlarda çoğu zaman eksiktir." },
      { metin: "Arka plan aşırı sessiz veya yapay", dogru: true, aciklama: "Gerçek kayıtta oda sesi, uğultu olur. Klonda arka plan ya tamamen boştur ya da sonradan eklenmiş gibidir." },
      { metin: "Bazı kelimelerde garip vurgu veya metalik geçiş", dogru: true, aciklama: "Yapay zekâ özellikle özel isimlerde ve sayılarda yanlış vurgu yapabilir." },
      { metin: "Konuşan kişi çok hızlı konuşuyor", dogru: false, aciklama: "Konuşma hızı tek başına ipucu değildir; insanlar da acele edince hızlı konuşur." },
      { metin: "Sesin seviyesi düşük", dogru: false, aciklama: "Ses seviyesi kaydın yapıldığı cihaza bağlıdır, yapay zekâ işareti değildir." },
    ],
    davranisSorusu: "Bu mesaj size gelseydi ne yapardınız?",
    davranislar: [
      { metin: "Sesi tanıdım, hemen parayı gönderirim.", dogru: false, aciklama: "Ses tanıdık gelse bile klon olabilir. Dolandırıcılar tam olarak buna güvenir." },
      { metin: "Sesli mesajla cevap verip neden bu kadar acil olduğunu sorarım.", dogru: false, aciklama: "Aynı kanaldan soru sormak işe yaramaz; saldırgan size yine ikna edici bir cevap verir." },
      { metin: "Kişiyi telefonda kayıtlı olan numarasından arayıp teyit ederim.", dogru: true, aciklama: "Doğru! İkinci ve bildiğiniz bir kanaldan teyit, deepfake'e karşı en güçlü savunmadır." },
      { metin: "Mesajı kulüp grubuna iletip diğerlerine sorarım.", dogru: false, aciklama: "Başkalarına sormak iyi niyetli ama kişinin kendisinden teyit almaz; ayrıca sahte mesajı yayar." },
    ],
    geriBildirim: {
      baslik: "Bu tuzağı nasıl fark etmeliydiniz?",
      kirmiziBayraklar: [
        "Aciliyet: “Hemen gönder”",
        "Gizlilik isteği: “Kimseye söyleme”",
        "Ulaşılamama bahanesi: “Toplantıdayım, arayamıyorum”",
        "Para veya şifre talebi",
      ],
      kural: "Ses ne kadar gerçek gelirse gelsin, para veya şifre isteyen mesajı kişiyi bildiğiniz numaradan arayarak teyit edin. Yakınlarınızla bir “güvenlik kelimesi” belirleyebilirsiniz.",
    },
  },

  /* ------------------------- BÖLÜM B: GÖRSEL ------------------------ */
  gorsel: {
    baslik: "Bölüm B: Fotoğraflar",
    aciklama: "Kulübün sosyal medya hesabına iki fotoğraf gönderildi. Fotoğrafa tıklayarak büyütün; büyütülmüş fotoğrafa tekrar tıklayarak yakınlaştırın.",
    dosyalar: [
      { dosya: "assets/gorsel/gercek.jpg", yapayZeka: false },
      { dosya: "assets/gorsel/yapay.jpg", yapayZeka: true },
    ],
    soru: "Sizce hangisi yapay zekâ ile üretilmiş?",
    ipucuSorusu: "Hangi ipuçlarını fark ettiniz? (Birden fazla seçebilirsiniz)",
    // dogru: true → YZ görselinde gerçekten bulunan ipucu. Görselinize göre güncelleyin!
    ipuclari: [
      { metin: "Ellerde/parmaklarda tuhaflık", dogru: true, aciklama: "Fazla veya eksik parmak, birbirine karışmış eller YZ görsellerinde sık görülür." },
      { metin: "Arka plandaki yazılar anlamsız", dogru: true, aciklama: "Tabelalar, kitap kapakları gibi yazılar okunaksız veya anlamsız harflerden oluşur." },
      { metin: "Işık ve gölgeler birbirini tutmuyor", dogru: true, aciklama: "Yüzdeki ışık bir yönden, gölgeler başka yönden gelebilir." },
      { metin: "Cilt aşırı pürüzsüz, plastik gibi", dogru: true, aciklama: "Gözenek ve doğal kusurların olmaması yapay bir görünüm verir." },
      { metin: "Küpe, gözlük gibi aksesuarlar asimetrik", dogru: true, aciklama: "İki kulaktaki küpeler farklı, gözlük çerçevesi iki yanda farklı olabilir." },
      { metin: "Kişi gülümsüyor", dogru: false, aciklama: "Gülümseme bir ipucu değildir; hem gerçek hem YZ fotoğraflarında olur." },
    ],
    // Sonuç ekranında YZ görselinin üzerinde gösterilecek işaretler.
    // x, y: görselin solundan ve üstünden yüzde (0–100).
    // Koordinatları bulmak için adres çubuğuna index.html?ayar=1 yazıp görsele tıklayın.
    isaretler: [
      { x: 30, y: 80, baslik: "Eller", aciklama: "Parmak sayısını ve şeklini kontrol edin." },
      { x: 75, y: 20, baslik: "Arka plan", aciklama: "Arka plandaki yazı ve nesneler anlamsız veya bozuk." },
      { x: 50, y: 40, baslik: "Işık ve cilt", aciklama: "Yüzdeki ışık ile gölge uyumsuz; cilt aşırı pürüzsüz." },
    ],
    geriBildirim: {
      baslik: "Bu tuzağı nasıl fark etmeliydiniz?",
      kural: "Görseller artık çok gerçekçi; her zaman gözle yakalanamaz. Şüpheli bir görselde kaynağı araştırın: Görseli kim paylaştı, ilk nerede yayınlandı? Tersine görsel arama (Google Lens vb.) kullanın.",
    },
  },

  /* --------------------------- SONUÇ ----------------------------- */
  sonuc: {
    baslik: "Tebrikler, modülü tamamladınız!",
    akildaKalsin: [
      "Deepfake ses ve görseller her zaman kulakla veya gözle yakalanamaz.",
      "Para, şifre veya kişisel bilgi isteyen mesajı ikinci ve bildiğiniz bir kanaldan teyit edin.",
      "Aciliyet, gizlilik ve “şu an ulaşılamıyorum” ifadeleri birer kırmızı bayraktır.",
      "Sesinizi ve fotoğraflarınızı herkese açık paylaşırken dikkatli olun; klonlama için birkaç saniyelik kayıt yeterli olabilir.",
    ],
  },
};
