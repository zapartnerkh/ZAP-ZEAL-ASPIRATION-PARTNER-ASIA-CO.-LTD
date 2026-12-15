
export default `<section class="page-view bg-white" id="view-service-tours">
<!-- 1. HERO SECTION -->
<div class="bg-zap-soft border-b border-red-100 py-7 sm:py-12 lg:py-20 px-4 sm:px-6 lg:px-8">
<div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
<div class="lg:col-span-6 space-y-3.5 sm:space-y-5">
<span class="inline-block px-3 sm:px-4 py-1 rounded-full bg-white text-zap-red font-bold text-[11px] sm:text-xs tracking-widest uppercase border border-red-100">
            カンボジア拠点の観光サービス · ZAPツアーズ
          </span>
<h1 class="text-2xl sm:text-4xl lg:text-5xl font-bold font-serif-jp text-neutral-900 leading-tight">
            ZAPツアーズと巡るカンボジアの旅
          </h1>
<p class="text-neutral-600 text-sm sm:text-base lg:text-lg leading-relaxed">
            カンボジアの古代遺跡、活気ある都市、美しい自然風景、そして南国の島々へ。ZAPツアーズとともに忘れられない現地体験をお楽しみください。
          </p>
<div class="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 pt-1">
<a class="inline-flex items-center justify-center px-4 py-2.5 sm:px-7 sm:py-3.5 rounded-full font-bold text-xs sm:text-sm bg-zap-red hover:bg-zap-crimson text-white shadow-sm transition-colors text-center" href="#siem-reap-tours">
              カンボジアツアーを見る
            </a>
<a class="nav-trigger inline-flex items-center justify-center px-4 py-2.5 sm:px-7 sm:py-3.5 rounded-full font-bold text-xs sm:text-sm bg-white hover:bg-zap-soft text-zap-red border-2 border-zap-red shadow-sm transition-colors text-center" data-nav="contact" href="/ja/contact">
              お問い合わせ
            </a>
</div>
<div class="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 pt-1">
<a class="px-3 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold bg-white text-zap-red border border-red-200 hover:bg-zap-red hover:text-white transition-colors text-center" href="#siem-reap-shared">シェムリアップ混載ツアー</a>
<a class="px-3 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold bg-white text-zap-red border border-red-200 hover:bg-zap-red hover:text-white transition-colors text-center" href="#siem-reap-private">シェムリアップ・プライベート</a>
<a class="px-3 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold bg-white text-neutral-700 border border-red-100 hover:border-zap-red hover:text-zap-red transition-colors text-center" href="#phnom-penh-tours">プノンペン</a>
<a class="px-3 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold bg-white text-neutral-700 border border-red-100 hover:border-zap-red hover:text-zap-red transition-colors text-center" href="#koh-rong-tours">シアヌークビル</a>
</div>
</div>
<div class="lg:col-span-6 order-first lg:order-last">
<div class="rounded-2xl overflow-hidden shadow-md sm:shadow-lg border-2 sm:border-4 border-white">
<img alt="カンボジア・シェムリアップの蓮池に映るアンコール・ワット" class="w-full h-auto block max-w-full" src="/img/Cambodia_Tour/Siem_Reap/siem-reap-hero-banner.jpg"/>
</div>
</div>
</div>
</div>

<!-- 2. PRIMARY FEATURED DESTINATION: SIEM REAP (SHARED + PRIVATE) -->
<div class="max-w-7xl mx-auto py-16 sm:py-20 px-4 sm:px-6 lg:px-8" id="siem-reap-tours">
<div class="space-y-3" id="tours-experiences-bar">
<h2 class="text-3xl sm:text-4xl font-bold font-serif-jp text-neutral-900">
          ツアー＆体験
        </h2>
<p class="text-neutral-600 text-base leading-relaxed">
          シェムリアップ、プノンペン、シアヌークビルの混載・プライベートツアー。
        </p>
<div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-2.5">
<div class="relative col-span-2 sm:col-span-1">
<svg aria-hidden="true" class="pointer-events-none absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
<input aria-label="ツアーを検索" class="w-full h-10 sm:h-11 pl-9 sm:pl-10 pr-3 sm:pr-4 rounded-xl border border-neutral-200 bg-white text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-400 shadow-xs focus:outline-none focus:border-zap-red focus:ring-2 focus:ring-red-100 transition-all" id="tour-filter-search" placeholder="ツアーを検索" type="search"/>
</div>
<div class="relative">
<select aria-label="地域で絞り込む" class="w-full h-10 sm:h-11 px-3 sm:px-4 pr-8 sm:pr-10 rounded-xl border border-neutral-200 bg-white text-xs sm:text-sm text-neutral-800 truncate appearance-none cursor-pointer focus:outline-none focus:border-zap-red focus:ring-2 focus:ring-red-100 transition-all" id="tour-filter-region">
<option value="all">すべての地域</option>
<option value="siem-reap">シェムリアップ</option>
<option value="phnom-penh">プノンペン</option>
<option value="south-coast">シアヌークビル</option>
</select>
<svg aria-hidden="true" class="pointer-events-none absolute right-2.5 sm:right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
</div>
<div class="relative">
<select aria-label="タイプで絞り込む" class="w-full h-10 sm:h-11 px-3 sm:px-4 pr-8 sm:pr-10 rounded-xl border border-neutral-200 bg-white text-xs sm:text-sm text-neutral-800 truncate appearance-none cursor-pointer focus:outline-none focus:border-zap-red focus:ring-2 focus:ring-red-100 transition-all" id="tour-filter-type">
<option value="all">すべてのタイプ</option>
<option value="shared">混載ツアー</option>
<option value="private">プライベートツアー</option>
</select>
<svg aria-hidden="true" class="pointer-events-none absolute right-2.5 sm:right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
</div>
</div>
<div class="hidden mt-6 rounded-2xl border border-red-100 bg-zap-soft p-6 text-center space-y-3" id="tour-filter-empty">
<p class="text-sm text-neutral-700 font-medium">条件に一致するツアーが見つかりませんでした。</p>
<button class="px-5 py-2 rounded-full bg-zap-red hover:bg-zap-crimson text-white text-xs font-bold transition-colors" id="tour-filter-reset" type="button">条件をリセット</button>
</div>
</div>

<!-- 2A. SIEM REAP SHARED TOURS -->
<div id="siem-reap-shared">
<div class="tour-subband-header">
<div class="space-y-1">
<span class="tour-subband-badge">混載ツアー · 定時出発</span>
<h3 class="text-2xl font-bold font-serif-jp text-neutral-900">混載・定番ツアー（シェムリアップ）</h3>
<p class="text-sm text-neutral-600">他の旅行者様とご一緒に巡る混載車両・英語ガイド付きプラン（内容はご予約時に確定）。</p>
</div>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="夜明けのカンボジア・アンコール・ワット" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Angkor_Sunrise/angkor.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>混載ツアー · 終日</span></span>
<h3 class="zap-tour-card__title">アンコールワット朝日鑑賞ツアー</h3>
<p class="zap-tour-card__desc">壮麗なアンコールワットの朝日を鑑賞し、カンボジアを代表する歴史遺産をじっくり巡ります。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>9時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>シェムリアップ</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-angkor" href="/ja/tour-angkor"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="プノン・バケン寺院の尖塔に沈む夕日" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Angkor_Sunset/phnom-bakheng-view.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>混載ツアー · 午後</span></span>
<h3 class="zap-tour-card__title">プノン・バケン夕日鑑賞ツアー</h3>
<p class="zap-tour-card__desc">午後のアンコールトム・バイヨン・タ・プローム観光とプノン・バケンからの夕日鑑賞を楽しみます。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>5時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>シェムリアップ</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-phnom-bakheng-sunset" href="/ja/tour-phnom-bakheng-sunset"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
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
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>混載ツアー · 終日</span></span>
<h3 class="zap-tour-card__title">アンコール大回り（グランド）ツアー</h3>
<p class="zap-tour-card__desc">南大門、バイヨン、タ・プローム、プリヤ・カーン、ニャック・ポアンを巡り、プノン・バケンで夕日を鑑賞します（アンコール・ワットは含まれず、夕方の入場は人数制限があります）。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>10-11時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>シェムリアップ</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-angkor-grand" href="/ja/tour-angkor-grand"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="トンレサップ湖コンポン・プルックの高床式住居" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Tonle_Sap_Lake_Tour/kampong-phluk-village.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M3 16.5c2 0 2.5-1 4.5-1s2.5 1 4.5 1 2.5-1 4.5-1 2.5 1 4.5 1v2c-2 0-2.5-1-4.5-1s-2.5 1-4.5 1-2.5-1-4.5-1-2.5 1-4.5 1v-2ZM5 14l-1-3h16l-1.5 3H5Zm4-4V6h6v4H9Z"/></svg><span>混載ツアー · 半日</span></span>
<h3 class="zap-tour-card__title">トンレサップ湖水上村ツアー（コンポン・プルック）</h3>
<p class="zap-tour-card__desc">伝統的な高床式水上集落やボート遊覧、季節の浸水林の風景を体験します。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>4時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>シェムリアップ</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-tonle-sap" href="/ja/tour-tonle-sap"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="ピンク砂岩のバンテアイ・スレイ寺院" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Banteay_Srei_Countryside/banteay-srei-temple.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>混載ツアー · 半日</span></span>
<h3 class="zap-tour-card__title">バンテアイ・スレイ＆田園風景ツアー</h3>
<p class="zap-tour-card__desc">繊細なピンク砂岩の彫刻で知られるバンテアイ・スレイ寺院と穏やかな田園地帯を訪ねます。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>4.5時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>シェムリアップ</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-banteay-srei" href="/ja/tour-banteay-srei"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="プノン・クーレン国立公園の滝" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Phnom_Kulen_Waterfall/phnom-kulen-waterfall.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 4 17h16L12 3Zm0 4.2L16.3 15H7.7L12 7.2ZM3 19h18v2H3v-2Z"/></svg><span>混載ツアー · 終日</span></span>
<h3 class="zap-tour-card__title">プノン・クーレン自然＆滝ツアー</h3>
<p class="zap-tour-card__desc">千本リンガの川、プリア・アン・トムの涅槃仏、涼やかなプノン・クーレンの滝を満喫します。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>7.5時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>シェムリアップ</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-phnom-kulen" href="/ja/tour-phnom-kulen"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="コー・ケー遺跡群の7層ピラミッド寺院プラサット・トム" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Koh_Ker_Beng_Mealea/koh-ker-prasat-thom1.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>混載ツアー · 終日</span></span>
<h3 class="zap-tour-card__title">コー・ケー＆ベンメリア遺跡ツアー</h3>
<p class="zap-tour-card__desc">森に佇む古代ピラミッド寺院コー・ケーと密林のベンメリア遺跡を訪ねる秘境ツアー。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8.5時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>シェムリアップ</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-koh-ker-beng-mealea" href="/ja/tour-koh-ker-beng-mealea"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="ロルオス群遺跡の夜明け、カンボジア・シェムリアップ" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Roluos_Group/roluos-group-temples.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>混載ツアー · 半日</span></span>
<h3 class="zap-tour-card__title">ロルオス群遺跡半日探訪ツアー</h3>
<p class="zap-tour-card__desc">古代ロルオス群遺跡、プレア・コー寺院、バクン寺院、ロレイ寺院を訪れます。初期クメール建築遺産を、メインアンコール複合体外で探索します。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>4時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>シェムリアップ</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-roluos-group-half-day" href="/ja/tour-roluos-group-half-day"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="ロルオス群遺跡とベンメレアジャングル遺跡、カンボジア・シェムリアップ" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Beng_Mealea/beng-mealea-ruins.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>混載ツアー · 延長半日</span></span>
<h3 class="zap-tour-card__title">ロルオス群遺跡＆ベンメレア寺院ツアー</h3>
<p class="zap-tour-card__desc">歴史的なロルオス群の3つの寺院を訪れた後、魅力的なジャングルのベンメレア遺跡へ続きます。古代レンガの寺院、印象的な寺院建築、そして森に覆われた雰囲気のある遺跡。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>6時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>シェムリアップ</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-roluos-beng-mealea" href="/ja/tour-roluos-beng-mealea"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>

</div>
</div>

<!-- 2B. SIEM REAP PRIVATE TOURS -->
<div id="siem-reap-private">
<div class="tour-subband-header">
<div class="space-y-1">
<span class="tour-subband-badge">プライベート · 柔軟なペース</span>
<h3 class="text-2xl font-bold font-serif-jp text-neutral-900">プライベートツアー（シェムリアップ）</h3>
<p class="text-sm text-neutral-600">専用エアコン車両（確定プラン適用時）と柔軟なペース配分で巡るプライベート手配。</p>
</div>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="アンコールワットの黄金の朝日" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Angkor_Sunrise/angkor.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>プライベート · 終日</span></span>
<h3 class="zap-tour-card__title">プライベート・アンコールワット朝日鑑賞ツアー</h3>
<p class="zap-tour-card__desc">アンコールワットの朝日とアンコールトム・バイヨン・タ・プロームをお客様のペースで巡ります。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>9時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>シェムリアップ</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-private-angkor-sunrise" href="/ja/tour-private-angkor-sunrise"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="夕暮れのプノン・バケン山頂寺院" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Angkor_Sunset/phnom-bakheng-temple.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>プライベート · 午後</span></span>
<h3 class="zap-tour-card__title">プライベート・プノン・バケン夕日鑑賞ツアー</h3>
<p class="zap-tour-card__desc">午後の遺跡散策とプノン・バケンでの夕日鑑賞を楽しむ半日プライベートプラン。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>5時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>シェムリアップ</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-private-angkor-sunset" href="/ja/tour-private-angkor-sunset"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="バイヨン寺院の微笑みの石像" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Angkor_Grand_Tour/bayon-temple.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>プライベート · 終日</span></span>
<h3 class="zap-tour-card__title">プライベート・アンコール遺跡ディスカバリーツアー</h3>
<p class="zap-tour-card__desc">南大門、バイヨン、バプーオン、タ・プローム、アンコールワットをゆったり巡る専用プラン。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>7.5時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>シェムリアップ</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-private-angkor-discovery" href="/ja/tour-private-angkor-discovery"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="バンテアイ・スレイの砂岩彫刻" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Banteay_Srei_Countryside/banteay-srei-sandstone.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 4 17h16L12 3Zm0 4.2L16.3 15H7.7L12 7.2ZM3 19h18v2H3v-2Z"/></svg><span>プライベート · 終日</span></span>
<h3 class="zap-tour-card__title">プライベート・バンテアイ・スレイ＆プノン・クーレンツアー</h3>
<p class="zap-tour-card__desc">バンテアイ・スレイの建築美とプノン・クーレンの聖なる川・滝を1日で満喫します。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8.5時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>シェムリアップ</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-private-banteay-srei-kulen" href="/ja/tour-private-banteay-srei-kulen"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="プノン・クーレン国立公園の壮大な滝" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Phnom_Kulen_Waterfall/kulen-waterfall-view.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 4 17h16L12 3Zm0 4.2L16.3 15H7.7L12 7.2ZM3 19h18v2H3v-2Z"/></svg><span>プライベート · 終日</span></span>
<h3 class="zap-tour-card__title">プライベート・プノン・クーレン自然＆滝ツアー</h3>
<p class="zap-tour-card__desc">千本リンガの川、涅槃仏、涼やかなプノン・クーレンの滝を専用ペースで満喫します。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>7.5時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>シェムリアップ</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-private-phnom-kulen" href="/ja/tour-private-phnom-kulen"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="密林と苔に覆われたベンメリア遺跡" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Koh_Ker_Beng_Mealea/beng-mealea-jungle-ruins.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>プライベート · 終日</span></span>
<h3 class="zap-tour-card__title">プライベート・コー・ケー＆ベンメリアツアー</h3>
<p class="zap-tour-card__desc">郊外の二大遺跡コー・ケーとベンメリアを専用ペースで巡るプライベート終日ツアー。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8.5時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>シェムリアップ</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-private-koh-ker-beng-mealea" href="/ja/tour-private-koh-ker-beng-mealea"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="コンポン・プルックの水上家屋" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Siem_Reap/Tonle_Sap_Lake_Tour/kampong-phluk-stilts.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M3 16.5c2 0 2.5-1 4.5-1s2.5 1 4.5 1 2.5-1 4.5-1 2.5 1 4.5 1v2c-2 0-2.5-1-4.5-1s-2.5 1-4.5 1-2.5-1-4.5-1-2.5 1-4.5 1v-2ZM5 14l-1-3h16l-1.5 3H5Zm4-4V6h6v4H9Z"/></svg><span>プライベート · 半日</span></span>
<h3 class="zap-tour-card__title">プライベート・トンレサップ湖水上村ツアー</h3>
<p class="zap-tour-card__desc">コンポン・プルック水上村とトンレサップ湖をマイペースに巡るプライベート半日体験。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>4時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>シェムリアップ</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-private-tonle-sap" href="/ja/tour-private-tonle-sap"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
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
<span class="text-xs font-extrabold tracking-widest text-zap-red uppercase block">首都エリア</span>
<h2 class="text-2xl sm:text-3xl font-bold font-serif-jp text-neutral-900">
              プノンペンのツアー
            </h2>
<p class="text-neutral-600 text-sm sm:text-base leading-relaxed">
              メコン川とトンレサップ川が交わる首都プノンペンで、王宮建築やクメール芸術、歴史ある名所を巡ります。
            </p>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="青空に映えるプノンペンのシルバーパゴダ" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Phnom_Penh/Phnom_Penh_Half_Day/Royal-Palace.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>プノンペン · 半日</span></span>
<h3 class="zap-tour-card__title">プノンペン半日市内ハイライトツアー</h3>
<p class="zap-tour-card__desc">王宮周辺、ワット・プノン、独立記念塔、リバーサイドを巡る短時間の行程案です。入場可否や順序は要確認です。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>4時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>プノンペン</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-phnom-penh-half-day" href="/ja/tour-phnom-penh-half-day"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="プノンペン王宮の即位殿と庭園" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Phnom_Penh/Phnom_Penh_City_Tour/main-tour.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>プノンペン · 終日</span></span>
<h3 class="zap-tour-card__title">プノンペン終日市内ディスカバリーツアー</h3>
<p class="zap-tour-card__desc">王室の遺産、クメール芸術、市場、川沿いの名所を巡る行程案です。トゥール・スレンは追悼ツアーとして別途ご案内します。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>プノンペン</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-phnom-penh" href="/ja/tour-phnom-penh"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="プノンペン・ナイトマーケットのクメール屋台グルメ" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Phnom_Penh/Phnom_Penh_Street_Food/street-food-skewers.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 4 17h16L12 3Zm0 4.2L16.3 15H7.7L12 7.2ZM3 19h18v2H3v-2Z"/></svg><span>プノンペン · 夜</span></span>
<h3 class="zap-tour-card__title">プノンペン・ナイトライフ＆ストリートフードツアー</h3>
<p class="zap-tour-card__desc">炭火串焼きやローカルスイーツ、活気あふれるナイトマーケットを地元ガイドと味わう夜グルメ体験。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>4時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>プノンペン</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-phnom-penh-street-food" href="/ja/tour-phnom-penh-street-food"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="ヤシの木と丘の上に建つウドン山の王室仏塔群" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Phnom_Penh/Phnom_Penh_Oudong/oudong-mountain-panoramic.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 4 17h16L12 3Zm0 4.2L16.3 15H7.7L12 7.2ZM3 19h18v2H3v-2Z"/></svg><span>プノンペン · 終日</span></span>
<h3 class="zap-tour-card__title">ウドン山（旧王都）＆プノンペン市内終日ツアー</h3>
<p class="zap-tour-card__desc">旧王都ウドン山の王室仏塔群と広大な田園パノラマ、プノンペン市内の見どころを1日で巡ります。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>プノンペン</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-phnom-penh-oudong" href="/ja/tour-phnom-penh-oudong"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>



</div>
</div>
</div>

<!-- 4. SECONDARY DESTINATION: KOH RONG -->
<div class="max-w-7xl mx-auto py-14 sm:py-16 px-4 sm:px-6 lg:px-8 space-y-8" id="koh-rong-tours">
<div class="max-w-3xl space-y-2">
<span class="text-xs font-extrabold tracking-widest text-zap-red uppercase block">アイランド＆南部沿岸エリア</span>
<h2 class="text-2xl sm:text-3xl font-bold font-serif-jp text-neutral-900">
            シアヌークビル＆南部沿岸ツアー
          </h2>
<p class="text-neutral-600 text-sm sm:text-base leading-relaxed">
            コー・ロン島・サレム島・コー・タス島でのシュノーケリングや3島巡りから、シアヌークビル市内観光・料理教室・マングローブ散策まで幅広くご案内します。
          </p>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="シアヌークビルのトゥムヌック・ロロック漁村と木造漁船" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Sihanoukville_Koh_Rong/Sihanoukville_Half_Day/tumnuk-rolok-fishing-village.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>シアヌークビル · 5時間</span></span>
<h3 class="zap-tour-card__title">シアヌークビル寄港地観光・5時間半日市内ツアー</h3>
<p class="zap-tour-card__desc">ゲート01クルーズ港／ホテル送迎付き。ワット・ルー寺院、プサー・ルー市場、トゥムヌック・ロロック漁港、オトレスビーチを巡ります。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>5時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>シアヌークビル</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-sihanoukville-half-day" href="/ja/tour-sihanoukville-half-day"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="シアヌークビルの丘の上のワット・クロム寺院" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Sihanoukville_Koh_Rong/Sihanoukville_Shore_Excursion/wat-krom-sanctuary.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2Zm2-3h16v2H4v-2Zm2-2h12v1H6v-1Zm1-1h2.5l-.5-4.5-1-2-1 2L7 14Zm3.8 0h2.4l-.4-6.5L12 4l-.8 3.5-.4 6.5Zm3.7 0H17l-.5-4.5-1-2-1 2-.5 4.5Z"/></svg><span>寄港観光 · 6時間</span></span>
<h3 class="zap-tour-card__title">クルーズ寄港観光：シアヌークビル・プライベートツアー</h3>
<p class="zap-tour-card__desc">漁港、プサー・ルー市場、ワット・クロム、クバール・チャイの滝（乾季はプリンス島）、オトレス＆ソカビーチを満喫。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>6時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>シアヌークビル</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-sihanoukville-shore-excursion" href="/ja/tour-sihanoukville-shore-excursion"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="バナナの葉で蒸したカンボジア伝統料理フィッシュアモック" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Sihanoukville_Koh_Rong/Sihanoukville_Cooking_Class/khmer-fish-amok.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 4 17h16L12 3Zm0 4.2L16.3 15H7.7L12 7.2ZM3 19h18v2H3v-2Z"/></svg><span>料理体験 · 6時間</span></span>
<h3 class="zap-tour-card__title">プライベート・クメール料理教室＆市内ツアー</h3>
<p class="zap-tour-card__desc">市場での食材見学と本格クメール料理実習・ランチに、ワット・ルー寺院や漁村・ビーチ散策を組み合わせた体験。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>6時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>シアヌークビル</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-sihanoukville-cooking-class" href="/ja/tour-sihanoukville-cooking-class"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="シアヌークビルの美しいビーチと沿岸風景" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Sihanoukville_Koh_Rong/Sihanoukville_Full_Day/sihanoukville-beach-panorama.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="9" r="3.5"/><path d="M3 16c2 0 3-1 5-1s3 1 5 1 3-1 5-1 2 .5 3 .8v2c-1-.3-2-.8-3-.8-2 0-3 1-5 1s-3-1-5-1-3 1-5 1v-2Z"/></svg><span>シアヌークビル · 8時間</span></span>
<h3 class="zap-tour-card__title">シアヌークビル終日プライベートツアー</h3>
<p class="zap-tour-card__desc">クバール・チャイの滝、マングローブ林ボート遊覧、プリンス島散策、ローカル寺院とビーチを丸1日楽しめます。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>シアヌークビル</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-sihanoukville-full-day" href="/ja/tour-sihanoukville-full-day"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="コー・タス島とコー・ロン・サレム島へ向かう伝統木造ボート" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Sihanoukville_Koh_Rong/Koh_Rong_Island_Tour/Sihanoukville_pier.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M3 16.5c2 0 2.5-1 4.5-1s2.5 1 4.5 1 2.5-1 4.5-1 2.5 1 4.5 1v2c-2 0-2.5-1-4.5-1s-2.5 1-4.5 1-2.5-1-4.5-1-2.5 1-4.5 1v-2ZM5 14l-1-3h16l-1.5 3H5Zm4-4V6h6v4H9Z"/></svg><span>コー・ロン · 8時間</span></span>
<h3 class="zap-tour-card__title">コー・タス島＆コー・ロン・サレム島終日シュノーケリング</h3>
<p class="zap-tour-card__desc">伝統木造ボートで無人島コー・タス島のサンゴ礁シュノーケリングと白砂のコー・ロン・サレム島を満喫。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>コー・ロン島</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-koh-rong-snorkeling" href="/ja/tour-koh-rong-snorkeling"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
<article class="zap-tour-card">
<div>
<div class="zap-tour-card__media">
<img alt="エメラルドグリーンの海と白砂が広がるコー・ロン諸島" class="zap-tour-card__img" loading="lazy" src="/img/Cambodia_Tour/Sihanoukville_Koh_Rong/Koh_Rong_Sunset_Tour/saracen-bay-across.jpg"/>
<svg aria-hidden="true" class="zap-tour-card__wave" preserveAspectRatio="none" viewBox="0 0 400 72"><path d="M0,26 C85,-6 185,48 290,54 C345,57 380,46 400,38 L400,72 L0,72 Z" fill="#ebd4ae"/><path d="M0,31 C85,0 185,54 290,59 C345,62 380,51 400,44 L400,72 L0,72 Z" fill="#ffffff"/></svg>
<svg aria-hidden="true" class="zap-tour-card__temple-mark" viewBox="0 0 120 44" fill="#e5cfa8"><path d="M6 42h108v-3H6v3Zm8-5h92v-5H14v5Zm8-7h76v-4H22v4Zm8-6h10l-2-9-3-6-3 6-2 9Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h12l-2-15-4-11-4 11-2 15Zm16 0h10l-2-12-3-8-3 8-2 12Zm14 0h10l-2-9-3-6-3 6-2 9Z"/></svg>
</div>
<div class="zap-tour-card__body">
<span class="zap-tour-card__tag"><svg aria-hidden="true" class="zap-tour-card__tag-icon" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="9" r="3.5"/><path d="M3 16c2 0 3-1 5-1s3 1 5 1 3-1 5-1 2 .5 3 .8v2c-1-.3-2-.8-3-.8-2 0-3 1-5 1s-3-1-5-1-3 1-5 1v-2Z"/></svg><span>3島巡り · 8時間</span></span>
<h3 class="zap-tour-card__title">シアヌークビル美しい3島プライベートツアー</h3>
<p class="zap-tour-card__desc">コー・ロン島・コー・ロン・サレム島・コー・クーン島の3つの名島を巡るプライベートアイランドホッピング。</p>
<ul class="zap-tour-card__meta"><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg><span>8時間</span></li><li><svg aria-hidden="true" class="zap-tour-card__meta-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.2a1 1 0 0 0-1.05-.14l-17 7.5a1 1 0 0 0 .08 1.86l6.75 2.25 2.25 6.75a1 1 0 0 0 .93.68h.03a1 1 0 0 0 .92-.61l7.5-17a1 1 0 0 0-.41-1.29Z"/></svg><span>コー・ロン島</span></li><li class="zap-tour-card__meta-free"><svg aria-hidden="true" class="zap-tour-card__meta-check" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.3-5.2 5.2a1 1 0 0 1-1.4 0l-2.4-2.4a1 1 0 1 1 1.4-1.4l1.7 1.7 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/></svg><span>無料キャンセル可</span></li></ul>
</div>
</div>
<div class="zap-tour-card__footer">
<a class="nav-trigger zap-tour-card__btn-primary" data-nav="tour-koh-rong-three-islands-sunset" href="/ja/tour-koh-rong-three-islands-sunset"><span>詳細を見る</span><span aria-hidden="true">→</span></a>
<a class="nav-trigger zap-tour-card__btn-outline" data-nav="contact" href="/ja/contact"><svg aria-hidden="true" class="zap-tour-card__btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none"/><path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg><span>お問い合わせ</span></a>
</div>
<svg aria-hidden="true" class="zap-tour-card__bottom-glow" preserveAspectRatio="none" viewBox="0 0 400 44"><path d="M0,18 C70,38 150,42 260,44 L0,44 Z" fill="#f7ebd6" opacity="0.72"/><path d="M0,28 C60,40 120,43 195,44 L0,44 Z" fill="#ebd2a6" opacity="0.55"/></svg>
</article>
</div>
</div>
</section>`;
