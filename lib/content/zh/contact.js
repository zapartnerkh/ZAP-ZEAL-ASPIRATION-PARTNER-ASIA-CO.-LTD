export default `<section class="contact-page" id="view-contact"><div id="contact-modal">
<div class="bg-white rounded-2xl max-w-lg w-full p-8 shadow-2xl border-2 border-zap-red/20 relative max-h-[90vh] overflow-y-auto">
<div class="mb-6">
<span class="text-xs font-bold text-zap-red uppercase tracking-widest">ZAP PARTNER ASIA</span>
<h1 class="text-2xl font-bold text-neutral-900 mt-1">联系我们</h1>
<p class="text-sm text-neutral-600 mt-1">欢迎咨询日本及全球民宿托管、柬埔寨房产顾问或当地旅游服务。我们的 7 语种团队将在 24 小时内回复您。</p>
<div class="contact-methods">
<a href="tel:+815017214419"><span class="contact-method__label">日本电话</span><strong>+81 50-1721-4419</strong></a>
<a href="tel:+855762719508"><span class="contact-method__label">柬埔寨电话 / WhatsApp</span><strong>+855 76 271 9508</strong></a>
<a href="mailto:info@zapartner-kh.com"><span class="contact-method__label">电子邮箱</span><strong>info@zapartner-kh.com</strong></a>
</div>
</div>
<form action="/api/contact" class="space-y-4" id="contact-form" method="POST">
<div>
<label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-category">咨询主题</label>
<select class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base text-neutral-900 focus:outline-none focus:border-zap-red" id="contact-category" name="category">
<option value="日本民宿与酒店托管">日本民宿与酒店托管</option>
<option value="全球民宿与短租托管">全球民宿与短租托管</option>
<option value="柬埔寨房产与资产咨询">柬埔寨房产与资产咨询</option>
<option value="ZAP Tours（柬埔寨当地旅游）">ZAP Tours（柬埔寨当地旅游）</option>
<option value="商务合作与其他咨询">商务合作与其他咨询</option>
</select>
</div>
<div>
<label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-name">姓名 / 公司</label>
<input class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base focus:outline-none focus:border-zap-red" id="contact-name" name="name" placeholder="请输入您的姓名或公司名称" required="" type="text"/>
</div>
<div>
<label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-email">电子邮箱</label>
<input class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base focus:outline-none focus:border-zap-red" id="contact-email" name="email" placeholder="you@example.com" required="" type="email"/>
</div>
<div>
<label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-message">留言内容</label>
<textarea class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base focus:outline-none focus:border-zap-red" id="contact-message" name="message" placeholder="请简述您的房源情况、出行日期或需要协助的事项..." required="" rows="4"></textarea>
</div>
<input autocomplete="off" id="contact-botcheck" name="botcheck" style="display:none" tabindex="-1" type="checkbox"/>
<button class="w-full py-4 px-6 rounded-xl font-bold text-base text-white bg-zap-red hover:bg-zap-crimson shadow-md transition-all disabled:opacity-60" type="submit">
          提交咨询
        </button>
<p class="hidden mt-4 text-sm font-bold text-red-600" id="contact-error" role="alert">发送失败，请稍后重试，或直接发送邮件至 info@zapartner-kh.com。</p>
<div class="hidden mt-4 p-4 rounded-xl bg-zap-soft border border-red-200 text-zap-red text-sm" id="contact-success" role="status" aria-live="polite">
<p class="font-bold">我们已收到您的咨询。</p>
<p class="text-xs text-neutral-700 mt-1">我们的团队将在 24 小时内通过电子邮件回复您。</p>
</div>
<p class="text-xs text-neutral-600 text-center leading-relaxed">
          有关咨询信息的处理方式，请参阅我们的<a class="font-semibold text-zap-red underline underline-offset-2 hover:text-zap-crimson" href="/zh/privacy-policy">隐私政策</a>。
        </p>
</form>
</div>
</div>
<div class="contact-trust" aria-label="联系 ZAP 的理由">
<div><span class="contact-trust__icon">◎</span><span><strong>24 小时内回复</strong><small>通过邮件或 WhatsApp 快速响应。</small></span></div>
<div><span class="contact-trust__icon">✦</span><span><strong>7 种语言支持</strong><small>日语、英语、中文、韩语、高棉语、印尼语、泰语支持。</small></span></div>
<div><span class="contact-trust__icon">✓</span><span><strong>立足柬埔寨团队</strong><small>总部位于暹粒，服务亚洲各地业主。</small></span></div>
</div></section>
`;
