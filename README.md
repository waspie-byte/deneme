# Studio Emre — Esnaf İçin Hazır Site Şablonları

Canlı adres: **https://studioemre.com** (alan adı bağlandıktan sonra)

Küçük işletmelere (esnafa) ve Fiverr'daki yabancı müşterilere satılacak hazır demo siteler.
Demolar hem portföy hem satış malzemesi: "Seninki böyle olacak."

| Demo | Klasör | Öne çıkanlar |
|---|---|---|
| 💈 Berber / Kuaför | [`berber/`](berber/index.html) | Online randevu sihirbazı (hizmet + usta + gün/saat), ekip, fiyat listesi, SSS |
| ☕ Kafe / Restoran | [`kafe/`](kafe/index.html) | QR menü + filtreler, sepet ile masadan/gel-al sipariş, rezervasyon, etkinlikler, Wi-Fi kartı |
| 🚗 Oto Yıkama / Servis | [`oto/`](oto/index.html) | Fiyat hesaplayan teklif formu, gün/saat seçimi, plaka, vale hizmeti, SSS |
| 🔧 Usta (Tesisat / Elektrik) | [`usta/`](usta/index.html) | 3 adımda arıza bildirimi, başlangıç fiyatı, bölge kontrolü, mobil arama çubuğu |

**Hepsinde ortak:** talepler WhatsApp, SMS, e-posta, arama veya kopyalama ile gönderilebilir; randevular takvime (.ics)
eklenebilir; `formEposta` doldurulursa talep doğrudan e-postaya gelir (formsubmit.co, ücretsiz); açık/kapalı durumu,
kapatılabilir kampanya kartı (`duyuru`), mobil alt çubuk, Google için işletme bilgisi (JSON-LD), paylaşım önizlemesi.
Ortak kod `ortak/` klasöründe; değiştirince `python3 araclar/ortak-ekle.py` ile sitelere gömülür (siteler tek dosya kalır).
Kök dizindeki [`index.html`](index.html) tüm demoları gösteren vitrin sayfasıdır.

## Kurallar

- İşletme adları **uydurma**, her sayfanın köşesinde **DEMO** yazar.
- Gerçek dükkân adı, logo veya **sahte yorum kullanılmaz**. (Gerçek müşteri yorumları ancak müşteri izin verirse eklenir.)
- Telefon `0500 000 00 00`, WhatsApp `905000000000` yer tutucudur.

## Teknik

- Her site **tek dosya** (`index.html` içinde HTML + CSS + JS). Kütüphane, derleme, sunucu yok.
- Mobil uyumlu, hızlı. Dış bağımlılıklar: Google Fonts, Google Maps gömme (berber, kafe, oto),
  kafe demosundaki QR kodu için `api.qrserver.com` ve demo fotoğrafları için Unsplash.
- Her demonun kendi yazı tipi eşleşmesi var:

  | Demo | Başlık fontu | Metin fontu | Hava |
  |---|---|---|---|
  | Berber | Fraunces (serif) | Manrope | Klasik, lüks, siyah-altın |
  | Kafe | Instrument Serif | DM Sans | Sıcak, editoryal, krem-yeşil |
  | Oto | Space Grotesk | Inter | Koyu, teknik, mavi |
  | Usta | Bricolage Grotesque | Inter | Güven veren, turuncu-lacivert |

- **Fotoğraflar:** Demolardaki fotoğraflar [Unsplash](https://unsplash.com/license)'ten, ticari kullanıma
  ücretsiz açık örnek görsellerdir. Gerçek müşteri sitesinde **müşterinin kendi fotoğrafları** kullanılmalı
  (dükkânın kendisi, gerçek işler). Stok fotoğraf müşterinin dükkânıymış gibi sunulmamalı.
- Formların arka ucu yok: form doldurulunca mesaj **WhatsApp'ta hazır açılır**
  (oto demosunda ayrıca e-posta seçeneği var). Bu yüzden barındırma bedava kalır.

## Müşteriye göre 10 dakikada özelleştirme

Her dosyada `<script>` içinde şu blok var:

```js
/* MÜŞTERİYE GÖRE SADECE BU BÖLÜMÜ DEĞİŞTİRİN */
const SITE = { ad: "...", telefon: "...", whatsapp: "90...", renkler: {...}, hizmetler: [...] };
/* AŞAĞISINA DOKUNMAYIN */
```

Adım adım: [`docs/ozellestirme.md`](docs/ozellestirme.md)

## "Kendim düzenlemek istiyorum" diyen müşteri

**Google Sheets ile (ücretsiz, kod bilgisi gerekmez)** — berber ve kafe demolarında hazır.
Müşteri tabloda fiyatı değiştirir, site kendiliğinden güncellenir.
Kurulum: [`docs/google-sheets.md`](docs/google-sheets.md)

(Seçenek A, yani basit düzenleme paneli, sonraki adımlarda.)

## Ücretsiz yayın

[`docs/yayinlama.md`](docs/yayinlama.md): Vercel, Cloudflare Pages, GitHub Pages.
Müşteriye söylenecek: **"Hosting bedava, sadece alan adı ücreti var."**

## Satış malzemesi

- [`docs/brosur.html`](docs/brosur.html): Esnafa verilecek tek sayfalık broşür (tarayıcıda açıp yazdır → PDF)
- [`docs/whatsapp-mesaji.md`](docs/whatsapp-mesaji.md): WhatsApp tanıtım mesajları
- [`docs/fiverr-gig.md`](docs/fiverr-gig.md): Fiverr gig başlık, açıklama ve paket metinleri (İngilizce)

## Yerelde açmak

Dosyayı çift tıklayıp tarayıcıda açmak yeterli. Google Sheets özelliğini denemek için küçük bir sunucu açın:

```bash
python3 -m http.server 8000
```

Sonra tarayıcıda `http://localhost:8000` adresini açın.

## Yapılacaklar

- [x] Repo
- [x] 1. demo: Berber
- [x] 2. demo: Kafe
- [x] 3. demo: Oto servis / yıkama
- [x] 4. demo: Usta (tesisat / elektrik)
- [x] Broşür + WhatsApp tanıtım mesajı
- [x] Fiverr gig metinleri (İngilizce)
- [ ] Demoları ücretsiz yayına al (Vercel / Cloudflare Pages)
- [ ] Fiverr için İngilizce demo sürümleri
- [ ] Emlakçı demosu
- [ ] Seçenek A: basit düzenleme paneli
