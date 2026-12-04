/* =====================================================================
 * Modül 4: Deepfake Ses ve Görsel Tespiti — MODÜL MANTIĞI
 * ---------------------------------------------------------------------
 * KVKK: Bu dosya hiçbir ağ isteği atmaz, hiçbir şeyi tarayıcıya veya
 * başka bir yere kaydetmez. Tüm cevaplar yalnızca bellekte tutulur ve
 * "Baştan başla" ile silinir. fetch / XMLHttpRequest / localStorage EKLEMEYİN.
 * ===================================================================== */
(function () {
  "use strict";

  var HARFLER = ["A", "B"];
  var AYAR_MODU = /[?&]ayar=1\b/.test(window.location.search);

  /* ----------------------------- Yardımcılar ----------------------------- */
  function $(id) { return document.getElementById(id); }

  function el(etiket, sinif, metin) {
    var e = document.createElement(etiket);
    if (sinif) e.className = sinif;
    if (metin !== undefined && metin !== null) e.textContent = metin;
    return e;
  }

  function karistir(dizi) {
    var a = dizi.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function sesleriDurdur() {
    document.querySelectorAll("audio").forEach(function (a) { a.pause(); });
  }

  /* ------------------------------- Durum --------------------------------- */
  var durum = {
    sesSira: ICERIK.karistir ? karistir(ICERIK.ses.dosyalar) : ICERIK.ses.dosyalar.slice(),
    gorselSira: ICERIK.karistir ? karistir(ICERIK.gorsel.dosyalar) : ICERIK.gorsel.dosyalar.slice(),
    ses: { secim: null, ipuclari: {}, davranis: null },
    gorsel: { secim: null, ipuclari: {} },
    sonuc: {},
  };

  function yzHarfi(sira) {
    for (var i = 0; i < sira.length; i++) if (sira[i].yapayZeka) return HARFLER[i];
    return null;
  }

  /* ------------------------------ Ekranlar ------------------------------- */
  var mevcutEkran = "giris";

  function ekranGoster(ad) {
    sesleriDurdur();
    document.querySelectorAll(".ekran").forEach(function (s) { s.classList.remove("aktif"); });
    $("ekran-" + ad).classList.add("aktif");
    mevcutEkran = ad;

    var bolum = ad.indexOf("ses") === 0 ? "ses" : ad.indexOf("gorsel") === 0 ? "gorsel" : ad === "sonuc" ? "sonuc" : null;
    var gecti = true;
    document.querySelectorAll("#adimlar li").forEach(function (li) {
      li.classList.remove("aktif", "tamam");
      if (li.getAttribute("data-adim") === bolum) { li.classList.add("aktif"); gecti = false; }
      else if (bolum && gecti) li.classList.add("tamam");
    });

    if (ad === "ses-geri") sesGeriBildirimCiz();
    if (ad === "gorsel-geri") gorselGeriBildirimCiz();
    if (ad === "sonuc") { sonucCiz(); sayacBaslat(); } else { sayacDurdur(); }

    window.scrollTo(0, 0);
  }

  function bastanBasla() {
    // Sayfayı yeniden yüklemek tüm cevapları bellekten siler ve A/B sırasını yeniden karıştırır.
    window.location.reload();
  }

  /* ------------------------- Ortak seçim bileşenleri ---------------------- */
  // A / B seçimi
  function ikiliSecimCiz(kapId, onEk, hedef) {
    var kap = $(kapId);
    HARFLER.forEach(function (h) {
      var b = el("button", "secim-buton", onEk + " " + h);
      b.type = "button";
      b.addEventListener("click", function () {
        hedef.secim = h;
        kap.querySelectorAll(".secim-buton").forEach(function (x) { x.classList.remove("secili"); });
        b.classList.add("secili");
      });
      kap.appendChild(b);
    });
  }

  // Çoklu ipucu seçimi
  function ipuclariCiz(kapId, liste, hedef) {
    var kap = $(kapId);
    liste.forEach(function (ip, i) {
      var b = el("button", "ipucu", ip.metin);
      b.type = "button";
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", function () {
        hedef.ipuclari[i] = !hedef.ipuclari[i];
        b.classList.toggle("secili", hedef.ipuclari[i]);
        b.setAttribute("aria-pressed", String(!!hedef.ipuclari[i]));
      });
      kap.appendChild(b);
    });
  }

  // İpucu değerlendirmesi: her ipucu için durum ve açıklama
  function ipucuDegerlendir(liste, secimler) {
    var bulunan = 0, toplamDogru = 0, yanlisSecim = 0;
    var satirlar = liste.map(function (ip, i) {
      var secildi = !!secimler[i];
      if (ip.dogru) toplamDogru++;
      var tur;
      if (ip.dogru && secildi) { tur = "dogru"; bulunan++; }
      else if (ip.dogru && !secildi) { tur = "kacan"; }
      else if (!ip.dogru && secildi) { tur = "yanlis"; yanlisSecim++; }
      else { tur = "notr"; }
      return { ip: ip, tur: tur };
    });
    return { satirlar: satirlar, bulunan: bulunan, toplamDogru: toplamDogru, yanlisSecim: yanlisSecim };
  }

  var IPUCU_ETIKET = {
    dogru: "✔ Doğru fark ettiniz",
    kacan: "! Kaçırdınız",
    yanlis: "✘ Bu bir ipucu değil",
    notr: "✔ Doğru, bu bir ipucu değil",
  };

  function ipucuListesiCiz(kap, sonuc) {
    var ozet = el("p", "ozet-satir",
      "Gerçek ipuçlarından " + sonuc.bulunan + " / " + sonuc.toplamDogru + " tanesini buldunuz" +
      (sonuc.yanlisSecim ? ", " + sonuc.yanlisSecim + " yanıltıcı seçenek işaretlediniz." : "."));
    kap.appendChild(ozet);
    var ul = el("ul", "ipucu-sonuc");
    sonuc.satirlar.forEach(function (s) {
      var li = el("li", "ipucu-satir " + s.tur);
      var ust = el("div", "ipucu-ust");
      ust.appendChild(el("strong", null, s.ip.metin));
      ust.appendChild(el("span", "etiket", IPUCU_ETIKET[s.tur]));
      li.appendChild(ust);
      li.appendChild(el("div", "ipucu-aciklama", s.ip.aciklama));
      ul.appendChild(li);
    });
    kap.appendChild(ul);
  }

  function kutu(sinif, baslik) {
    var k = el("div", "kutu " + (sinif || ""));
    if (baslik) k.appendChild(el("h3", null, baslik));
    return k;
  }

  function cevapKutusu(dogruMu, dogruMetin, sizinMetin) {
    var k = kutu(dogruMu ? "basarili" : "hatali");
    k.appendChild(el("div", "buyuk-sonuc", dogruMu ? "✔ Doğru bildiniz!" : "✘ Bu sefer olmadı"));
    k.appendChild(el("p", null, dogruMetin));
    if (sizinMetin) k.appendChild(el("p", "soluk", sizinMetin));
    return k;
  }

  /* ------------------------------- Giriş --------------------------------- */
  function girisCiz() {
    $("girisBaslik").textContent = ICERIK.giris.baslik;
    ICERIK.giris.metin.forEach(function (m) { $("girisMetin").appendChild(el("p", null, m)); });
    $("girisSure").textContent = "⏱ " + ICERIK.giris.sure;
  }

  /* ---------------------------- Bölüm A: Ses ----------------------------- */
  function sesKartiOlustur(kayit, harf, etiketMetni) {
    var kart = el("div", "medya-kart ses-kart");
    var ust = el("div", "kart-ust");
    ust.appendChild(el("span", "rozet", harf));
    ust.appendChild(el("span", null, etiketMetni));
    kart.appendChild(ust);

    var dalga = el("div", "dalga");
    dalga.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 28; i++) dalga.appendChild(el("span"));
    kart.appendChild(dalga);

    var audio = document.createElement("audio");
    audio.controls = true;
    audio.preload = "metadata";
    audio.src = kayit.dosya;
    audio.addEventListener("play", function () {
      document.querySelectorAll("audio").forEach(function (a) { if (a !== audio) a.pause(); });
      kart.classList.add("caliyor");
    });
    audio.addEventListener("pause", function () { kart.classList.remove("caliyor"); });
    audio.addEventListener("ended", function () { kart.classList.remove("caliyor"); kart.classList.add("dinlendi"); });
    audio.addEventListener("error", function () {
      kart.classList.add("eksik");
      audio.hidden = true;
      kart.appendChild(el("div", "eksik-mesaj", "Ses dosyası bulunamadı: " + kayit.dosya));
    });
    kart.appendChild(audio);
    return kart;
  }

  function sesSoruCiz() {
    var S = ICERIK.ses;
    $("sesBaslik").textContent = S.baslik;
    $("sesAciklama").textContent = S.aciklama;
    $("sesGonderen").textContent = S.gonderen;
    $("sesSoru").textContent = S.soru;
    $("sesIpucuSoru").textContent = S.ipucuSorusu;
    $("sesDavranisSoru").textContent = S.davranisSorusu;

    durum.sesSira.forEach(function (kayit, i) {
      $("sesKartlari").appendChild(sesKartiOlustur(kayit, HARFLER[i], "Sesli mesaj " + HARFLER[i]));
    });

    ikiliSecimCiz("sesSecim", "Mesaj", durum.ses);
    ipuclariCiz("sesIpuclari", S.ipuclari, durum.ses);

    var kap = $("sesDavranislar");
    S.davranislar.forEach(function (d, i) {
      var b = el("button", "davranis", d.metin);
      b.type = "button";
      b.addEventListener("click", function () {
        durum.ses.davranis = i;
        kap.querySelectorAll(".davranis").forEach(function (x) { x.classList.remove("secili"); });
        b.classList.add("secili");
      });
      kap.appendChild(b);
    });

    $("sesKontrol").addEventListener("click", function () {
      var eksik = [];
      if (!durum.ses.secim) eksik.push("hangi mesajın klon olduğunu");
      if (durum.ses.davranis === null) eksik.push("ne yapacağınızı");
      if (eksik.length) {
        $("sesUyari").textContent = "Lütfen " + eksik.join(" ve ") + " seçin.";
        return;
      }
      $("sesUyari").textContent = "";
      ekranGoster("ses-geri");
    });
  }

  function sesGeriBildirimCiz() {
    var S = ICERIK.ses;
    var kap = $("sesSonuc");
    kap.innerHTML = "";
    $("sesGeriBaslik").textContent = S.geriBildirim.baslik;

    var dogruHarf = yzHarfi(durum.sesSira);
    var dogruMu = durum.ses.secim === dogruHarf;
    durum.sonuc.ses = dogruMu;

    // 1) Doğru cevap + kayıtları etiketli olarak tekrar dinleme
    var ust = el("div", "iki-kolon");
    ust.appendChild(cevapKutusu(dogruMu,
      "Yapay zekâ ile klonlanan ses: Mesaj " + dogruHarf + ".",
      "Sizin cevabınız: Mesaj " + durum.ses.secim));

    var tekrar = kutu("", "Şimdi bilerek tekrar dinleyin");
    var ikili = el("div", "ikili sik");
    durum.sesSira.forEach(function (kayit, i) {
      var k = sesKartiOlustur(kayit, HARFLER[i], kayit.yapayZeka ? "Yapay zekâ (klon)" : "Gerçek kayıt");
      k.classList.add(kayit.yapayZeka ? "isaret-yz" : "isaret-gercek");
      ikili.appendChild(k);
    });
    tekrar.appendChild(ikili);
    ust.appendChild(tekrar);
    kap.appendChild(ust);

    // 2) İpuçları
    var ipKutu = kutu("", "Ses ipuçları");
    var ipSonuc = ipucuDegerlendir(S.ipuclari, durum.ses.ipuclari);
    durum.sonuc.sesIpucu = ipSonuc;
    ipucuListesiCiz(ipKutu, ipSonuc);

    // 3) Davranış
    var secilen = S.davranislar[durum.ses.davranis];
    durum.sonuc.davranis = secilen.dogru;
    var dvKutu = kutu(secilen.dogru ? "basarili" : "hatali", "Ne yapmalıydınız?");
    dvKutu.appendChild(el("p", null, "Sizin seçiminiz: “" + secilen.metin + "”"));
    dvKutu.appendChild(el("p", "vurgu", secilen.aciklama));
    if (!secilen.dogru) {
      var dogru = S.davranislar.filter(function (d) { return d.dogru; })[0];
      if (dogru) dvKutu.appendChild(el("p", null, "Doğru davranış: “" + dogru.metin + "” " + dogru.aciklama));
    }

    var alt = el("div", "iki-kolon");
    alt.appendChild(ipKutu);
    var sag = el("div", "kolon");
    sag.appendChild(dvKutu);

    // 4) Kırmızı bayraklar + kural
    var bayrak = kutu("uyari-kutu", "Mesajdaki kırmızı bayraklar");
    var ul = el("ul", "bayraklar");
    S.geriBildirim.kirmiziBayraklar.forEach(function (b) { ul.appendChild(el("li", null, b)); });
    bayrak.appendChild(ul);
    sag.appendChild(bayrak);
    sag.appendChild(kuralKutusu(S.geriBildirim.kural));
    alt.appendChild(sag);
    kap.appendChild(alt);
  }

  function kuralKutusu(metin) {
    var k = kutu("kural", "Altın kural");
    k.appendChild(el("p", null, metin));
    return k;
  }

  /* --------------------------- Bölüm B: Görsel --------------------------- */
  function gorselElemani(kayit, tiklaninca) {
    var cerceve = el("div", "gorsel-cerceve");
    var img = document.createElement("img");
    img.src = kayit.dosya;
    img.alt = "";
    img.draggable = false;
    img.addEventListener("error", function () {
      cerceve.classList.add("eksik");
      img.hidden = true;
      cerceve.appendChild(el("div", "eksik-mesaj", "Görsel bulunamadı: " + kayit.dosya));
    });
    if (tiklaninca) {
      cerceve.classList.add("tiklanir");
      cerceve.addEventListener("click", function () { if (!cerceve.classList.contains("eksik")) tiklaninca(kayit.dosya); });
    }
    cerceve.appendChild(img);
    return cerceve;
  }

  function gorselSoruCiz() {
    var G = ICERIK.gorsel;
    $("gorselBaslik").textContent = G.baslik;
    $("gorselAciklama").textContent = G.aciklama;
    $("gorselSoru").textContent = G.soru;
    $("gorselIpucuSoru").textContent = G.ipucuSorusu;

    durum.gorselSira.forEach(function (kayit, i) {
      var kart = el("div", "medya-kart");
      var ust = el("div", "kart-ust");
      ust.appendChild(el("span", "rozet", HARFLER[i]));
      ust.appendChild(el("span", null, "Fotoğraf " + HARFLER[i]));
      ust.appendChild(el("span", "buyut", "🔍 Büyütmek için tıklayın"));
      kart.appendChild(ust);
      kart.appendChild(gorselElemani(kayit, lightboxAc));
      $("gorselKartlari").appendChild(kart);
    });

    ikiliSecimCiz("gorselSecim", "Fotoğraf", durum.gorsel);
    ipuclariCiz("gorselIpuclari", G.ipuclari, durum.gorsel);

    $("gorselKontrol").addEventListener("click", function () {
      if (!durum.gorsel.secim) {
        $("gorselUyari").textContent = "Lütfen hangi fotoğrafın yapay zekâ üretimi olduğunu seçin.";
        return;
      }
      $("gorselUyari").textContent = "";
      ekranGoster("gorsel-geri");
    });
  }

  function gorselGeriBildirimCiz() {
    var G = ICERIK.gorsel;
    var kap = $("gorselSonuc");
    kap.innerHTML = "";
    $("gorselGeriBaslik").textContent = G.geriBildirim.baslik;

    var dogruHarf = yzHarfi(durum.gorselSira);
    var dogruMu = durum.gorsel.secim === dogruHarf;
    durum.sonuc.gorsel = dogruMu;

    var yz = durum.gorselSira.filter(function (k) { return k.yapayZeka; })[0];
    var gercek = durum.gorselSira.filter(function (k) { return !k.yapayZeka; })[0];

    var ust = el("div", "iki-kolon genis-sol");

    // Sol: işaretli YZ görseli
    var sol = kutu("", "Yapay zekâ görseli: Fotoğraf " + dogruHarf);
    var isaretAlan = el("div", "isaret-alan");
    isaretAlan.appendChild(gorselElemani(yz, null));
    G.isaretler.forEach(function (is, i) {
      var pin = el("span", "pin", String(i + 1));
      pin.style.left = is.x + "%";
      pin.style.top = is.y + "%";
      pin.title = is.baslik;
      isaretAlan.appendChild(pin);
    });
    if (AYAR_MODU) ayarModuBagla(isaretAlan);
    sol.appendChild(isaretAlan);
    var ol = el("ol", "isaret-listesi");
    G.isaretler.forEach(function (is) {
      var li = el("li");
      li.appendChild(el("strong", null, is.baslik + ": "));
      li.appendChild(document.createTextNode(is.aciklama));
      ol.appendChild(li);
    });
    sol.appendChild(ol);
    ust.appendChild(sol);

    // Sağ: doğru cevap + gerçek görsel
    var sag = el("div", "kolon");
    sag.appendChild(cevapKutusu(dogruMu,
      "Yapay zekâ ile üretilen: Fotoğraf " + dogruHarf + ".",
      "Sizin cevabınız: Fotoğraf " + durum.gorsel.secim));
    var gk = kutu("", "Karşılaştırın: Gerçek fotoğraf");
    gk.appendChild(gorselElemani(gercek, lightboxAc));
    sag.appendChild(gk);
    ust.appendChild(sag);
    kap.appendChild(ust);

    var alt = el("div", "iki-kolon");
    var ipKutu = kutu("", "Görsel ipuçları");
    var ipSonuc = ipucuDegerlendir(G.ipuclari, durum.gorsel.ipuclari);
    durum.sonuc.gorselIpucu = ipSonuc;
    ipucuListesiCiz(ipKutu, ipSonuc);
    alt.appendChild(ipKutu);
    alt.appendChild(kuralKutusu(G.geriBildirim.kural));
    kap.appendChild(alt);
  }

  // ?ayar=1: görsele tıklayınca işaret koordinatlarını gösterir
  function ayarModuBagla(alan) {
    alan.classList.add("ayar");
    alan.addEventListener("click", function (e) {
      var r = alan.getBoundingClientRect();
      var x = ((e.clientX - r.left) / r.width * 100).toFixed(1);
      var y = ((e.clientY - r.top) / r.height * 100).toFixed(1);
      var kutuEl = $("ayarKutu");
      kutuEl.hidden = false;
      kutuEl.textContent = "Ayar modu • tıklanan nokta → x: " + x + ", y: " + y + "  (js/icerik.js → gorsel.isaretler)";
      var pin = el("span", "pin gecici", "+");
      pin.style.left = x + "%";
      pin.style.top = y + "%";
      alan.appendChild(pin);
    });
  }

  /* ------------------------------- Lightbox ------------------------------ */
  function lightboxAc(kaynak) {
    var img = $("lightboxImg");
    img.src = kaynak;
    img.classList.remove("yakin");
    $("lightbox").hidden = false;
  }
  function lightboxKapat() { $("lightbox").hidden = true; }

  function lightboxBagla() {
    var img = $("lightboxImg");
    img.addEventListener("click", function (e) {
      e.stopPropagation();
      if (img.classList.contains("yakin")) { img.classList.remove("yakin"); return; }
      var r = img.getBoundingClientRect();
      img.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + "% " + ((e.clientY - r.top) / r.height * 100) + "%";
      img.classList.add("yakin");
    });
    $("lightboxKapat").addEventListener("click", lightboxKapat);
    $("lightbox").addEventListener("click", function (e) { if (e.target === $("lightbox") || e.target === $("lightboxAlan")) lightboxKapat(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") lightboxKapat(); });
  }

  /* -------------------------------- Sonuç -------------------------------- */
  function sonucCiz() {
    var R = ICERIK.sonuc;
    $("sonucBaslik").textContent = R.baslik;
    var kap = $("sonucOzet");
    kap.innerHTML = "";

    var sorular = [
      ["Klonlanmış sesi buldunuz mu?", durum.sonuc.ses],
      ["Doğru davranışı seçtiniz mi?", durum.sonuc.davranis],
      ["Yapay zekâ fotoğrafını buldunuz mu?", durum.sonuc.gorsel],
    ];
    var dogruSayisi = sorular.filter(function (s) { return s[1]; }).length;

    var ust = el("div", "iki-kolon");
    var puan = kutu("puan-kutu");
    puan.appendChild(el("div", "puan", dogruSayisi + " / " + sorular.length));
    puan.appendChild(el("div", "puan-alt", "ana soruyu doğru cevapladınız"));
    var ul = el("ul", "soru-ozet");
    sorular.forEach(function (s) {
      ul.appendChild(el("li", s[1] ? "evet" : "hayir", (s[1] ? "✔ " : "✘ ") + s[0]));
    });
    var si = durum.sonuc.sesIpucu, gi = durum.sonuc.gorselIpucu;
    if (si) ul.appendChild(el("li", "bilgi", "Ses ipuçları: " + si.bulunan + " / " + si.toplamDogru + " bulundu"));
    if (gi) ul.appendChild(el("li", "bilgi", "Görsel ipuçları: " + gi.bulunan + " / " + gi.toplamDogru + " bulundu"));
    puan.appendChild(ul);
    ust.appendChild(puan);

    var akil = kutu("kural", "Akılda kalsın");
    var ul2 = el("ul", "bayraklar");
    R.akildaKalsin.forEach(function (m) { ul2.appendChild(el("li", null, m)); });
    akil.appendChild(ul2);
    ust.appendChild(akil);
    kap.appendChild(ust);
  }

  /* ---------------------- Sonuç ekranında otomatik sıfırlama ---------------------- */
  var sayac = null, kalan = 0;

  function sayacYaz() {
    $("sifirlamaSayac").textContent = kalan + " saniye işlem yapılmazsa modül otomatik olarak başa dönecek.";
  }
  function sayacBaslat() {
    sayacDurdur();
    var s = ICERIK.otomatikSifirlamaSaniye;
    if (!s) return;
    kalan = s;
    sayacYaz();
    sayac = setInterval(function () {
      kalan--;
      if (kalan <= 0) { bastanBasla(); return; }
      sayacYaz();
    }, 1000);
  }
  function sayacDurdur() {
    if (sayac) clearInterval(sayac);
    sayac = null;
    $("sifirlamaSayac").textContent = "";
  }
  ["mousemove", "mousedown", "keydown", "wheel"].forEach(function (olay) {
    document.addEventListener(olay, function () {
      if (sayac) { kalan = ICERIK.otomatikSifirlamaSaniye; sayacYaz(); }
    }, { passive: true });
  });

  /* ------------------------------- Başlat -------------------------------- */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-git]");
    if (b) ekranGoster(b.getAttribute("data-git"));
  });

  $("bastanBasla").addEventListener("click", function () {
    if (mevcutEkran === "giris" || mevcutEkran === "sonuc" || window.confirm("Baştan başlamak istediğinize emin misiniz? Cevaplar silinecek.")) {
      bastanBasla();
    }
  });
  $("yeniGrup").addEventListener("click", bastanBasla);

  girisCiz();
  sesSoruCiz();
  gorselSoruCiz();
  lightboxBagla();
  if (AYAR_MODU) document.body.classList.add("ayar-modu");
})();
