# Fiyatları Google Sheets'ten Güncelleme

Müşteri fiyatı tabloda değiştirir, site kendiliğinden güncellenir. Ücretsiz, kod bilgisi gerekmez.
Şu an **berber** ve **kafe** demolarında hazır.

## Kurulum (bir kere, 5 dakika)

1. Müşteri adına (ya da müşterinin hesabında) yeni bir Google E-Tablo açın.
2. İlk satıra başlıkları yazın:

   **Berber:**

   | ad | fiyat | aciklama |
   |---|---|---|
   | Saç Kesimi | 400 | Yıkama dahil · 30 dk |
   | Sakal Tıraşı | 250 | Sıcak havlu ile |

   **Kafe:**

   | kategori | ad | fiyat | aciklama | etiket |
   |---|---|---|---|---|
   | Kahveler | Latte | 130 | Yulaf sütü seçeneğiyle | |
   | Kahveler | Soğuk Demleme | 140 | | Yeni |
   | Tatlılar | Brownie | 170 | Dondurma ile | |

3. **Dosya → Paylaş → Web'de yayınla** → ilgili sayfayı seçin → biçim olarak **Virgülle ayrılmış değerler (.csv)** → **Yayınla**.
4. Çıkan bağlantıyı kopyalayın ve sitedeki `SITE` bloğunda şu alana yapıştırın:

   ```js
   sheetCsv: "https://docs.google.com/spreadsheets/d/e/....../pub?output=csv",
   ```

5. Müşteriye tabloyu **düzenleyici** olarak paylaşın.

## Nasıl çalışır?

- Site açılınca önce dosyadaki listeyi gösterir, ardından tabloyu okuyup listeyi yeniler.
- Tablo okunamazsa (internet, yanlış bağlantı) dosyadaki liste görünmeye devam eder; site bozulmaz.
- Google yayınlanan tabloyu birkaç dakikada bir yeniler; değişiklik siteye **1–5 dakika** içinde yansır.

## Müşteriye anlatılacak

> "Fiyat değiştirmek istediğinizde bu tabloyu açın, rakamı değiştirin. Birkaç dakika içinde sitede görünür.
> Satır ekleyerek yeni hizmet, satır silerek hizmet kaldırabilirsiniz. Başlık satırına dokunmayın."
