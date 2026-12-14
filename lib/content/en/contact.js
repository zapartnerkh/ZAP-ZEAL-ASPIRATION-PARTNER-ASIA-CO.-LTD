export default `<section class="contact-page" id="view-contact"><div id="contact-modal">
<div class="bg-white rounded-2xl max-w-lg w-full p-8 shadow-2xl border-2 border-zap-red/20 relative max-h-[90vh] overflow-y-auto">
<div class="mb-6">
<span class="text-xs font-bold text-zap-red uppercase tracking-widest">ZAP PARTNER ASIA</span>
<h1 class="text-2xl font-bold text-neutral-900 mt-1">Contact Us</h1>
<p class="text-sm text-neutral-600 mt-1">Tell us about your property, consulting needs, or Cambodia travel plans. Our 7-language team replies within 24 hours.</p>
<div class="contact-methods">
<a href="tel:+815017214419"><span class="contact-method__label">Japan Phone</span><strong>+81 50-1721-4419</strong></a>
<a href="tel:+855762719508"><span class="contact-method__label">Cambodia Phone / WhatsApp</span><strong>+855 76 271 9508</strong></a>
<a href="mailto:info@zapartner-kh.com"><span class="contact-method__label">Email</span><strong>info@zapartner-kh.com</strong></a>
</div>
</div>
<form action="/api/contact" class="space-y-4" id="contact-form" method="POST">
<div>
<label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-category">Inquiry Topic</label>
<select class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base text-neutral-900 focus:outline-none focus:border-zap-red" id="contact-category" name="category">
<option value="Japan short-term rental &amp; hotel management">Japan short-term rental &amp; hotel management</option>
<option value="Global short-term rental management">Global short-term rental management</option>
<option value="Cambodia property &amp; asset consulting">Cambodia property &amp; asset consulting</option>
<option value="ZAP Tours (Cambodia tours &amp; travel)">ZAP Tours (Cambodia tours &amp; travel)</option>
<option value="Partnerships &amp; other inquiries">Partnerships &amp; other inquiries</option>
</select>
</div>
<div>
<label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-name">Name / Company</label>
<input class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base focus:outline-none focus:border-zap-red" id="contact-name" name="name" placeholder="Your name or company" required="" type="text"/>
</div>
<div>
<label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-email">Email Address</label>
<input class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base focus:outline-none focus:border-zap-red" id="contact-email" name="email" placeholder="you@example.com" required="" type="email"/>
</div>
<div>
<label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-message">Message</label>
<textarea class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base focus:outline-none focus:border-zap-red" id="contact-message" name="message" placeholder="Tell us about your property, preferred dates, or how we can help..." required="" rows="4"></textarea>
</div>
<input autocomplete="off" id="contact-botcheck" name="botcheck" style="display:none" tabindex="-1" type="checkbox"/>
<button class="w-full py-4 px-6 rounded-xl font-bold text-base text-white bg-zap-red hover:bg-zap-crimson shadow-md transition-all disabled:opacity-60" type="submit">
          Send Inquiry
        </button>
<p class="hidden mt-4 text-sm font-bold text-red-600" id="contact-error" role="alert">Sorry, sending your message failed. Please try again, or email us directly at info@zapartner-kh.com.</p>
<div class="hidden mt-4 p-4 rounded-xl bg-zap-soft border border-red-200 text-zap-red text-sm" id="contact-success" role="status" aria-live="polite">
<p class="font-bold">Thank you — your inquiry has been received.</p>
<p class="text-xs text-neutral-700 mt-1">Our team will reply to your email within 24 hours.</p>
</div>
<p class="text-xs text-neutral-600 text-center leading-relaxed">
          Please review our <a class="font-semibold text-zap-red underline underline-offset-2 hover:text-zap-crimson" href="/en/privacy-policy">Privacy Policy</a> regarding how we handle inquiry information.
        </p>
</form>
</div>
</div>
<div class="contact-trust" aria-label="Why contact ZAP">
<div><span class="contact-trust__icon">◎</span><span><strong>24-Hour Reply</strong><small>Direct response by email or WhatsApp.</small></span></div>
<div><span class="contact-trust__icon">✦</span><span><strong>7 Languages</strong><small>Japanese, English, Chinese, Korean, Khmer, Indonesian, and Thai support.</small></span></div>
<div><span class="contact-trust__icon">✓</span><span><strong>Cambodia-Based Team</strong><small>Headquartered in Siem Reap, serving Asia.</small></span></div>
</div></section>
`;
