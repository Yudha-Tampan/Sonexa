# Movixa

Website streaming, gabungan dua sumber data:

1. Home (home.html) - movies dan TV series dari TMDB, mengikuti pola scraping Hurawatch (dynamic API key dari config.js, mapping genre, dan 6 server streaming embed).
2. Dracin (dracin.html) - drama Asia sub Indonesia dari Dracinema, di-scrape langsung dari HTML dan API internal situs tersebut (regex native, tanpa dependency cheerio).

## Struktur

```
/
  home.html            Homepage - hero banner rotating, trending rails (TMDB)
  movies.html          Katalog film (popular/now playing/top rated/upcoming)
  tv.html              Katalog TV (popular/airing today/on the air/top rated)
  top-imdb.html        Ranking Top IMDb (movie/tv)
  search.html          Hasil pencarian (TMDB)
  detail-movie.html    Detail + player + season/episode + cast + similar (TMDB)
  watchlist.html       My List and riwayat tontonan gabungan (localStorage)
  dracin.html          Katalog drama Dracin, filter genre
  dracin-detail.html   Detail drama + player video native (HLS/MP4) + episode list
  vercel.json          Konfigurasi routing and function Vercel
  api/
    _lib.js            Shared helper TMDB (fetch, format item, generate stream)
    home.js            GET /api/home
    movies.js          GET /api/movies?filter=&page=
    tv.js              GET /api/tv?filter=&page=
    top-imdb.js        GET /api/top-imdb?type=&page=
    search.js          GET /api/search?q=&page=
    detail.js          GET /api/detail?type=&id=
    dracin.js          Endpoint gabungan Dracin, satu file untuk semua aksi:
                          GET /api/dracin?action=home
                          GET /api/dracin?action=collections
                          GET /api/dracin?action=movies&genre=&page=
                          GET /api/dracin?action=search&q=
                          GET /api/dracin?action=detail&slug=
                          GET /api/dracin?action=play&path=
  assets/
    css/style.css      Design tokens and komponen kustom (di atas Tailwind CDN)
    js/
      common.js         API client TMDB, localStorage store, render helpers
      chrome.js         Navbar and footer shared (branding Movixa, link Home/Dracin)
      home.js            Logic homepage
      catalog.js         Logic movies.html and tv.html
      detail-movie.js    Logic halaman detail TMDB
      dracin.js           Logic halaman katalog Dracin
      dracin-detail.js    Logic halaman detail Dracin, player HLS/MP4
```

## Kenapa Dracin digabung jadi satu file api/dracin.js

Vercel Hobby plan membatasi maksimal 12 serverless functions per deployment. Supaya jumlah function tetap kecil dan aman dari limit ini, semua aksi Dracin (home, collections, movies, search, detail, play) digabung jadi satu file dengan parameter query ?action= sebagai router internal, bukan file terpisah per aksi. Total function saat ini cuma 8, jauh di bawah limit.

## Fitur

- Navbar terpadu dengan link Home, Dracin, Movies, TV Shows, Top IMDb, My List
- Home: hero rotator otomatis, trending rails, katalog dengan pagination, player 6 server switchable, season/episode selector untuk TV
- Dracin: katalog drama dengan filter genre, player video native mendukung HLS (via hls.js) dan MP4 langsung, episode list, rekomendasi drama serupa
- Watchlist and Continue Watching gabungan (localStorage), mendukung item dari kedua sumber
- Skeleton loading di semua rail/grid
- Fully responsive, dark theme dengan aksen gradasi amber ke crimson (Marquee Noir)
- Tanpa komentar kode (//, /* */, <!-- -->) di seluruh file

## Setup deploy (Vercel)

1. Push folder ini ke repo GitHub, pastikan seluruh isi folder ada langsung di root repo (bukan di dalam subfolder tambahan).
2. Import ke Vercel, tidak perlu build command atau package.json (semua serverless function pakai native fetch, zero dependency).
3. Set framework preset ke Other.
4. Deploy.

Tidak ada environment variable yang wajib. API key TMDB diambil otomatis dari https://hurawatch.sx/config.js saat runtime dengan fallback key jika gagal. API key Dracin sudah disematkan di kode.

## Catatan

- Semua endpoint /api/* di-cache di edge Vercel (s-maxage) untuk mengurangi beban ke sumber asli.
- Player Home menggunakan iframe embed pihak ketiga; player Dracin menggunakan tag video native dengan hls.js untuk stream m3u8.
- Situs ini sendiri tidak menghosting file video apa pun.
