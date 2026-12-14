export default `<section class="contact-page" id="view-contact"><div id="contact-modal">
<div class="bg-white rounded-2xl max-w-lg w-full p-8 shadow-2xl border-2 border-zap-red/20 relative max-h-[90vh] overflow-y-auto">
<div class="mb-6">
<span class="text-xs font-bold text-zap-red uppercase tracking-widest">ZAP PARTNER ASIA</span>
<h1 class="text-2xl font-bold text-neutral-900 mt-1">お問い合わせ</h1>
<p class="text-sm text-neutral-600 mt-1">民泊・ホテル運営代行、カンボジア資産相談、現地ツアーなど、お気軽にご相談ください。7言語対応チームが24時間以内にご返信します。</p>
<div class="contact-methods">
<a href="tel:+815017214419"><span class="contact-method__label">日本（電話）</span><strong>+81 50-1721-4419</strong></a>
<a href="tel:+855762719508"><span class="contact-method__label">カンボジア（電話・WhatsApp）</span><strong>+855 76 271 9508</strong></a>
<a href="mailto:info@zapartner-kh.com"><span class="contact-method__label">メール</span><strong>info@zapartner-kh.com</strong></a>
</div>
</div>
<form action="/api/contact" class="space-y-4" id="contact-form" method="POST">
<div>
<label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-category">ご相談内容の選択</label>
<select class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base text-neutral-900 focus:outline-none focus:border-zap-red" id="contact-category" name="category">
<option value="日本のホテル・民泊運営代行">日本の民泊・ホテル運営代行</option>
<option value="世界の民泊運営代行">世界の民泊運営代行</option>
<option value="カンボジア資産形成・運用コンサルティング">カンボジア資産形成・運用コンサルティング</option>
<option value="ZAPツアーズ（カンボジア現地ツアー）">ZAPツアーズ（カンボジア現地ツアー）</option>
<option value="法人提携・その他のお問い合わせ">法人提携・その他のお問い合わせ</option>
</select>
</div>
<div>
<label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-name">お名前 / 貴社名</label>
<input class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base focus:outline-none focus:border-zap-red" id="contact-name" name="name" placeholder="お名前または貴社名" required="" type="text"/>
</div>
<div>
<label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-email">メールアドレス</label>
<input class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base focus:outline-none focus:border-zap-red" id="contact-email" name="email" placeholder="you@example.com" required="" type="email"/>
</div>
<div>
<label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-message">メッセージ</label>
<textarea class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base focus:outline-none focus:border-zap-red" id="contact-message" name="message" placeholder="物件の概要やご希望日程、ご相談内容をご記入ください。" required="" rows="4"></textarea>
</div>
<input autocomplete="off" id="contact-botcheck" name="botcheck" style="display:none" tabindex="-1" type="checkbox"/>
<button class="w-full py-4 px-6 rounded-xl font-bold text-base text-white bg-zap-red hover:bg-zap-crimson shadow-md transition-all disabled:opacity-60" type="submit">
          お問い合わせを送信
        </button>
<p class="hidden mt-4 text-sm font-bold text-red-600" id="contact-error" role="alert">送信に失敗しました。時間をおいて再度お試しいただくか、info@zapartner-kh.com まで直接ご連絡ください。</p>
<div class="hidden mt-4 p-4 rounded-xl bg-zap-soft border border-red-200 text-zap-red text-sm" id="contact-success" role="status" aria-live="polite">
<p class="font-bold">お問い合わせを受け付けました。</p>
<p class="text-xs text-neutral-700 mt-1">担当者より24時間以内にメールでご返信いたします。</p>
</div>
<p class="text-xs text-neutral-600 text-center leading-relaxed">
          送信情報の取り扱いについては<a class="font-semibold text-zap-red underline underline-offset-2 hover:text-zap-crimson" href="/ja/privacy-policy">プライバシーポリシー</a>をご確認ください。
        </p>
</form>
</div>
</div>
<div class="contact-trust" aria-label="ZAPの強み">
<div><span class="contact-trust__icon">◎</span><span><strong>24時間以内にご返信</strong><small>メールまたはWhatsAppで迅速対応。</small></span></div>
<div><span class="contact-trust__icon">✦</span><span><strong>7言語対応</strong><small>日本語・英語・中国語・韓国語・クメール語・インドネシア語・タイ語対応。</small></span></div>
<div><span class="contact-trust__icon">✓</span><span><strong>カンボジア拠点チーム</strong><small>シェムリアップ本社からアジア全域を支援。</small></span></div>
</div></section>
`;
