/* ===== ORTAK BİLEŞENLER (ortak/ortak.js) — araclar/ortak-ekle.py ile her siteye kopyalanır =====
   Kullanım: sayfadaki SITE nesnesini okur. window.O üzerinden çağrılır:
   O.pencere({baslik, alt, mesaj, konu, takvim})  → WhatsApp / SMS / e-posta / ara / kopyala / takvime ekle
   O.slotSecici(kutu, {saatler, sure, adim, gunSayisi, onSec}) → gün + saat seçici
   O.sss(kutu, [{s, c}])  O.altCubuk()  O.duyuru()  O.paylas()  O.toast(metin)  O.acikMi(saatler)  O.jsonLd(tip)
*/
(function(){
  const S = () => (typeof SITE !== "undefined" ? SITE : {}); // SITE sayfanın kendi betiğinde tanımlı
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const AYLAR = ["Oca","Şub","Mar","Nis","May","Haz","Tem","Ağu","Eyl","Eki","Kas","Ara"];
  const GUN_KISA = ["Paz","Pzt","Sal","Çar","Per","Cum","Cmt"];
  const IKON = {
    wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>',
    sms:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/></svg>',
    mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    tel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    kopya:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
    takvim:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M12 14v4M10 16h4"/></svg>',
    gonder:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4Z"/></svg>',
    konum:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    paylas:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
  };

  /* ---------- yardımcılar ---------- */
  const dk = s => { const [h,m] = String(s).split(":").map(Number); return h*60 + (m||0); };
  const ss = n => String(Math.floor(n/60)).padStart(2,"0") + ":" + String(n%60).padStart(2,"0");
  const ayniGun = (a,b) => a.toDateString() === b.toDateString();
  function gunSaati(saatler, tarih){ return (saatler||[]).find(x => x.gun === tarih.getDay()); }

  function acikMi(saatler, simdi = new Date()){
    const b = gunSaati(saatler, simdi);
    const n = simdi.getHours()*60 + simdi.getMinutes();
    if (!b || !b.acilis) return { acik:false, metin:"Bugün kapalı" };
    let a = dk(b.acilis), k = dk(b.kapanis); if (k <= a) k += 1440; // gece yarısını geçen saatler
    const acik = n >= a && n < k;
    return { acik, metin: acik ? `Şu an açık · ${b.kapanis}'e kadar` : (n < a ? `Şu an kapalı · ${b.acilis}'de açılıyor` : "Şu an kapalı") };
  }

  /* ---------- bildirim ---------- */
  let toastEl, toastZ;
  function toast(m){
    if (!toastEl){ toastEl = document.createElement("div"); toastEl.className = "o-toast"; toastEl.setAttribute("role","status"); document.body.appendChild(toastEl); }
    toastEl.textContent = m; toastEl.classList.add("goster");
    clearTimeout(toastZ); toastZ = setTimeout(() => toastEl.classList.remove("goster"), 2600);
  }
  async function kopyala(metin, bildirim = "Kopyalandı"){
    try { await navigator.clipboard.writeText(metin); }
    catch { const t = document.createElement("textarea"); t.value = metin; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); }
    toast(bildirim);
  }

  /* ---------- takvim (.ics) ---------- */
  function ics({ baslik, baslangic, dakika = 30, konum = "", aciklama = "" }){
    const f = d => `${d.getFullYear()}${String(d.getMonth()+1).padStart(2,"0")}${String(d.getDate()).padStart(2,"0")}T${String(d.getHours()).padStart(2,"0")}${String(d.getMinutes()).padStart(2,"0")}00`;
    const bit = new Date(baslangic.getTime() + dakika*60000);
    const k = s => String(s).replace(/[\\,;]/g, m => "\\"+m).replace(/\n/g,"\\n");
    const metin = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Studio Emre//TR","BEGIN:VEVENT",
      `UID:${Date.now()}@site`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(baslangic)}`, `DTEND:${f(bit)}`,
      `SUMMARY:${k(baslik)}`, `LOCATION:${k(konum)}`, `DESCRIPTION:${k(aciklama)}`,
      "BEGIN:VALARM","TRIGGER:-PT1H","ACTION:DISPLAY","DESCRIPTION:Hatırlatma","END:VALARM",
      "END:VEVENT","END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([metin], { type:"text/calendar" }));
    a.download = "randevu.ics"; document.body.appendChild(a); a.click(); a.remove();
    toast("Takvim dosyası indirildi");
  }

  /* ---------- pencere (gönderim seçenekleri) ---------- */
  let perde;
  function kapat(){ if (perde){ perde.classList.remove("acik"); document.body.style.overflow = ""; } }
  function pencere({ baslik = "Talebinizi gönderin", alt = "Size en uygun yolu seçin. Mesajınız hazır yazılı açılır.", mesaj = "", konu, takvim } = {}){
    const s = S();
    if (!perde){
      perde = document.createElement("div"); perde.className = "o-perde";
      perde.innerHTML = '<div class="o-pencere" role="dialog" aria-modal="true"></div>';
      perde.addEventListener("click", e => { if (e.target === perde) kapat(); });
      addEventListener("keydown", e => { if (e.key === "Escape") kapat(); });
      document.body.appendChild(perde);
    }
    const kutu = perde.firstChild;
    const m = encodeURIComponent(mesaj);
    const konuM = encodeURIComponent(konu || `${s.ad || ""} — Talep`);
    const tel = s.whatsapp ? "+" + s.whatsapp : "";
    kutu.innerHTML = `
      <button class="o-kapat" aria-label="Kapat">✕</button>
      <h3>${esc(baslik)}</h3><p class="o-alt">${esc(alt)}</p>
      <div class="o-ozet">${esc(mesaj)}</div>
      <div class="o-kanallar">
        ${s.formEposta ? `<button class="o-kanal o-ana" data-k="dogrudan">${IKON.gonder} Hemen Gönder</button>` : ""}
        <a class="o-kanal o-wa ${s.formEposta ? "" : "o-ana"}" target="_blank" rel="noopener" href="https://wa.me/${s.whatsapp}?text=${m}">${IKON.wa} WhatsApp ile gönder</a>
        <a class="o-kanal" href="sms:${tel}?&body=${m}">${IKON.sms} SMS</a>
        ${s.eposta ? `<a class="o-kanal" href="mailto:${esc(s.eposta)}?subject=${konuM}&body=${m}">${IKON.mail} E-posta</a>` : ""}
        <a class="o-kanal" href="tel:${tel}">${IKON.tel} Ara</a>
        <button class="o-kanal" data-k="kopya">${IKON.kopya} Metni kopyala</button>
        ${takvim ? `<button class="o-kanal" data-k="takvim">${IKON.takvim} Takvime ekle</button>` : ""}
      </div>
      <p class="o-not">Talebiniz işletme onayladığında kesinleşir.</p>`;
    kutu.querySelector(".o-kapat").onclick = kapat;
    kutu.querySelectorAll("[data-k]").forEach(b => b.onclick = async () => {
      const k = b.dataset.k;
      if (k === "kopya") kopyala(mesaj, "Mesaj kopyalandı");
      if (k === "takvim") ics({ konum: s.adres || "", aciklama: mesaj, ...takvim });
      if (k === "dogrudan"){
        b.disabled = true; b.textContent = "Gönderiliyor…";
        try {
          const r = await fetch(`https://formsubmit.co/ajax/${s.formEposta}`, { method:"POST",
            headers:{ "Content-Type":"application/json", Accept:"application/json" },
            body: JSON.stringify({ _subject: konu || `${s.ad} — Yeni talep`, _template:"box", Mesaj: mesaj }) });
          if (!r.ok) throw 0;
          kutu.innerHTML = `<div class="o-basari"><div class="o-tik">✓</div><h3>Talebiniz iletildi</h3>
            <p class="o-alt" style="margin-top:6px">En kısa sürede size dönüş yapacağız.</p>
            ${takvim ? `<button class="o-kanal" style="margin:10px auto 0" data-k2="takvim">${IKON.takvim} Takvime ekle</button>` : ""}
            <button class="o-kanal o-ana" style="margin-top:10px" data-k2="kapat">Tamam</button></div>`;
          kutu.querySelector('[data-k2="kapat"]').onclick = kapat;
          const t = kutu.querySelector('[data-k2="takvim"]'); if (t) t.onclick = () => ics({ konum: s.adres || "", aciklama: mesaj, ...takvim });
        } catch { b.disabled = false; b.innerHTML = IKON.gonder + " Tekrar dene"; toast("Gönderilemedi, WhatsApp'ı deneyin"); }
      }
    });
    requestAnimationFrame(() => { perde.classList.add("acik"); document.body.style.overflow = "hidden"; });
  }

  /* ---------- gün + saat seçici ---------- */
  function slotSecici(kutu, ayar){
    const o = Object.assign({ sure:30, adim:30, gunSayisi:14, tampon:30, onSec(){} }, ayar);
    let secGun = null, secSaat = null;
    kutu.innerHTML = '<div class="o-gunler" role="listbox" aria-label="Gün"></div><div class="o-saatler" role="listbox" aria-label="Saat"></div>';
    const gunler = kutu.firstChild, saatler = kutu.lastChild;
    const bugun = new Date(); bugun.setHours(0,0,0,0);
    const liste = [...Array(o.gunSayisi)].map((_, i) => { const d = new Date(bugun); d.setDate(d.getDate()+i); return d; });

    function slotlar(d){
      const b = gunSaati(o.saatler, d); if (!b || !b.acilis) return [];
      let a = dk(b.acilis), k = dk(b.kapanis); if (k <= a) k += 1440;
      const simdi = new Date(), n = ayniGun(d, simdi) ? simdi.getHours()*60 + simdi.getMinutes() + o.tampon : -1;
      const r = []; for (let t = a; t + o.sure <= k; t += o.adim) r.push({ saat: ss(t % 1440), gecti: t < n });
      return r;
    }
    function gunleriCiz(){
      gunler.innerHTML = liste.map((d, i) => {
        const bos = !slotlar(d).some(x => !x.gecti);
        const ad = i === 0 ? "Bugün" : i === 1 ? "Yarın" : GUN_KISA[d.getDay()];
        return `<button type="button" class="o-gun ${secGun && ayniGun(d, secGun) ? "secili" : ""}" data-i="${i}" ${bos ? "disabled" : ""}><small>${ad}</small><b>${d.getDate()}</b> <small>${AYLAR[d.getMonth()]}</small></button>`;
      }).join("");
    }
    function saatleriCiz(){
      if (!secGun){ saatler.innerHTML = '<p class="o-secici-bos" style="grid-column:1/-1">Önce bir gün seçin.</p>'; return; }
      const l = slotlar(secGun);
      saatler.innerHTML = l.map(x => `<button type="button" class="o-saat ${x.saat === secSaat ? "secili" : ""}" data-s="${x.saat}" ${x.gecti ? "disabled" : ""}>${x.saat}</button>`).join("")
        || '<p class="o-secici-bos" style="grid-column:1/-1">Bu gün için uygun saat yok.</p>';
    }
    function bildir(){
      if (!secGun || !secSaat){ o.onSec(null); return; }
      const t = new Date(secGun); const [h, m] = secSaat.split(":").map(Number); t.setHours(h, m);
      o.onSec({ tarih: t, saat: secSaat, gunMetni: t.toLocaleDateString("tr-TR", { weekday:"long", day:"numeric", month:"long" }) });
    }
    gunler.addEventListener("click", e => { const b = e.target.closest(".o-gun"); if (!b || b.disabled) return;
      secGun = liste[+b.dataset.i]; secSaat = null; gunleriCiz(); saatleriCiz(); bildir(); });
    saatler.addEventListener("click", e => { const b = e.target.closest(".o-saat"); if (!b || b.disabled) return;
      secSaat = b.dataset.s; saatleriCiz(); bildir(); });
    const ilk = liste.find(d => slotlar(d).some(x => !x.gecti)); if (ilk) secGun = ilk;
    gunleriCiz(); saatleriCiz();
    return {
      guncelle(yeni){ Object.assign(o, yeni);
        const dustu = secSaat && secGun && !slotlar(secGun).some(x => x.saat === secSaat && !x.gecti);
        if (dustu) secSaat = null;
        gunleriCiz(); saatleriCiz(); if (dustu) bildir(); },
      sifirla(){ secSaat = null; saatleriCiz(); bildir(); },
    };
  }

  /* ---------- SSS ---------- */
  function sss(kutu, liste){
    kutu.classList.add("o-sss");
    kutu.innerHTML = (liste||[]).map(x => `<details><summary>${esc(x.s)}</summary><p>${esc(x.c)}</p></details>`).join("");
  }

  /* ---------- mobil alt çubuk ---------- */
  function altCubuk(){
    const s = S(); const q = encodeURIComponent(s.haritaSorgu || s.adres || "");
    const d = document.createElement("nav"); d.className = "o-cubuk"; d.setAttribute("aria-label","Hızlı iletişim");
    d.innerHTML = `<a href="tel:+${s.whatsapp}">${IKON.tel}Ara</a>
      <a class="o-wa" target="_blank" rel="noopener" href="https://wa.me/${s.whatsapp}?text=${encodeURIComponent("Merhaba, bilgi almak istiyorum.")}">${IKON.wa}WhatsApp</a>
      <a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${q}">${IKON.konum}Yol tarifi</a>`;
    document.body.appendChild(d); document.body.classList.add("o-cubuklu");
  }

  /* ---------- kampanya / duyuru kartı ---------- */
  function duyuru(){
    const d = S().duyuru; if (!d || !d.metin) return;
    const anahtar = "duyuru:" + d.metin.length + d.metin.slice(0, 20);
    try { if (localStorage.getItem(anahtar)) return; } catch {}
    const el = document.createElement("aside"); el.className = "o-bant";
    el.innerHTML = `<div class="o-bant-ikon">${esc(d.ikon || "★")}</div><div>${d.baslik ? `<b>${esc(d.baslik)}</b>` : ""}${esc(d.metin)}
      ${d.link ? `<br><a href="${esc(d.link)}">${esc(d.linkYazi || "Detaylar →")}</a>` : ""}</div><button aria-label="Kapat">✕</button>`;
    const kapa = () => { el.classList.remove("goster"); setTimeout(() => el.remove(), 500); try { localStorage.setItem(anahtar, 1); } catch {} };
    el.querySelector("button").onclick = kapa;
    el.querySelector("a")?.addEventListener("click", kapa);
    document.body.appendChild(el); setTimeout(() => el.classList.add("goster"), 2500);
  }

  /* ---------- paylaş ---------- */
  async function paylas(){
    const veri = { title: document.title, url: location.href.split("#")[0] };
    if (navigator.share){ try { await navigator.share(veri); } catch {} }
    else kopyala(veri.url, "Bağlantı kopyalandı");
  }

  /* ---------- arama motorları için işletme bilgisi + simge ---------- */
  function jsonLd(tip = "LocalBusiness"){
    const s = S();
    const GUN = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    const veri = { "@context":"https://schema.org", "@type":tip, name:s.ad, telephone:"+"+s.whatsapp,
      address:s.adres, url:location.href.split("#")[0] };
    if (Array.isArray(s.saatler)) veri.openingHoursSpecification = s.saatler.filter(x => x.acilis)
      .map(x => ({ "@type":"OpeningHoursSpecification", dayOfWeek:GUN[x.gun], opens:x.acilis, closes:x.kapanis }));
    const el = document.createElement("script"); el.type = "application/ld+json"; el.textContent = JSON.stringify(veri);
    document.head.appendChild(el);
  }
  function favicon(harf, arka, yazi = "#fff"){
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="${arka}"/><text x="32" y="44" font-family="Georgia,serif" font-size="36" font-weight="700" text-anchor="middle" fill="${yazi}">${esc(harf)}</text></svg>`;
    let l = document.querySelector("link[rel=icon]"); if (!l){ l = document.createElement("link"); l.rel = "icon"; document.head.appendChild(l); }
    l.href = "data:image/svg+xml," + encodeURIComponent(svg);
  }

  window.O = { pencere, kapat, toast, kopyala, ics, slotSecici, sss, altCubuk, duyuru, paylas, jsonLd, favicon, acikMi, IKON, esc };
})();
/* ===== ORTAK SON ===== */
