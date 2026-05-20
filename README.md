# Mental Health Safe Zone System — Colorful WebGIS

Static website prototype untuk project **Smart City Mental Health Safe Zone System**.

Konsep: WebGIS untuk memetakan zona stres dan ruang pemulihan emosi di Kecamatan Depok, Kabupaten Sleman. Website ini memakai gaya visual modular seperti website produk/industri modern, dengan warna mental health yang tetap colorful.

## Struktur File

```text
.
├── index.html              # Landing page utama
├── map.html                # WebGIS interaktif berbasis Leaflet
├── dashboard.html          # Dashboard indikator dengan Chart.js
├── data.html               # Tabel dataset + download CSV/GeoJSON
├── methodology.html        # Tahapan SIG/SDI dan scoring
├── resources.html          # Self-check ringan dan panduan recovery
├── about.html              # Identitas project dan tim
├── 404.html                # Halaman fallback GitHub Pages
├── assets/
│   ├── css/styles.css
│   ├── js/site.js
│   ├── js/locations.js
│   ├── js/map.js
│   ├── js/dashboard.js
│   ├── js/data-table.js
│   └── img/logo.svg
├── data/
│   ├── locations.csv
│   └── locations.geojson
└── docs/
    ├── DESIGN_SYSTEM.md
    ├── PROJECT_BRIEF.md
    └── DEPLOYMENT.md
```

## Fitur

- Responsive landing page dengan animated particle canvas.
- WebGIS Leaflet + OpenStreetMap/CARTO basemap.
- Filter kategori: RTH, safe space, konseling, fasilitas kesehatan, komunitas, zona stres, transit.
- Search lokasi dan filter minimum Recovery Index.
- Detail panel lokasi, buffer radius, popup marker, geolocation, nearest safe zone, export GeoJSON.
- Dashboard indikator memakai Chart.js.
- Tabel dataset, download CSV dan GeoJSON.
- Halaman metodologi, resources, dan about.

## Cara Menjalankan Lokal

Karena project ini static, cukup buka `index.html` di browser. Untuk hasil lebih stabil, gunakan local server:

```bash
python -m http.server 8000
```

Lalu buka:

```text
http://localhost:8000
```

## Deploy ke GitHub Pages

1. Buat repository baru di GitHub.
2. Upload semua file/folder project ini ke repository.
3. Masuk ke **Settings → Pages**.
4. Pada **Build and deployment**, pilih:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
5. Klik Save.
6. Tunggu beberapa menit sampai GitHub memberikan URL website.

## Catatan Data

Data RTH dinormalisasi dari materi presentasi. Data non-RTH adalah placeholder prototype untuk kebutuhan demo. Sebelum digunakan untuk presentasi final atau implementasi nyata, validasi koordinat, nama tempat, jam buka, aksesibilitas, dan ketersediaan layanan.

## Libraries

- Leaflet.js
- Chart.js
- OpenStreetMap / CARTO basemap
- Google Fonts via CDN
