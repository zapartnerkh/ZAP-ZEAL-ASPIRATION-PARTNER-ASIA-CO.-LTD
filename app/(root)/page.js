import Link from "next/link";

export default function RootLandingPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white px-5 py-12">
      <div className="w-full max-w-xl rounded-2xl border border-red-100 bg-white p-8 sm:p-10 text-center shadow-sm">
        <div className="mb-6 flex justify-center">
          <img
            src="/img/logo.png"
            alt="ZAP ZEAL ASPIRATION PARTNER ASIA CO., LTD."
            className="h-14 w-auto"
          />
        </div>

        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-zap-red">
          ZAP ZEAL ASPIRATION PARTNER ASIA CO., LTD.
        </p>
        <h1 className="mb-4 text-2xl sm:text-3xl font-extrabold leading-snug text-neutral-900">
          民泊・ホテル運営代行 | ZAP
        </h1>
        <p className="mb-8 text-sm sm:text-base leading-relaxed text-neutral-600">
          AIの力と10年の現場経験で、日本・カンボジア・世界の宿泊運営とビジネスを支えます。
        </p>

        <div className="flex flex-col items-center gap-4">
          <Link
            href="/ja"
            className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 rounded-full bg-zap-red px-8 py-3 text-base font-bold text-white shadow-sm transition-colors hover:bg-zap-crimson"
          >
            <span>日本語ホームページへ進む</span>
            <span aria-hidden="true">→</span>
          </Link>

          <nav
            aria-label="Language selection"
            className="mt-2 flex flex-wrap items-center justify-center gap-3 text-sm font-semibold text-neutral-600"
          >
            <Link
              href="/ja"
              className="rounded-full border border-red-100 px-4 py-1.5 text-neutral-800 transition-colors hover:border-zap-red hover:text-zap-red"
            >
              日本語
            </Link>
            <Link
              href="/en"
              className="rounded-full border border-red-100 px-4 py-1.5 text-neutral-800 transition-colors hover:border-zap-red hover:text-zap-red"
            >
              English
            </Link>
            <Link
              href="/zh"
              className="rounded-full border border-red-100 px-4 py-1.5 text-neutral-800 transition-colors hover:border-zap-red hover:text-zap-red"
            >
              简体中文
            </Link>
          </nav>
        </div>
      </div>
    </main>
  );
}
