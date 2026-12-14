# NOX — Tanıtım sitesi

Saf HTML, CSS ve JavaScript ile hazırlanmıştır. Derleme veya sunucu tarafı kod gerektirmez.

## Dosya yapısı

- `index.html` — 14 bölümlü tanıtım sitesi
- `404.html` — Türkçe/İngilizce/Bulgarca hata sayfası
- `nox_orb.html` — Orb'un tek başına gösterimi
- `css/style.css` — Tasarım ve animasyonlar
- `js/` — İstenen sırada yüklenen JavaScript modülleri
- `assets/favicon.svg` — Site simgesi
- `assets/og.png` — 1200×630 paylaşım görseli
- `site.webmanifest`, `robots.txt`, `.nojekyll`

## Yerelde çalıştırma

Klasörü açıp terminalde:

```bash
python -m http.server 8000
```

Ardından `http://localhost:8000` adresini aç. Dosyayı doğrudan `file://` ile açmak yerine yerel sunucu kullan; tarayıcı güvenlik kuralları bazı özellikleri kısıtlayabilir.

## GitHub Pages'e yayınlama

1. GitHub'da `NOX` adlı bir repository oluştur.
2. Bu klasörün **içindeki tüm dosya ve klasörleri** repository'nin köküne yükle.
3. `index.html` içindeki `KULLANICI` yer tutucularını GitHub kullanıcı adınla değiştir.
4. Repository → **Settings → Pages** bölümünde **Deploy from a branch** seç.
5. Branch olarak `main`, klasör olarak `/ (root)` seç ve kaydet.
6. Birkaç dakika sonra `https://KULLANICI.github.io/NOX/` adresinden kontrol et.
7. `index.html` içindeki `og:image` adresini gerçek yayın adresinle güncelle.

## Yayın öncesi kişiselleştirilecek alanlar

- `https://github.com/KULLANICI/NOX` ve `https://KULLANICI.github.io/NOX/`
- Destek e-postası: `huseyinmilazim49@gmail.com` (değiştirmek istersen `index.html` ve `js/lang-data.js` içinde güncelle)
- NOX.exe indirme bağlantısı GitHub Releases → `latest` sayfasına yönelir. İlk sürümü yayımladığında `.exe` dosyasını bir GitHub Release'e ekle.

## Önemli not

Sitedeki komut demosu ve komut merkezi verileri tanıtım amaçlı örneklerdir; gerçek cihaz telemetrisi veya gerçek bir NOX oturumu değildir. Gerçek uygulama indirme bağlantısının çalışması için GitHub Release oluşturulmalıdır.
