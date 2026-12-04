# Müşteriye Göre Özelleştirme (≈10 dakika)

Her demo tek bir `index.html` dosyasıdır. Değiştirilecek her şey dosyanın altındaki
`const SITE = { ... }` bloğundadır. **Bu bloğun dışına dokunmayın.**

## 1. Klasörü kopyala

```bash
cp -r berber musteri-ahmet-berber
```

## 2. `SITE` bloğunu doldur

| Alan | Ne yazılır | Örnek |
|---|---|---|
| `ad` | İşletme adı | `"Ahmet Usta Berber"` |
| `logoHarf` / `logoIkon` | Logo yerine harf veya emoji | `"A"`, `"🔧"` |
| `slogan` / `sloganHtml` | Büyük başlık. `Html` olanlarda `<em>` vurgu yapar | `"Klasik tıraş, <em>modern</em> dokunuş."` |
| `telefon` | Ekranda görünen numara | `"0532 123 45 67"` |
| `whatsapp` | Başında 90, boşluksuz. Arama butonları da bunu kullanır | `"905321234567"` |
| `adres` | Açık adres | |
| `haritaSorgu` | Google Maps'te aranacak metin (işletme Maps'te kayıtlıysa adını yazın) | `"Ahmet Usta Berber Kadıköy"` |
| `renkler` | Marka renkleri (hex) | `{ ana: "#c9a24b", koyu: "#141414" }` |
| `hizmetler` / `menu` / `paketler` | Fiyat listesi | |

Renk seçmek için: https://coolors.co veya müşterinin tabelasındaki renk.

## 3. DEMO rozetini kaldır

Gerçek müşteri sitesinde şu satırı silin:

```html
<div class="demo-rozet">DEMO</div>
```

Ayrıca alt bilgideki "Bu bir demo sitedir…" cümlesini silin.

## 4. Fotoğraf eklemek (kafe galerisi)

Fotoğrafları klasöre koyun (örn. `foto/salon.jpg`) ve `galeri` içinde `gorsel: "foto/salon.jpg"` yazın.
Fotoğrafları yüklemeden önce küçültün (genişlik ~1200px, https://squoosh.app).

## 5. Kontrol listesi

- [ ] Telefon ve WhatsApp butonları doğru numarayı açıyor mu? (telefondan deneyin)
- [ ] Harita doğru yeri gösteriyor mu?
- [ ] Fiyatlar güncel mi?
- [ ] DEMO rozeti ve demo cümlesi kaldırıldı mı?
- [ ] Sekme başlığı (`<title>`) ve `description` müşteriye göre güncellendi mi?
