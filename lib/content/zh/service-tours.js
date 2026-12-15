
export default `<section class="page-view bg-white" id="view-service-tours">
<!-- 1. HERO SECTION -->
<div class="bg-zap-soft border-b border-red-100 py-7 sm:py-12 lg:py-20 px-4 sm:px-6 lg:px-8">
<div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
<div class="lg:col-span-6 space-y-3.5 sm:space-y-5">
<span class="inline-block px-3 sm:px-4 py-1 rounded-full bg-white text-zap-red font-bold text-[11px] sm:text-xs tracking-widest uppercase border border-red-100">
            柬埔寨本土旅游服务 · ZAP 旅游
          </span>
<h1 class="text-2xl sm:text-4xl lg:text-5xl font-bold font-serif-jp text-neutral-900 leading-tight">
            与 ZAP 旅游 一起探索柬埔寨
          </h1>
<p class="text-neutral-600 text-sm sm:text-base lg:text-lg leading-relaxed">
            探索柬埔寨的古老寺庙、活力都市、迷人自然风光与热带海岛。与 ZAP 旅游 一起开启难忘的本地体验。
          </p>
<div class="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 pt-1">
<a class="inline-flex items-center justify-center px-4 py-2.5 sm:px-7 sm:py-3.5 rounded-full font-bold text-xs sm:text-sm bg-zap-red hover:bg-zap-crimson text-white shadow-sm transition-colors text-center" href="#siem-reap-tours">
              探索柬埔寨旅游
            </a>
<a class="nav-trigger inline-flex items-center justify-center px-4 py-2.5 sm:px-7 sm:py-3.5 rounded-full font-bold text-xs sm:text-sm bg-white hover:bg-zap-soft text-zap-red border-2 border-zap-red shadow-sm transition-colors text-center" data-nav="contact" href="/zh/contact">
              联系我们
            </a>
</div>
<div class="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 pt-1">
<a class="px-3 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold bg-white text-zap-red border border-red-200 hover:bg-zap-red hover:text-white transition-colors text-center" href="#siem-reap-shared">暹粒拼团游</a>
<a class="px-3 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold bg-white text-zap-red border border-red-200 hover:bg-zap-red hover:text-white transition-colors text-center" href="#siem-reap-private">暹粒私人包团</a>
<a class="px-3 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold bg-white text-neutral-700 border border-red-100 hover:border-zap-red hover:text-zap-red transition-colors text-center" href="#phnom-penh-tours">金边</a>
<a class="px-3 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold bg-white text-neutral-700 border border-red-100 hover:border-zap-red hover:text-zap-red transition-colors text-center" href="#koh-rong-tours">西哈努克</a>
</div>
</div>
<div class="lg:col-span-6 order-first lg:order-last">
<div class="rounded-2xl overflow-hidden shadow-md sm:shadow-lg border-2 sm:border-4 border-white">
<img alt="柬埔寨暹粒荷花池中倒映的吴哥窟" class="w-full h-auto block max-w-full" src="/img/Cambodia_Tour/Siem_Reap/siem-reap-hero-banner.jpg"/>
</div>
</div>
</div>
</div>

<!-- 2. PRIMARY FEATURED DESTINATION: SIEM REAP (SHARED + PRIVATE) -->
<div class="max-w-7xl mx-auto py-16 sm:py-20 px-4 sm:px-6 lg:px-8" id="siem-reap-tours">
<div class="space-y-3" id="tours-experiences-bar">
<h2 class="text-3xl sm:text-4xl font-bold font-serif-jp text-neutral-900">
          精选旅游与体验
        </h2>
<p class="text-neutral-600 text-base leading-relaxed">
          覆盖暹粒、金边及西哈努克的拼团游与私人包团游。
        </p>
<div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-2.5">
<div class="relative col-span-2 sm:col-span-1">
<svg aria-hidden="true" class="pointer-events-none absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
<input aria-label="搜索旅游行程" class="w-full h-10 sm:h-11 pl-9 sm:pl-10 pr-3 sm:pr-4 rounded-xl border border-neutral-200 bg-white text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-400 shadow-xs focus:outline-none focus:border-zap-red focus:ring-2 focus:ring-red-100 transition-all" id="tour-filter-search" placeholder="搜索旅游行程" type="search"/>
</div>
<div class="relative">
<select aria-label="按地区筛选" class="w-full h-10 sm:h-11 px-3 sm:px-4 pr-8 sm:pr-10 rounded-xl border border-neutral-200 bg-white text-xs sm:text-sm text-neutral-800 truncate appearance-none cursor-pointer focus:outline-none focus:border-zap-red focus:ring-2 focus:ring-red-100 transition-all" id="tour-filter-region">
<option value="all">全部地区</option>
<option value="siem-reap">暹粒</option>
<option value="phnom-penh">金边</option>
<option value="south-coast">西哈努克</option>
</select>
<svg aria-hidden="true" class="pointer-events-none absolute right-2.5 sm:right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
</div>
<div class="relative">
<select aria-label="按行程类型筛选" class="w-full h-10 sm:h-11 px-3 sm:px-4 pr-8 sm:pr-10 rounded-xl border border-neutral-200 bg-white text-xs sm:text-sm text-neutral-800 truncate appearance-none cursor-pointer focus:outline-none focus:border-zap-red focus:ring-2 focus:ring-red-100 transition-all" id="tour-filter-type">
<option value="all">全部类型</option>
<option value="shared">拼团游</option>
<option value="private">私人包团</option>
</select>
<svg aria-hidden="true" class="pointer-events-none absolute right-2.5 sm:right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
</div>
</div>
<div class="hidden mt-6 rounded-2xl border border-red-100 bg-zap-soft p-6 text-center space-y-3" id="tour-filter-empty">
<p class="text-sm text-neutral-700 font-medium">未找到符合条件的行程。</p>
<button class="px-5 py-2 rounded-full bg-zap-red hover:bg-zap-crimson text-white text-xs font-bold transition-colors" id="tour-filter-reset" type="button">重置筛选</button>
</div>
</div>

<!-- 2A. SIEM REAP SHARED TOURS -->
<div id="siem-reap-shared">
<div class="tour-subband-header">
<div class="space-y-1">
<span class="tour-subband-badge">拼团游 · 定时出发</span>
<h3 class="text-2xl font-bold font-serif-jp text-neutral-900">拼团经典行程 — 暹粒</h3>
<p class="text-sm text-neutral-600">与其他旅客同行，含空调拼团车辆与英语导游（具体以预订确认为准）。</p>
</div>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="黎明水面倒映下的柬埔寨暹粒吴哥窟" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Angkor_Sunrise/angkor.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>拼团游 · 全天</span></span>
<h3 class="zap-tour-card__title">吴哥窟日出探索之旅</h3>
<p class="zap-tour-card__desc">在宏伟的吴哥窟静候壮丽日出，深入探索柬埔寨最具代表性的世界历史地标。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>9H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>暹粒</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-angkor" href="/zh/tour-angkor"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="巴肯山古寺塔影下的金色日落" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Angkor_Sunset/phnom-bakheng-view.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>拼团游 · 午后</span></span>
<h3 class="zap-tour-card__title">巴肯山日落与吴哥午后拼团游</h3>
<p class="zap-tour-card__desc">午后游览吴哥通王城、巴戎寺与塔布茏寺，傍晚登临巴肯山俯瞰迷人吴哥晚霞。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>5H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>暹粒</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-phnom-bakheng-sunset" href="/zh/tour-phnom-bakheng-sunset"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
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
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>拼团游 · 全天</span></span>
<h3 class="zap-tour-card__title">吴哥大圈建筑深度游</h3>
<p class="zap-tour-card__desc">游览南门、巴戎寺、塔布茏寺、圣剑寺与龙蟠水池，最后前往巴肯山看日落（不含吴哥窟；日落时段入场名额有限）。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>10-11H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>暹粒</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-angkor-grand" href="/zh/tour-angkor-grand"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="洞里萨湖空邦鲁高脚屋水上村落" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Tonle_Sap_Lake_Tour/kampong-phluk-village.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M3 16.5c2 0 2.5-1 4.5-1s2.5 1 4.5 1 2.5-1 4.5-1 2.5 1 4.5 1v2c-2 0-2.5-1-4.5-1s-2.5 1-4.5 1-2.5-1-4.5-1-2.5 1-4.5 1v-2ZM5 14l-1-3h16l-1.5 3H5Zm4-4V6h6v4H9Z"/></svg><span>拼团游 · 半天</span></span>
<h3 class="zap-tour-card__title">洞里萨湖高脚屋浮村之旅（空邦鲁）</h3>
<p class="zap-tour-card__desc">近距离体验洞里萨湖畔传统高脚屋村落、水上泛舟与季节性淹水森林风光。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>4H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>暹粒</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-tonle-sap" href="/zh/tour-tonle-sap"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="粉红砂岩女王宫古寺" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Banteay_Srei_Countryside/banteay-srei-temple.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>拼团游 · 半天</span></span>
<h3 class="zap-tour-card__title">女王宫与柬埔寨田园风光之旅</h3>
<p class="zap-tour-card__desc">造访以精细粉红砂岩浮雕闻名的女王宫，并欣赏宁静秀美的柬埔寨乡间田园。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>4.5H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>暹粒</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-banteay-srei" href="/zh/tour-banteay-srei"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="柬埔寨荔枝山国家公园森林瀑布" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Phnom_Kulen_Waterfall/phnom-kulen-waterfall.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 4 17h16L12 3Zm0 4.2L16.3 15H7.7L12 7.2ZM3 19h18v2H3v-2Z"/></svg><span>拼团游 · 全天</span></span>
<h3 class="zap-tour-card__title">荔枝山自然与瀑布探索之旅</h3>
<p class="zap-tour-card__desc">探访千林伽河水下石雕、山顶波列昂通卧佛寺与清凉秀美的荔枝山瀑布。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>7.5H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>暹粒</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-phnom-kulen" href="/zh/tour-phnom-kulen"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="贡开七层砂岩金字塔普拉萨通" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Koh_Ker_Beng_Mealea/koh-ker-prasat-thom1.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>拼团游 · 全天</span></span>
<h3 class="zap-tour-card__title">贡开金字塔与崩密列古寺之旅</h3>
<p class="zap-tour-card__desc">走出吴哥核心区，探访贡开七层阶梯金字塔与丛林秘境古寺崩密列。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8.5H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>暹粒</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-koh-ker-beng-mealea" href="/zh/tour-koh-ker-beng-mealea"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="柬埔寨暹粒罗洛斯遗迹群日出照片" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Roluos_Group/roluos-group-temples.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>拼团游 · 半日游</span></span>
<h3 class="zap-tour-card__title">罗洛斯遗迹群半日探索之旅</h3>
<p class="zap-tour-card__desc">探索古老的罗洛斯遗迹群，包括Preah Ko、Bakong和Lolei三座寺庙。在主吴哥遗址群之外，探索三座历史悠久的寺庙，体验早期高棉建筑遗产。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>4H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>暹粒</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-roluos-group-half-day" href="/zh/tour-roluos-group-half-day"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="柬埔寨暹粒罗洛斯遗迹群与本米利亚丛林遗址照片" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Beng_Mealea/beng-mealea-ruins.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>拼团游 · 延长半日游</span></span>
<h3 class="zap-tour-card__title">罗洛斯遗迹群与本米利亚寺庙之旅</h3>
<p class="zap-tour-card__desc">探索历史悠久的罗洛斯群三座寺庙，然后前往迷人的丛林本米利亚寺庙遗址。探索古代砖砌寺庙、印象深刻的寺庙建筑和氛围浓厚的森林覆盖遗迹。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>6H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>暹粒</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-roluos-beng-mealea" href="/zh/tour-roluos-beng-mealea"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>

</div>
</div>

<!-- 2B. SIEM REAP PRIVATE TOURS -->
<div id="siem-reap-private">
<div class="tour-subband-header">
<div class="space-y-1">
<span class="tour-subband-badge">私人包团 · 灵活节奏</span>
<h3 class="text-2xl font-bold font-serif-jp text-neutral-900">私人包团行程 — 暹粒</h3>
<p class="text-sm text-neutral-600">按您团队节奏灵活安排，并在套餐确认范围内配备专属空调车辆与酒店接送。</p>
</div>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="金色晨光中的吴哥窟五座宝塔" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Angkor_Sunrise/angkor.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>私人包团 · 全天</span></span>
<h3 class="zap-tour-card__title">私人包团·吴哥窟日出尊享之旅</h3>
<p class="zap-tour-card__desc">以从容专属节奏迎接吴哥窟日出，深度探访吴哥通王城、巴戎寺与塔布茏寺。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>9H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>暹粒</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-private-angkor-sunrise" href="/zh/tour-private-angkor-sunrise"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="日落晚霞中的巴肯山山顶圣殿" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Angkor_Sunset/phnom-bakheng-temple.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>私人包团 · 午后</span></span>
<h3 class="zap-tour-card__title">私人包团·巴肯山日落与吴哥午后之旅</h3>
<p class="zap-tour-card__desc">在柔和午后光影中以私人节奏探访核心古寺，傍晚登上巴肯山静赏高棉晚霞。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>5H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>暹粒</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-private-angkor-sunset" href="/zh/tour-private-angkor-sunset"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="吴哥通王城巴戎寺微笑石像" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Angkor_Grand_Tour/bayon-temple.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>私人包团 · 全天</span></span>
<h3 class="zap-tour-card__title">私人包团·吴哥古迹经典探索之旅</h3>
<p class="zap-tour-card__desc">按您团队步调畅游吴哥通南门、巴戎寺、巴方寺、塔布茏寺与吴哥窟。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>7.5H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>暹粒</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-private-angkor-discovery" href="/zh/tour-private-angkor-discovery"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="女王宫精美粉红砂岩雕刻" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Banteay_Srei_Countryside/banteay-srei-sandstone.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 4 17h16L12 3Zm0 4.2L16.3 15H7.7L12 7.2ZM3 19h18v2H3v-2Z"/></svg><span>私人包团 · 全天</span></span>
<h3 class="zap-tour-card__title">私人包团·女王宫与荔枝山瀑布联游</h3>
<p class="zap-tour-card__desc">一日兼收女王宫高棉艺术瑰宝与荔枝山千林伽河、卧佛寺及山林瀑布。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8.5H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>暹粒</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-private-banteay-srei-kulen" href="/zh/tour-private-banteay-srei-kulen"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="柬埔寨荔枝山国家公园壮观瀑布" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Phnom_Kulen_Waterfall/kulen-waterfall-view.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 4 17h16L12 3Zm0 4.2L16.3 15H7.7L12 7.2ZM3 19h18v2H3v-2Z"/></svg><span>私人包团 · 全天</span></span>
<h3 class="zap-tour-card__title">私人包团·荔枝山自然与瀑布探索之旅</h3>
<p class="zap-tour-card__desc">按专属节奏深度游览荔枝山千林伽河、山顶卧佛寺与清凉双层瀑布。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>7.5H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>暹粒</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-private-phnom-kulen" href="/zh/tour-private-phnom-kulen"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="青苔巨树环绕的崩密列废墟遗址" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Koh_Ker_Beng_Mealea/beng-mealea-jungle-ruins.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>私人包团 · 全天</span></span>
<h3 class="zap-tour-card__title">私人包团·贡开与崩密列秘境之旅</h3>
<p class="zap-tour-card__desc">专车深入吴哥外围两大传奇古迹，细赏贡开金字塔与原始丛林崩密列。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8.5H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>暹粒</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-private-koh-ker-beng-mealea" href="/zh/tour-private-koh-ker-beng-mealea"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="洞里萨湖空邦鲁彩色高脚木屋" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Tonle_Sap_Lake_Tour/kampong-phluk-stilts.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M3 16.5c2 0 2.5-1 4.5-1s2.5 1 4.5 1 2.5-1 4.5-1 2.5 1 4.5 1v2c-2 0-2.5-1-4.5-1s-2.5 1-4.5 1-2.5-1-4.5-1-2.5 1-4.5 1v-2ZM5 14l-1-3h16l-1.5 3H5Zm4-4V6h6v4H9Z"/></svg><span>私人包团 · 半天</span></span>
<h3 class="zap-tour-card__title">私人包团·洞里萨湖浮村半日游</h3>
<p class="zap-tour-card__desc">以私密灵活节奏探访空邦鲁高脚屋社区、游船水道与洞里萨湖浩瀚风光。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>4H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>暹粒</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-private-tonle-sap" href="/zh/tour-private-tonle-sap"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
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
<span class="text-xs font-extrabold tracking-widest text-zap-red uppercase block">首都目的地</span>
<h2 class="text-2xl sm:text-3xl font-bold font-serif-jp text-neutral-900">
              金边旅游
            </h2>
<p class="text-neutral-600 text-sm sm:text-base leading-relaxed">
              漫步湄公河与洞里萨河交汇处的柬埔寨首都，领略王室建筑、高棉艺术珍藏与城市历史风貌。
            </p>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="金边皇宫银殿建筑群与金色高棉尖顶" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Phnom_Penh/Phnom_Penh_Half_Day/Royal-Palace.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>金边 · 半天</span></span>
<h3 class="zap-tour-card__title">金边半日城市精华游</h3>
<p class="zap-tour-card__desc">以紧凑路线游览皇宫周边、塔仔山、独立纪念碑与河畔；能否入内及停留顺序需另行确认。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>4H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>金边</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-phnom-penh-half-day" href="/zh/tour-phnom-penh-half-day"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="晴空下的柬埔寨金边皇宫加冕厅与花园" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Phnom_Penh/Phnom_Penh_City_Tour/main-tour.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>金边 · 全天</span></span>
<h3 class="zap-tour-card__title">金边全天城市探索之旅</h3>
<p class="zap-tour-card__desc">探索金边的王室遗产、高棉艺术、市集与河畔地标。吐斯廉将作为独立的纪念主题行程提供。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>金边</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-phnom-penh" href="/zh/tour-phnom-penh"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="金边夜市新鲜炭烤高棉串烧与地道街头美食" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Phnom_Penh/Phnom_Penh_Street_Food/street-food-skewers.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 4 17h16L12 3Zm0 4.2L16.3 15H7.7L12 7.2ZM3 19h18v2H3v-2Z"/></svg><span>金边 · 晚间</span></span>
<h3 class="zap-tour-card__title">金边夜市与地道街头美食之旅</h3>
<p class="zap-tour-card__desc">跟随本地向导品尝炭烤串烧、高棉小吃、椰壳冰淇淋，沉浸式感受金边夜市与河滨夜生活。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>4H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>金边</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-phnom-penh-street-food" href="/zh/tour-phnom-penh-street-food"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="柬埔寨棕榈林之上的乌栋山山顶皇家佛塔群" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Phnom_Penh/Phnom_Penh_Oudong/oudong-mountain-panoramic.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 4 17h16L12 3Zm0 4.2L16.3 15H7.7L12 7.2ZM3 19h18v2H3v-2Z"/></svg><span>金边 · 全天</span></span>
<h3 class="zap-tour-card__title">乌栋山古都遗址与金边城市全天游</h3>
<p class="zap-tour-card__desc">登临柬埔寨旧王都乌栋山欣赏壮丽山顶皇家佛塔与平原全景，午后联游金边市区经典地标。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>金边</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-phnom-penh-oudong" href="/zh/tour-phnom-penh-oudong"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>



</div>
</div>
</div>

<!-- 4. SECONDARY DESTINATION: KOH RONG -->
<div class="max-w-7xl mx-auto py-14 sm:py-16 px-4 sm:px-6 lg:px-8 space-y-8" id="koh-rong-tours">
<div class="max-w-3xl space-y-2">
<span class="text-xs font-extrabold tracking-widest text-zap-red uppercase block">海岛与南岸目的地</span>
<h2 class="text-2xl sm:text-3xl font-bold font-serif-jp text-neutral-900">
            西哈努克与柬埔寨南岸精选旅游
          </h2>
<p class="text-neutral-600 text-sm sm:text-base leading-relaxed">
            畅游柬埔寨南部海岛与滨海风光——涵盖高龙群岛与塔斯岛浮潜跳岛、西哈努克城市与高棉烹饪课以及红树林自然探秘。
          </p>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="柬埔寨西哈努克 Tumnuk Rolok 传统海滨渔村与木船" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Sihanoukville_Koh_Rong/Sihanoukville_Half_Day/tumnuk-rolok-fishing-village.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>西哈努克 · 5 小时</span></span>
<h3 class="zap-tour-card__title">西哈努克港岸上观光：5小时城市半日游</h3>
<p class="zap-tour-card__desc">西哈努克港1号门或酒店接送——参访上寺（Wat Leu）、Phsar Leu 中央市场、Tumnuk Rolok 渔港及奥特斯海滩。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>5H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>西哈努克港</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-sihanoukville-half-day" href="/zh/tour-sihanoukville-half-day"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="西哈努克下寺佛殿与邮轮岸上观光" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Sihanoukville_Koh_Rong/Sihanoukville_Shore_Excursion/wat-krom-sanctuary.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>邮轮岸上游 · 6 小时</span></span>
<h3 class="zap-tour-card__title">西哈努克港邮轮岸上精选私人游</h3>
<p class="zap-tour-card__desc">串联渔港、当地市场、下寺、高柴瀑布（旱季改为王子岛）、海滨雕像及奥特斯与索卡海滩。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>6H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>西哈努克港</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-sihanoukville-shore-excursion" href="/zh/tour-sihanoukville-shore-excursion"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="香蕉叶蒸制的高棉传统名菜阿莫克鱼" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Sihanoukville_Koh_Rong/Sihanoukville_Cooking_Class/khmer-fish-amok.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 4 17h16L12 3Zm0 4.2L16.3 15H7.7L12 7.2ZM3 19h18v2H3v-2Z"/></svg><span>美食烹饪 · 6 小时</span></span>
<h3 class="zap-tour-card__title">西哈努克私人高棉烹饪课堂与城市游</h3>
<p class="zap-tour-card__desc">逛览本地市场、跟随大厨亲手烹制地道高棉美食，并顺游上寺、渔村与海滨沙滩。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>6H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>西哈努克港</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-sihanoukville-cooking-class" href="/zh/tour-sihanoukville-cooking-class"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="西哈努克秀美海滩与自然生态全景" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Sihanoukville_Koh_Rong/Sihanoukville_Full_Day/sihanoukville-beach-panorama.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="9" r="3.5"/><path d="M3 16c2 0 3-1 5-1s3 1 5 1 3-1 5-1 2 .5 3 .8v2c-1-.3-2-.8-3-.8-2 0-3 1-5 1s-3-1-5-1-3 1-5 1v-2Z"/></svg><span>西哈努克 · 8 小时</span></span>
<h3 class="zap-tour-card__title">西哈努克自然与海滨全天私人游</h3>
<p class="zap-tour-card__desc">畅享高柴瀑布、云壤红树林生态游船、王子岛海滨漫步以及本地佛寺与白沙滩。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>西哈努克港</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-sihanoukville-full-day" href="/zh/tour-sihanoukville-full-day"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="驶往塔斯岛与高龙撒冷岛的传统木质浮潜船" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Sihanoukville_Koh_Rong/Koh_Rong_Island_Tour/Sihanoukville_pier.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M3 16.5c2 0 2.5-1 4.5-1s2.5 1 4.5 1 2.5-1 4.5-1 2.5 1 4.5 1v2c-2 0-2.5-1-4.5-1s-2.5 1-4.5 1-2.5-1-4.5-1-2.5 1-4.5 1v-2ZM5 14l-1-3h16l-1.5 3H5Zm4-4V6h6v4H9Z"/></svg><span>高龙群岛 · 8 小时</span></span>
<h3 class="zap-tour-card__title">塔斯岛与高龙撒冷岛私人全天浮潜出海游</h3>
<p class="zap-tour-card__desc">搭乘传统木船前往无人岛塔斯岛珊瑚礁浮潜，随后登临高龙撒冷岛白沙滩惬意戏水。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>高龙岛</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-koh-rong-snorkeling" href="/zh/tour-koh-rong-snorkeling"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="高龙岛、高龙撒冷岛与高昆岛碧海白沙" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Sihanoukville_Koh_Rong/Koh_Rong_Sunset_Tour/saracen-bay-across.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="9" r="3.5"/><path d="M3 16c2 0 3-1 5-1s3 1 5 1 3-1 5-1 2 .5 3 .8v2c-1-.3-2-.8-3-.8-2 0-3 1-5 1s-3-1-5-1-3 1-5 1v-2Z"/></svg><span>三岛跳岛 · 8 小时</span></span>
<h3 class="zap-tour-card__title">西哈努克三座绝美海岛私人跳岛游</h3>
<p class="zap-tour-card__desc">乘私人包船一日畅游高龙岛、高龙撒冷岛与高昆岛，尽享绝美白沙与珊瑚碧海。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8H</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>高龙岛</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>免费取消</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-koh-rong-three-islands-sunset" href="/zh/tour-koh-rong-three-islands-sunset"><span>查看详情</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/zh/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>联系我们</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
</div>
</div>
</section>`;
