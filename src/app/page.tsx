import OrderForm from "@/components/OrderForm";

export default function Home() {
  return (
    <div className="flex flex-col items-center bg-[#0f0a1a] min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-48 md:w-96 h-48 md:h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-48 md:w-96 h-48 md:h-96 bg-indigo-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-purple-500/5 rounded-full blur-3xl"></div>
        </div>

        {/* Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: `linear-gradient(rgba(139,92,246,0.3) 1px,transparent 1px),linear-gradient(90deg,rgba(139,92,246,0.3) 1px,transparent 1px)`, backgroundSize: '60px 60px' }}>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-300 text-sm mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            متاح لاستقبال الطلبات
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            ابني بوت ديسكورد
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-indigo-400 text-transparent bg-clip-text">
              مخصص بالكامل
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl mx-auto leading-relaxed">
            أبرمج لك بوت ديسكورد حسب احتياجك بالضبط.
            إدارة، موسيقى، ألعاب، حماية، أو أي فكرة تخطر ببالك
          </p>
          <div className="flex items-center justify-center gap-6 mb-8">
            <div className="flex items-center gap-2 bg-gradient-to-r from-amber-500/20 to-amber-600/10 border border-amber-500/20 px-6 py-3 rounded-2xl">
              <span className="text-2xl">💰</span>
              <div className="text-right">
                <div className="text-white font-bold">$10 - $200</div>
                <div className="text-amber-400/60 text-xs">سعر حسب البوت</div>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-gradient-to-r from-green-500/20 to-green-600/10 border border-green-500/20 px-6 py-3 rounded-2xl">
              <span className="text-2xl">⚡</span>
              <div className="text-right">
                <div className="text-white font-bold">تسليم 24 ساعة</div>
                <div className="text-green-400/60 text-xs">للطلبات السريعة</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#order"
              className="group bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:from-purple-700 hover:to-indigo-700 transition-all shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/30 hover:-translate-y-0.5">
              <span className="flex items-center gap-2">
                🚀 اطلب بوتك الآن
                <svg className="w-5 h-5 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-lg mx-auto">
            {[
              ['50+', 'بوت مسلّم'],
              ['30+', 'عميل سعيد'],
              ['99%', 'رضا العملاء'],
            ].map(([num, label]) => (
              <div key={label} className="text-center">
                <div className="text-3xl font-bold text-white">{num}</div>
                <div className="text-white/40 text-sm mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Down */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* How It Works */}
      <section className="w-full py-24 px-4 relative">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">كيف تعمل الخدمة</h2>
            <p className="text-white/50 text-lg">ثلاث خطوات فقط لبوتك المخصص</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '📝', step: '01', title: 'أرسل طلبك', desc: 'املأ النموذج بوصف دقيق للبوت الذي تريده' },
              { icon: '⚡', step: '02', title: 'نبدأ البرمجة', desc: 'بعد مناقشة التفاصيل، أبدأ ببرمجة البوت حسب طلبك' },
              { icon: '🚀', step: '03', title: 'استلم بوتك', desc: 'تستلم البوت جاهزاً مع شرح كامل للتشغيل' },
            ].map((item) => (
              <div key={item.step}
                className="group bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-1 text-center">
                <div className="text-6xl mb-6 group-hover:scale-110 transition-transform">{item.icon}</div>
                <div className="text-purple-400 text-sm font-bold mb-2">{item.step}</div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-white/50 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Order Form Section */}
      <section id="order" className="w-full py-24 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent"></div>
        <div className="max-w-4xl mx-auto relative">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">اطلب بوتك الآن</h2>
            <p className="text-white/50 text-lg">صف لي ما تحتاجه وسأقوم ببرمجته لك</p>
          </div>
          <OrderForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-8 px-4 border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-white/30 text-sm">
            © 2026 Qubotix - جميع الحقوق محفوظة
          </p>
          <div className="flex justify-center gap-4 mt-3">
            <a href="tel:+212688231236" className="text-purple-400 hover:text-purple-300 text-sm transition">
              📞 +212 688 231 236
            </a>
            <span className="text-white/20">|</span>
            <a href="tel:+962771024900" className="text-purple-400 hover:text-purple-300 text-sm transition">
              📞 +962 771 024 900
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
