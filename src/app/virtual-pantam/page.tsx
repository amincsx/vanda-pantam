import Link from 'next/link';

export default function VirtualPantamPage() {
  return (
    <div className="min-h-screen relative bg-[#080808]">
      {/* Content layer */}
      <div className="relative z-10">
        {/* Header */}
        <div className="container mx-auto px-4 py-4 sm:py-6 md:py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 sm:mb-8">
            <Link
              href="/order"
              className="inline-flex items-center px-4 py-2 sm:px-4 sm:py-2 bg-black/40 hover:bg-yellow-500/20 backdrop-blur-md rounded-lg border border-yellow-300/20 hover:border-yellow-300/40 text-yellow-300 hover:text-white transition-all duration-300 text-sm sm:text-base touch-target"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              بازگشت به محصولات
            </Link>

            <h1 className="text-3xl sm:text-4xl md:text-6xl text-yellow-200 text-center" style={{ fontFamily: "var(--font-lalezar), cursive" }}>
              پنتام مجازی
            </h1>

            <div className="hidden sm:block sm:w-32"></div> {/* Spacer for centering on desktop */}
          </div>

          <div className="mb-8 max-w-2xl mx-auto">
            <div className="bg-white/5 backdrop-blur-md border border-yellow-500/20 rounded-xl p-6 text-center">
              <p className="text-gray-300">
                پنتام مجازی برای محصولات فعلی در حال آماده‌سازی است.
              </p>
              <Link href="/order" className="mt-4 inline-block text-yellow-400 hover:text-yellow-300">
                مشاهده محصولات
              </Link>
            </div>
          </div>

          {/* Instructions */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-semibold text-yellow-200 mb-3 sm:mb-4">نحوه نواختن</h3>
              <ul className="space-y-2 text-sm sm:text-base text-gray-300" dir="rtl">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full ml-3 mt-2 flex-shrink-0"></span>
                  <span>برای نواختن نت‌های فردی روی دایره‌های نت کلیک یا ضربه بزنید</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full ml-3 mt-2 flex-shrink-0"></span>
                  <span>هر هندپن گام و صدای منحصر به فرد خود را دارد</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full ml-3 mt-2 flex-shrink-0"></span>
                  <span>ترکیب‌های مختلف را آزمایش کنید تا ملودی‌های زیبا خلق کنید</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full ml-3 mt-2 flex-shrink-0"></span>
                  <span>سعی کنید بین هندپن‌های مختلف جابجا شوید تا گام‌های مختلف را کاوش کنید</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
