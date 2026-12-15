
export default `<section class="page-view bg-white" id="view-service-tours">
<!-- 1. HERO SECTION -->
<div class="bg-zap-soft border-b border-red-100 py-7 sm:py-12 lg:py-20 px-4 sm:px-6 lg:px-8">
<div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
<div class="lg:col-span-6 space-y-3.5 sm:space-y-5">
<span class="inline-block px-3 sm:px-4 py-1 rounded-full bg-white text-zap-red font-bold text-[11px] sm:text-xs tracking-widest uppercase border border-red-100">
            CAMBODIA TOURISM SERVICE · ZAP TOURS
          </span>
<h1 class="text-2xl sm:text-4xl lg:text-5xl font-bold font-serif-jp text-neutral-900 leading-tight">
            Discover Cambodia with ZAP Tours
          </h1>
<p class="text-neutral-600 text-sm sm:text-base lg:text-lg leading-relaxed">
            Explore Cambodia’s ancient temples, vibrant cities, beautiful landscapes, and tropical islands. Discover unforgettable local experiences with ZAP Tours.
          </p>
<div class="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 pt-1">
<a class="inline-flex items-center justify-center px-4 py-2.5 sm:px-7 sm:py-3.5 rounded-full font-bold text-xs sm:text-sm bg-zap-red hover:bg-zap-crimson text-white shadow-sm transition-colors text-center" href="#siem-reap-tours">
              Explore Cambodia Tours
            </a>
<a class="nav-trigger inline-flex items-center justify-center px-4 py-2.5 sm:px-7 sm:py-3.5 rounded-full font-bold text-xs sm:text-sm bg-white hover:bg-zap-soft text-zap-red border-2 border-zap-red shadow-sm transition-colors text-center" data-nav="contact" href="/en/contact">
              Contact Us
            </a>
</div>
<div class="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 pt-1">
<a class="px-3 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold bg-white text-zap-red border border-red-200 hover:bg-zap-red hover:text-white transition-colors text-center" href="#siem-reap-shared">Siem Reap Shared Tours</a>
<a class="px-3 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold bg-white text-zap-red border border-red-200 hover:bg-zap-red hover:text-white transition-colors text-center" href="#siem-reap-private">Siem Reap Private Tours</a>
<a class="px-3 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold bg-white text-neutral-700 border border-red-100 hover:border-zap-red hover:text-zap-red transition-colors text-center" href="#phnom-penh-tours">Phnom Penh</a>
<a class="px-3 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold bg-white text-neutral-700 border border-red-100 hover:border-zap-red hover:text-zap-red transition-colors text-center" href="#koh-rong-tours">Sihanoukville</a>
</div>
</div>
<div class="lg:col-span-6 order-first lg:order-last">
<div class="rounded-2xl overflow-hidden shadow-md sm:shadow-lg border-2 sm:border-4 border-white">
<img alt="Angkor Wat reflected in the lotus pond at golden hour in Siem Reap, Cambodia" class="w-full h-auto block max-w-full" src="/img/Cambodia_Tour/Siem_Reap/siem-reap-hero-banner.jpg"/>
</div>
</div>
</div>
</div>

<!-- 2. PRIMARY FEATURED DESTINATION: SIEM REAP (SHARED + PRIVATE) -->
<div class="max-w-7xl mx-auto py-16 sm:py-20 px-4 sm:px-6 lg:px-8" id="siem-reap-tours">
<div class="space-y-3" id="tours-experiences-bar">
<h2 class="text-3xl sm:text-4xl font-bold font-serif-jp text-neutral-900">
          Tours &amp; Experiences
        </h2>
<p class="text-neutral-600 text-base leading-relaxed">
          Shared and private tours across Siem Reap, Phnom Penh and Sihanoukville.
        </p>
<div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-2.5">
<div class="relative col-span-2 sm:col-span-1">
<svg aria-hidden="true" class="pointer-events-none absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
<input aria-label="Search tours" class="w-full h-10 sm:h-11 pl-9 sm:pl-10 pr-3 sm:pr-4 rounded-xl border border-neutral-200 bg-white text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-400 shadow-xs focus:outline-none focus:border-zap-red focus:ring-2 focus:ring-red-100 transition-all" id="tour-filter-search" placeholder="Search tours" type="search"/>
</div>
<div class="relative">
<select aria-label="Filter by region" class="w-full h-10 sm:h-11 px-3 sm:px-4 pr-8 sm:pr-10 rounded-xl border border-neutral-200 bg-white text-xs sm:text-sm text-neutral-800 truncate appearance-none cursor-pointer focus:outline-none focus:border-zap-red focus:ring-2 focus:ring-red-100 transition-all" id="tour-filter-region">
<option value="all">All regions</option>
<option value="siem-reap">Siem Reap</option>
<option value="phnom-penh">Phnom Penh</option>
<option value="south-coast">Sihanoukville</option>
</select>
<svg aria-hidden="true" class="pointer-events-none absolute right-2.5 sm:right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
</div>
<div class="relative">
<select aria-label="Filter by tour type" class="w-full h-10 sm:h-11 px-3 sm:px-4 pr-8 sm:pr-10 rounded-xl border border-neutral-200 bg-white text-xs sm:text-sm text-neutral-800 truncate appearance-none cursor-pointer focus:outline-none focus:border-zap-red focus:ring-2 focus:ring-red-100 transition-all" id="tour-filter-type">
<option value="all">All types</option>
<option value="shared">Shared Tour</option>
<option value="private">Private Tour</option>
</select>
<svg aria-hidden="true" class="pointer-events-none absolute right-2.5 sm:right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
</div>
</div>
<div class="hidden mt-6 rounded-2xl border border-red-100 bg-zap-soft p-6 text-center space-y-3" id="tour-filter-empty">
<p class="text-sm text-neutral-700 font-medium">No tours match your current search or filter.</p>
<button class="px-5 py-2 rounded-full bg-zap-red hover:bg-zap-crimson text-white text-xs font-bold transition-colors" id="tour-filter-reset" type="button">Reset filters</button>
</div>
</div>

<!-- 2A. SIEM REAP SHARED TOURS -->
<div id="siem-reap-shared">
<div class="tour-subband-header">
<div class="space-y-1">
<span class="tour-subband-badge">Shared Tour · Group Departure</span>
<h3 class="text-2xl font-bold font-serif-jp text-neutral-900">Shared &amp; Classic Tours — Siem Reap</h3>
<p class="text-sm text-neutral-600">Join fellow travelers with shared air-conditioned transportation and an English-speaking guide (subject to confirmation).</p>
</div>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Angkor Wat reflected in water at sunrise in Siem Reap, Cambodia" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Angkor_Sunrise/angkor.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>Shared Tour · Full Day</span></span>
<h3 class="zap-tour-card__title">Angkor Wat Sunrise Tour</h3>
<p class="zap-tour-card__desc">Watch the sunrise over the magnificent Angkor Wat and explore iconic temples of the Angkor complex.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>9H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Siem Reap</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-angkor" href="/en/tour-angkor"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Golden sunset behind Phnom Bakheng temple towers in Angkor, Cambodia" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Angkor_Sunset/phnom-bakheng-view.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>Shared Tour · Afternoon</span></span>
<h3 class="zap-tour-card__title">Phnom Bakheng Sunset Tour</h3>
<p class="zap-tour-card__desc">Explore Angkor Thom, Bayon, and Ta Prohm in afternoon light and watch the sunset from hilltop Phnom Bakheng.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>5H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Siem Reap</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-phnom-bakheng-sunset" href="/en/tour-phnom-bakheng-sunset"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Angkor temple ruins at sunset" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Angkor_Grand_Tour/bakhang.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>Shared Tour · Full Day</span></span>
<h3 class="zap-tour-card__title">Explore Angkor Grand Tour</h3>
<p class="zap-tour-card__desc">Visit Angkor Thom South Gate, Bayon, Ta Prohm, Preah Khan, and Neak Pean, then finish at Phnom Bakheng for sunset. Angkor Wat is excluded; sunset access is capacity-limited.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>10-11H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Siem Reap</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-angkor-grand" href="/en/tour-angkor-grand"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Traditional stilt houses at Kampong Phluk on Tonle Sap Lake, Cambodia" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Tonle_Sap_Lake_Tour/kampong-phluk-village.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M3 16.5c2 0 2.5-1 4.5-1s2.5 1 4.5 1 2.5-1 4.5-1 2.5 1 4.5 1v2c-2 0-2.5-1-4.5-1s-2.5 1-4.5 1-2.5-1-4.5-1-2.5 1-4.5 1v-2ZM5 14l-1-3h16l-1.5 3H5Zm4-4V6h6v4H9Z"/></svg><span>Shared Tour · Half Day</span></span>
<h3 class="zap-tour-card__title">Tonle Sap Floating Village — Kampong Phluk</h3>
<p class="zap-tour-card__desc">Discover traditional lakeside stilt communities, boat journeys, and seasonal flooded forest scenery.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>4H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Siem Reap</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-tonle-sap" href="/en/tour-tonle-sap"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Pink sandstone temple of Banteay Srei reflected in its moat in Siem Reap, Cambodia" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Banteay_Srei_Countryside/banteay-srei-temple.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>Shared Tour · Half Day</span></span>
<h3 class="zap-tour-card__title">Banteay Srei &amp; Countryside Tour</h3>
<p class="zap-tour-card__desc">Visit the intricate pink sandstone temple of Banteay Srei and enjoy peaceful Cambodian rural scenery.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>4.5H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Siem Reap</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-banteay-srei" href="/en/tour-banteay-srei"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Cascading waterfalls surrounded by lush jungle at Phnom Kulen National Park, Cambodia" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Phnom_Kulen_Waterfall/phnom-kulen-waterfall.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 4 17h16L12 3Zm0 4.2L16.3 15H7.7L12 7.2ZM3 19h18v2H3v-2Z"/></svg><span>Shared Tour · Full Day</span></span>
<h3 class="zap-tour-card__title">Phnom Kulen Nature &amp; Waterfall Tour</h3>
<p class="zap-tour-card__desc">Explore the River of a Thousand Lingas, Preah Ang Thom reclining Buddha, and refreshing Kulen waterfalls.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>7.5H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Siem Reap</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-phnom-kulen" href="/en/tour-phnom-kulen"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Seven-tiered Prasat Thom sandstone pyramid at Koh Ker in Cambodia" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Koh_Ker_Beng_Mealea/koh-ker-prasat-thom1.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>Shared Tour · Full Day</span></span>
<h3 class="zap-tour-card__title">Koh Ker &amp; Beng Mealea Temple Tour</h3>
<p class="zap-tour-card__desc">Journey beyond central Angkor to Koh Ker’s stepped pyramid temple and the jungle ruins of Beng Mealea.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8.5H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Siem Reap</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-koh-ker-beng-mealea" href="/en/tour-koh-ker-beng-mealea"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Roluos Group temples at sunrise in Siem Reap, Cambodia" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Roluos_Group/roluos-group-temples.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>Shared Tour · Half Day</span></span>
<h3 class="zap-tour-card__title">Roluos Group Half-Day Discovery Tour</h3>
<p class="zap-tour-card__desc">Discover the ancient Roluos Group temples, including Preah Ko, Bakong, and Lolei. Experience the early Khmer architectural heritage outside the main Angkor complex.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>4H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Siem Reap</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-roluos-group-half-day" href="/en/tour-roluos-group-half-day"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Roluos Group temples and Beng Mealea jungle ruins in Siem Reap, Cambodia" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Beng_Mealea/beng-mealea-ruins.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>Shared Tour · Extended Half Day</span></span>
<h3 class="zap-tour-card__title">Roluos Group & Beng Mealea Temple Tour</h3>
<p class="zap-tour-card__desc">Explore the historic Roluos Group temples before continuing to the fascinating jungle ruins of Beng Mealea. Ancient brick temples and atmospheric forest-covered ruins.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>6H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Siem Reap</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-roluos-beng-mealea" href="/en/tour-roluos-beng-mealea"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>

</div>
</div>

<!-- 2B. SIEM REAP PRIVATE TOURS -->
<div id="siem-reap-private">
<div class="tour-subband-header">
<div class="space-y-1">
<span class="tour-subband-badge">Private Tour · Flexible Pace</span>
<h3 class="text-2xl font-bold font-serif-jp text-neutral-900">Private Tours — Siem Reap</h3>
<p class="text-sm text-neutral-600">Flexible arrangements, personalized pacing, and private air-conditioned vehicle where confirmed in your package.</p>
</div>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Golden sunrise behind the five towers of Angkor Wat in Cambodia" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Angkor_Sunrise/angkor.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>Private Tour · Full Day</span></span>
<h3 class="zap-tour-card__title">Private Angkor Wat Sunrise Tour</h3>
<p class="zap-tour-card__desc">Enjoy a personalized sunrise experience at Angkor Wat followed by Angkor Thom, Bayon, and Ta Prohm.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>9H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Siem Reap</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-private-angkor-sunrise" href="/en/tour-private-angkor-sunrise"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Phnom Bakheng hilltop sanctuary under warm Angkor sunset skies in Cambodia" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Angkor_Sunset/phnom-bakheng-temple.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>Private Tour · Afternoon</span></span>
<h3 class="zap-tour-card__title">Private Phnom Bakheng Sunset Tour</h3>
<p class="zap-tour-card__desc">Discover Angkor Thom, Bayon, and Ta Prohm in afternoon light followed by sunset at Phnom Bakheng.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>5H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Siem Reap</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-private-angkor-sunset" href="/en/tour-private-angkor-sunset"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Smiling stone towers of Bayon Temple in Angkor Thom, Cambodia" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Angkor_Grand_Tour/bayon-temple.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>Private Tour · Full Day</span></span>
<h3 class="zap-tour-card__title">Private Angkor Temple Discovery Tour</h3>
<p class="zap-tour-card__desc">Explore Angkor Thom South Gate, Bayon, Baphuon, Ta Prohm, and Angkor Wat at your own pace.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>7.5H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Siem Reap</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-private-angkor-discovery" href="/en/tour-private-angkor-discovery"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Carved pink sandstone architecture at Banteay Srei in Cambodia" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Banteay_Srei_Countryside/banteay-srei-sandstone.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 4 17h16L12 3Zm0 4.2L16.3 15H7.7L12 7.2ZM3 19h18v2H3v-2Z"/></svg><span>Private Tour · Full Day</span></span>
<h3 class="zap-tour-card__title">Private Banteay Srei &amp; Kulen Tour</h3>
<p class="zap-tour-card__desc">Combine Banteay Srei’s intricate architecture with Phnom Kulen’s sacred river carvings and waterfall.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8.5H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Siem Reap</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-private-banteay-srei-kulen" href="/en/tour-private-banteay-srei-kulen"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Cascading waterfalls at Phnom Kulen National Park, Siem Reap, Cambodia" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Phnom_Kulen_Waterfall/kulen-waterfall-view.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 4 17h16L12 3Zm0 4.2L16.3 15H7.7L12 7.2ZM3 19h18v2H3v-2Z"/></svg><span>Private Tour · Full Day</span></span>
<h3 class="zap-tour-card__title">Private Phnom Kulen Nature &amp; Waterfall Tour</h3>
<p class="zap-tour-card__desc">Explore Phnom Kulen’s River of a Thousand Lingas, reclining Buddha, and waterfalls at your own private pace.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>7.5H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Siem Reap</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-private-phnom-kulen" href="/en/tour-private-phnom-kulen"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Moss-covered jungle ruins of Beng Mealea Temple in Cambodia" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Koh_Ker_Beng_Mealea/beng-mealea-jungle-ruins.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>Private Tour · Full Day</span></span>
<h3 class="zap-tour-card__title">Private Koh Ker &amp; Beng Mealea Tour</h3>
<p class="zap-tour-card__desc">Enjoy a private overland journey to Prasat Thom pyramid at Koh Ker and the forest-wrapped Beng Mealea ruins.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8.5H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Siem Reap</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-private-koh-ker-beng-mealea" href="/en/tour-private-koh-ker-beng-mealea"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Colorful stilt houses rising above Tonle Sap Lake at Kampong Phluk, Cambodia" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Tonle_Sap_Lake_Tour/kampong-phluk-stilts.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M3 16.5c2 0 2.5-1 4.5-1s2.5 1 4.5 1 2.5-1 4.5-1 2.5 1 4.5 1v2c-2 0-2.5-1-4.5-1s-2.5 1-4.5 1-2.5-1-4.5-1-2.5 1-4.5 1v-2ZM5 14l-1-3h16l-1.5 3H5Zm4-4V6h6v4H9Z"/></svg><span>Private Tour · Half Day</span></span>
<h3 class="zap-tour-card__title">Private Tonle Sap Floating Village Tour</h3>
<p class="zap-tour-card__desc">Explore Kampong Phluk stilt village, boat waterways, and Tonle Sap Lake with a private travel arrangement.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>4H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Siem Reap</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-private-tonle-sap" href="/en/tour-private-tonle-sap"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
</div>
</div>
</div>

<!-- 3. SECONDARY DESTINATION: PHNOM PENH -->
<div class="bg-zap-soft border-y border-red-100 py-14 sm:py-16 px-4 sm:px-6 lg:px-8" id="phnom-penh-tours">
<div class="max-w-7xl mx-auto space-y-8">
<div class="max-w-3xl space-y-2">
<span class="text-xs font-extrabold tracking-widest text-zap-red uppercase block">SECONDARY DESTINATION · CAPITAL</span>
<h2 class="text-2xl sm:text-3xl font-bold font-serif-jp text-neutral-900">
              Phnom Penh Tours
            </h2>
<p class="text-neutral-600 text-sm sm:text-base leading-relaxed">
              Explore Cambodia’s vibrant capital along the Mekong and Tonle Sap rivers, featuring royal heritage, Khmer art, and historic city landmarks.
            </p>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Silver Pagoda and golden Khmer roofs in Phnom Penh, Cambodia" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Phnom_Penh/Phnom_Penh_Half_Day/Royal-Palace.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>Phnom Penh · Half Day</span></span>
<h3 class="zap-tour-card__title">Phnom Penh Half-Day City Highlights</h3>
<p class="zap-tour-card__desc">Explore the Royal Palace area, Wat Phnom, Independence Monument, and the riverfront on a compact route; access and stop order depend on confirmation.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>4H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Phnom Penh</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-phnom-penh-half-day" href="/en/tour-phnom-penh-half-day"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Royal Palace Throne Hall and gardens in Phnom Penh, Cambodia" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Phnom_Penh/Phnom_Penh_City_Tour/main-tour.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>Phnom Penh · Full Day</span></span>
<h3 class="zap-tour-card__title">Phnom Penh Full-Day City Discovery Tour</h3>
<p class="zap-tour-card__desc">Discover Phnom Penh's royal heritage, Khmer art, markets, and riverside landmarks. Tuol Sleng is offered separately on the dedicated remembrance tour.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Phnom Penh</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-phnom-penh" href="/en/tour-phnom-penh"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Fresh Khmer skewers and street food at Phnom Penh Night Market" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Phnom_Penh/Phnom_Penh_Street_Food/street-food-skewers.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 4 17h16L12 3Zm0 4.2L16.3 15H7.7L12 7.2ZM3 19h18v2H3v-2Z"/></svg><span>Phnom Penh · Evening</span></span>
<h3 class="zap-tour-card__title">Phnom Penh Nightlife Street Food Tour</h3>
<p class="zap-tour-card__desc">Sample grilled Khmer skewers, local snacks, coconut ice cream, and vibrant Phnom Penh Night Market flavors with a local guide.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>4H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Phnom Penh</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-phnom-penh-street-food" href="/en/tour-phnom-penh-street-food"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Hilltop royal stupas of Oudong Mountain rising above Cambodian palms" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Phnom_Penh/Phnom_Penh_Oudong/oudong-mountain-panoramic.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 4 17h16L12 3Zm0 4.2L16.3 15H7.7L12 7.2ZM3 19h18v2H3v-2Z"/></svg><span>Phnom Penh · Full Day</span></span>
<h3 class="zap-tour-card__title">Full-Day Discover Oudong Mountain &amp; Phnom Penh City Tour</h3>
<p class="zap-tour-card__desc">Climb Cambodia’s historic former royal capital at Oudong Mountain for panoramic stupas, then visit key Phnom Penh landmarks.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Phnom Penh</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-phnom-penh-oudong" href="/en/tour-phnom-penh-oudong"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>



</div>
</div>
</div>

<!-- 4. SECONDARY DESTINATION: KOH RONG -->
<div class="max-w-7xl mx-auto py-14 sm:py-16 px-4 sm:px-6 lg:px-8 space-y-8" id="koh-rong-tours">
<div class="max-w-3xl space-y-2">
<span class="text-xs font-extrabold tracking-widest text-zap-red uppercase block">SECONDARY DESTINATION · ISLANDS &amp; SOUTH COAST</span>
<h2 class="text-2xl sm:text-3xl font-bold font-serif-jp text-neutral-900">
            Sihanoukville &amp; South Coast Tours
          </h2>
<p class="text-neutral-600 text-sm sm:text-base leading-relaxed">
            Explore Cambodia’s tropical islands and southern coast—from Koh Rong, Koh Rong Samloem, and Koh Thas snorkeling to Sihanoukville city tours, Khmer cooking classes, and mangrove adventures.
          </p>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Tumnuk Rolok Fishing Village and coastal boats in Sihanoukville, Cambodia" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Sihanoukville_Koh_Rong/Sihanoukville_Half_Day/tumnuk-rolok-fishing-village.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>Sihanoukville · 5 Hours</span></span>
<h3 class="zap-tour-card__title">Sihanoukville Shore Excursion: 5-Hour Half-Day City Tour</h3>
<p class="zap-tour-card__desc">Gate 01 cruise port or hotel pickup—visit Wat Leu Temple, Phsar Leu Market, Tumnuk Rolok Fishing Port, and Otres Beach.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>5H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Sihanoukville</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-sihanoukville-half-day" href="/en/tour-sihanoukville-half-day"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Wat Krom Pagoda and coastal sights on a Sihanoukville shore excursion" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Sihanoukville_Koh_Rong/Sihanoukville_Shore_Excursion/wat-krom-sanctuary.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>Shore Excursion · 6 Hours</span></span>
<h3 class="zap-tour-card__title">Shore Excursion: A Glimpse of Sihanoukville Private Tour</h3>
<p class="zap-tour-card__desc">Explore the Fishing Port, Phsar Leu Market, Wat Krom, Kbal Chhay Waterfall or Prince Island, and Otres &amp; Sokha Beaches.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>6H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Sihanoukville</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-sihanoukville-shore-excursion" href="/en/tour-sihanoukville-shore-excursion"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Traditional Cambodian Fish Amok prepared during a Khmer cooking class" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Sihanoukville_Koh_Rong/Sihanoukville_Cooking_Class/khmer-fish-amok.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 4 17h16L12 3Zm0 4.2L16.3 15H7.7L12 7.2ZM3 19h18v2H3v-2Z"/></svg><span>Culinary · 6 Hours</span></span>
<h3 class="zap-tour-card__title">Private Cooking Class and City Tour</h3>
<p class="zap-tour-card__desc">Shop Phsar Leu Market, cook authentic Khmer dishes with a local chef, and visit Wat Leu, Fishing Village, and beach.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>6H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Sihanoukville</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-sihanoukville-cooking-class" href="/en/tour-sihanoukville-cooking-class"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Sihanoukville coastal beach and Ream Mangrove Forest private tour" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Sihanoukville_Koh_Rong/Sihanoukville_Full_Day/sihanoukville-beach-panorama.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="9" r="3.5"/><path d="M3 16c2 0 3-1 5-1s3 1 5 1 3-1 5-1 2 .5 3 .8v2c-1-.3-2-.8-3-.8-2 0-3 1-5 1s-3-1-5-1-3 1-5 1v-2Z"/></svg><span>Sihanoukville · 8 Hours</span></span>
<h3 class="zap-tour-card__title">Sihanoukville Full Day Private Tour</h3>
<p class="zap-tour-card__desc">Experience Kbal Chhay Waterfall, a tranquil Mangrove Forest boat trip, Prince Island walk, and sandy beaches.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Sihanoukville</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-sihanoukville-full-day" href="/en/tour-sihanoukville-full-day"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Traditional wooden boat for Koh Thas and Koh Rong Sanloem snorkeling" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Sihanoukville_Koh_Rong/Koh_Rong_Island_Tour/Sihanoukville_pier.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M3 16.5c2 0 2.5-1 4.5-1s2.5 1 4.5 1 2.5-1 4.5-1 2.5 1 4.5 1v2c-2 0-2.5-1-4.5-1s-2.5 1-4.5 1-2.5-1-4.5-1-2.5 1-4.5 1v-2ZM5 14l-1-3h16l-1.5 3H5Zm4-4V6h6v4H9Z"/></svg><span>Koh Rong · 8 Hours</span></span>
<h3 class="zap-tour-card__title">Private Full Day Snorkeling Tour to Koh Thas &amp; Koh Rong Sanloem</h3>
<p class="zap-tour-card__desc">Sail by traditional wooden boat for coral snorkeling at uninhabited Koh Thas and white-sand relaxation at Koh Rong Sanloem.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Koh Rong</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-koh-rong-snorkeling" href="/en/tour-koh-rong-snorkeling"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="Turquoise waters and white sand across Koh Rong, Koh Rong Samloem, and Koh Koun" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Sihanoukville_Koh_Rong/Koh_Rong_Sunset_Tour/saracen-bay-across.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="9" r="3.5"/><path d="M3 16c2 0 3-1 5-1s3 1 5 1 3-1 5-1 2 .5 3 .8v2c-1-.3-2-.8-3-.8-2 0-3 1-5 1s-3-1-5-1-3 1-5 1v-2Z"/></svg><span>3 Islands · 8 Hours</span></span>
<h3 class="zap-tour-card__title">Three Beautiful Islands Of Sihanoukville Private Tour</h3>
<p class="zap-tour-card__desc">Hop across Koh Rong, Koh Rong Samloem, and Koh Koun for pristine beaches, clear-water snorkeling, and relaxed island vibes.</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>Koh Rong</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>Free cancellation</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-koh-rong-three-islands-sunset" href="/en/tour-koh-rong-three-islands-sunset"><span>View Details</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/en/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>Contact Us</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
</div>
</div>
</section>`;
