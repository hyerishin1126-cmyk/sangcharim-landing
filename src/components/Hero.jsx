import { useState, useEffect } from 'react';
import { ArrowRight, Phone, ChevronDown, Sparkles } from 'lucide-react';

const SLIDES = [
  {
    title: '소중한 첫 번째 생일, 정성을 담은 첫 상차림',
    sub: '궁중 전통 돌상 · 모던 가든 돌상',
    accent: '돌잔치 전문 출장',
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=1600&auto=format&fit=crop&q=80',
    fallbackGrad: 'radial-gradient(ellipse at center, #3d3228 0%, #1c1712 100%)',
  },
  {
    title: '부모님의 뜻깊은 순간을 기품 있게 완성합니다',
    sub: '환갑 · 칠순(고희) · 팔순(산수) 생신연',
    accent: '프리미엄 헌수 상차림',
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&auto=format&fit=crop&q=80',
    fallbackGrad: 'radial-gradient(ellipse at center, #352a20 0%, #15110d 100%)',
  },
  {
    title: '단아한 전통의 결, 품격 있는 공간 연출',
    sub: '호텔 연회장 · 프라이빗 다이닝 · 자택 출장',
    accent: '전담 디렉터 1:1 케어',
    url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1600&auto=format&fit=crop&q=80',
    fallbackGrad: 'radial-gradient(ellipse at center, #42362b 0%, #1e1814 100%)',
  },
];

const INTERVAL_MS = 6000;

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const active = SLIDES[currentSlide];

  return (
    <section className="relative h-screen min-h-[640px] w-full overflow-hidden bg-[#1f1914] text-white">
      {/* ---------- Background Slideshow Layer ---------- */}
      {SLIDES.map((slide, idx) => (
        <div
          key={slide.title}
          className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
          style={{
            opacity: idx === currentSlide ? 1 : 0,
            background: slide.fallbackGrad,
          }}
          aria-hidden={idx !== currentSlide}
        >
          {slide.url && (
            <img
              src={slide.url}
              alt=""
              className="h-full w-full object-cover opacity-40 mix-blend-luminosity scale-105 transition-transform duration-[7000ms] ease-out"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          )}
        </div>
      ))}

      {/* ---------- Traditional Korean Pattern Overlay (꽃살문 은은한 패턴) ---------- */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#C9A96E 1px, transparent 1px), radial-gradient(#C9A96E 1px, #1f1914 1px)`,
          backgroundSize: '40px 40px',
          backgroundPosition: '0 0, 20px 20px',
        }}
      />

      {/* ---------- Dark Vignette & Gold Tint Overlay ---------- */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />

      {/* ---------- Centered Content ---------- */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 sm:px-6 text-center max-w-4xl mx-auto pt-16">
        {/* Badge / Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#C9A96E]/40 mb-6 transition-all duration-500">
          <Sparkles className="w-3.5 h-3.5 text-[#C9A96E]" />
          <span className="text-xs sm:text-sm font-medium tracking-widest text-[#E8D5A8]">
            {active.accent}
          </span>
        </div>

        {/* Brand Main Title */}
        <p className="font-serif-kr text-sm sm:text-base md:text-lg tracking-[0.3em] text-white/80 uppercase mb-3">
          Premium Table Setting Atelier
        </p>

        <h1 className="font-serif-kr text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-tight drop-shadow-md">
          더라엘파티
        </h1>

        {/* Dynamic Emotional Copy */}
        <div className="min-h-[72px] sm:min-h-[80px] flex flex-col items-center justify-center mb-8 px-2">
          <p className="text-lg sm:text-2xl md:text-3xl font-medium text-[#FAF5ED] font-serif-kr leading-relaxed">
            "{active.title}"
          </p>
          <p className="mt-2 text-xs sm:text-sm md:text-base tracking-widest text-[#D4C5B0]">
            {active.sub}
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3.5 sm:gap-4 w-full sm:w-auto max-w-xs sm:max-w-none">
          <button
            type="button"
            onClick={() => scrollTo('portfolio')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#C9A96E] hover:bg-[#b59357] text-[#1f1914] font-semibold px-7 py-3.5 text-sm sm:text-base shadow-[0_8px_20px_rgba(201,169,110,0.3)] transition-all duration-300 hover:shadow-[0_10px_25px_rgba(201,169,110,0.45)] hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>상차림 포트폴리오 보기</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/40 hover:border-white bg-white/10 hover:bg-white/20 text-white font-medium px-7 py-3.5 text-sm sm:text-base backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
          >
            <Phone className="h-4 w-4 text-[#E8D5A8]" />
            <span>실시간 견적 문의</span>
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="flex items-center gap-2 mt-10">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`슬라이드 ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentSlide ? 'w-8 bg-[#C9A96E]' : 'w-2 bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* ---------- Scroll-Down Indicator ---------- */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 z-10 -translate-x-1/2">
        <button
          type="button"
          onClick={() => scrollTo('about')}
          aria-label="아래로 스크롤"
          className="flex flex-col items-center gap-1.5 text-white/50 transition-colors duration-300 hover:text-[#C9A96E]"
        >
          <span className="text-[10px] sm:text-xs tracking-[0.25em] font-light">SCROLL</span>
          <ChevronDown className="h-4 w-4 animate-bounce text-[#C9A96E]" />
        </button>
      </div>
    </section>
  );
}
