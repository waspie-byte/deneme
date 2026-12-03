# Ücretsiz Yayına Alma

Siteler statik dosya olduğu için üç seçenek de **ücretsiz**. Müşteriye: **"Hosting bedava, sadece alan adı ücreti var."**

## Vercel (hesap var)

1. https://vercel.com/new → bu GitHub reposunu içe aktarın.
2. Framework: **Other**, build komutu boş, output dizini boş (kök).
3. Deploy. Adres: `https://<proje>.vercel.app/berber/` gibi olur.
4. Müşteri sitesi için: müşterinin klasörünü ayrı bir repoya koyun (veya aynı repoda **Root Directory** olarak o klasörü seçin) → **Settings → Domains** → alan adını ekleyin.

## Cloudflare Pages (alan adı bağlamak en kolay)

1. https://dash.cloudflare.com → **Workers & Pages → Create → Pages → Connect to Git**.
2. Repoyu seçin. Build komutu boş, output dizini `/` (veya müşteri klasörü).
3. **Custom domains** → alan adını ekleyin. Alan adı Cloudflare'de ise DNS otomatik ayarlanır.

## GitHub Pages

1. Repo → **Settings → Pages** → Source: **Deploy from a branch** → `main` / `(root)`.
2. Adres: `https://<kullanıcı>.github.io/<repo>/berber/`
3. Not: Repo gizli (private) ise ücretsiz planda GitHub Pages açılmaz; ya repoyu herkese açık yapın ya da Vercel/Cloudflare kullanın.

## Alan adı

- `.com` yıllık ~10–15 $; `.com.tr` için Türkiye'deki kayıt firmaları (fiyatlar değişken, kayıt sırasında kontrol edin).
- Alan adını **müşterinin adına** kaydettirin; müşteri isterse başka yere taşıyabilsin.
