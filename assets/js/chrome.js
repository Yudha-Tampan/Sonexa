
(function () {
  const headerHtml = `
  <header id="siteHeader" class="fixed top-0 inset-x-0 z-50 transition-all duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
      <div class="flex items-center justify-between h-16">
        <a href="/home.html" class="flex items-center gap-2 shrink-0">
          <span class="relative w-8 h-8 rounded-lg marquee-gradient flex items-center justify-center font-display text-ink text-lg">M</span>
          <span class="font-display text-xl tracking-wide">MOV<span class="marquee-text">IXA</span></span>
        </a>

        <nav class="hidden md:flex items-center gap-7 text-sm font-semibold">
          <a data-nav-link href="/home.html" class="text-paper/70 hover:text-amber-300 transition-colors">Home</a>
          <a data-nav-link href="/dracin.html" class="text-paper/70 hover:text-amber-300 transition-colors">Dracin</a>
          <a data-nav-link href="/movies.html" class="text-paper/70 hover:text-amber-300 transition-colors">Movies</a>
          <a data-nav-link href="/tv.html" class="text-paper/70 hover:text-amber-300 transition-colors">TV Shows</a>
          <a data-nav-link href="/top-imdb.html" class="text-paper/70 hover:text-amber-300 transition-colors">Top IMDb</a>
          <a data-nav-link href="/watchlist.html" class="text-paper/70 hover:text-amber-300 transition-colors">My List</a>
        </nav>

        <div class="flex items-center gap-3">
          <form id="navSearchForm" class="hidden sm:flex items-center relative">
            <input id="navSearchInput" type="text" placeholder="Search titles..."
              class="w-48 lg:w-64 bg-white/5 border border-white/10 rounded-full py-2 pl-4 pr-9 text-sm placeholder:text-paper/40 focus:w-64 lg:focus:w-72 focus:border-amber-400/50 transition-all outline-none" />
            <button type="submit" aria-label="Search" class="absolute right-3 text-paper/50 hover:text-amber-300">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            </button>
          </form>
          <button id="mobileMenuBtn" aria-label="Toggle menu" class="md:hidden p-2 text-paper/80">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
        </div>
      </div>

      <div id="mobileMenu" class="hidden md:hidden pb-4 space-y-3 border-t border-white/10 pt-4">
        <form id="mobileSearchForm" class="flex items-center relative mb-3">
          <input id="mobileSearchInput" type="text" placeholder="Search titles..."
            class="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-4 pr-9 text-sm placeholder:text-paper/40 outline-none" />
          <button type="submit" aria-label="Search" class="absolute right-3 text-paper/50"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z"/></svg></button>
        </form>
        <a href="/home.html" class="block py-1.5 text-paper/80 font-semibold">Home</a>
        <a href="/dracin.html" class="block py-1.5 text-paper/80 font-semibold">Dracin</a>
        <a href="/movies.html" class="block py-1.5 text-paper/80 font-semibold">Movies</a>
        <a href="/tv.html" class="block py-1.5 text-paper/80 font-semibold">TV Shows</a>
        <a href="/top-imdb.html" class="block py-1.5 text-paper/80 font-semibold">Top IMDb</a>
        <a href="/watchlist.html" class="block py-1.5 text-paper/80 font-semibold">My List</a>
      </div>
    </div>
  </header>`;

  const footerHtml = `
  <footer class="border-t border-white/5 mt-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 grid sm:grid-cols-2 md:grid-cols-4 gap-8">
      <div class="md:col-span-1">
        <a href="/home.html" class="flex items-center gap-2 mb-3">
          <span class="w-7 h-7 rounded-lg marquee-gradient flex items-center justify-center font-display text-ink text-base">M</span>
          <span class="font-display text-lg">MOV<span class="marquee-text">IXA</span></span>
        </a>
        <p class="text-sm text-paper/50 leading-relaxed">Every marquee tells a story. Stream movies and series, curated in one place.</p>
      </div>
      <div>
        <h4 class="eyebrow mb-4">Browse</h4>
        <ul class="space-y-2 text-sm text-paper/60">
          <li><a href="/dracin.html" class="hover:text-amber-300">Dracin</a></li>
          <li><a href="/movies.html" class="hover:text-amber-300">Movies</a></li>
          <li><a href="/tv.html" class="hover:text-amber-300">TV Shows</a></li>
          <li><a href="/top-imdb.html" class="hover:text-amber-300">Top IMDb</a></li>
          <li><a href="/watchlist.html" class="hover:text-amber-300">My List</a></li>
        </ul>
      </div>
      <div>
        <h4 class="eyebrow mb-4">Filters</h4>
        <ul class="space-y-2 text-sm text-paper/60">
          <li><a href="/movies.html?filter=now_playing" class="hover:text-amber-300">Now Playing</a></li>
          <li><a href="/movies.html?filter=upcoming" class="hover:text-amber-300">Upcoming</a></li>
          <li><a href="/tv.html?filter=airing_today" class="hover:text-amber-300">Airing Today</a></li>
          <li><a href="/tv.html?filter=on_the_air" class="hover:text-amber-300">On The Air</a></li>
        </ul>
      </div>
      <div>
        <h4 class="eyebrow mb-4">Notice</h4>
        <p class="text-sm text-paper/50 leading-relaxed">This site indexes public metadata for reference only and links to third-party embed players. We host no video files ourselves.</p>
      </div>
    </div>
    <div class="border-t border-white/5 py-6 text-center text-xs text-paper/30">
      &copy; ${new Date().getFullYear()} Movixa. Data courtesy of TMDB. Not affiliated with TMDB.
    </div>
  </footer>`;

  document.addEventListener('DOMContentLoaded', () => {
    const headerMount = document.getElementById('headerMount');
    const footerMount = document.getElementById('footerMount');
    if (headerMount) headerMount.outerHTML = headerHtml;
    if (footerMount) footerMount.outerHTML = footerHtml;
    initNavbar();
    highlightActiveNav();

    const mobileForm = document.getElementById('mobileSearchForm');
    if (mobileForm) {
      mobileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = document.getElementById('mobileSearchInput').value.trim();
        if (q) window.location.href = `/search.html?q=${encodeURIComponent(q)}`;
      });
    }
  });
})();
