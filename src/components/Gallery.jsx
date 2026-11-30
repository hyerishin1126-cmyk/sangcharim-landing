import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Tag,
  Check,
  Calendar,
} from 'lucide-react';
import { galleryItems, categories, subCategories } from '../data/galleryData';

// 한 번에 보여줄 상차림 개수 (원하는 숫자로 변경 가능: 6, 9, 12 등)
const ITEMS_PER_PAGE = 6;

// 테마별 한국적 일러스트 SVG 그래픽
function TraditionalPattern({ type }) {
  if (type === 'traditional') {
    return (
      <svg className="w-24 h-24 text-[#8C6D46]/20" viewBox="0 0 100 100" fill="currentColor">
        <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" />
        <path d="M50 15 C30 35 30 65 50 85 C70 65 70 35 50 15 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="10" fill="currentColor" opacity="0.4" />
        <path d="M20 50 Q50 30 80 50 Q50 70 20 50" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  if (type === 'jubilee') {
    return (
      <svg className="w-24 h-24 text-[#9C8262]/20" viewBox="0 0 100 100" fill="currentColor">
        <polygon points="50,10 90,50 50,90 10,50" fill="none" stroke="currentColor" strokeWidth="2" />
        <polygon points="50,22 78,50 50,78 22,50" fill="currentColor" opacity="0.15" />
        <circle cx="50" cy="50" r="8" fill="currentColor" opacity="0.5" />
      </svg>
    );
  }
  return (
    <svg className="w-24 h-24 text-[#A69B89]/20" viewBox="0 0 100 100" fill="currentColor">
      <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="28" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
      <rect x="42" y="42" width="16" height="16" fill="currentColor" opacity="0.3" transform="rotate(45 50 50)" />
    </svg>
  );
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('전체');
  const [activeSubCategory, setActiveSubCategory] = useState('전체');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [imageErrors, setImageErrors] = useState({});

  const currentSubCategories = subCategories[activeCategory] || null;

  const filteredItems = useMemo(() => {
    return galleryItems.filter((item) => {
      if (activeCategory !== '전체' && item.category !== activeCategory) {
        return false;
      }
      if (activeSubCategory !== '전체' && item.subCategory !== activeSubCategory) {
        return false;
      }
      return true;
    });
  }, [activeCategory, activeSubCategory]);

  const visibleItems = useMemo(() => {
    return filteredItems.slice(0, visibleCount);
  }, [filteredItems, visibleCount]);

  const hasMore = visibleCount < filteredItems.length;

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setActiveSubCategory('전체');
    setVisibleCount(ITEMS_PER_PAGE);
    setSelectedImageIndex(null);
  };

  const handleSubCategoryChange = (sub) => {
    setActiveSubCategory(sub);
    setVisibleCount(ITEMS_PER_PAGE);
    setSelectedImageIndex(null);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
  };

  const handleCollapse = () => {
    setVisibleCount(ITEMS_PER_PAGE);
    const el = document.getElementById('portfolio');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const openLightbox = useCallback((index) => {
    setSelectedImageIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setSelectedImageIndex(null);
  }, []);

  const goToPrev = useCallback(() => {
    setSelectedImageIndex((prev) =>
      prev === 0 ? filteredItems.length - 1 : prev - 1
    );
  }, [filteredItems.length]);

  const goToNext = useCallback(() => {
    setSelectedImageIndex((prev) =>
      prev === filteredItems.length - 1 ? 0 : prev + 1
    );
  }, [filteredItems.length]);

  // 키보드 ESC 및 좌우 화살표 지원 + 스크롤 방지
  useEffect(() => {
    if (selectedImageIndex !== null) {
      document.body.style.overflow = 'hidden';

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') goToPrev();
        if (e.key === 'ArrowRight') goToNext();
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [selectedImageIndex, closeLightbox, goToPrev, goToNext]);

  const handleImageError = (id) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  const selectedItem =
    selectedImageIndex !== null ? filteredItems[selectedImageIndex] : null;

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-[#FFFEF5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-px w-8 bg-[#C9A96E]" />
            <span className="font-serif-kr text-xs sm:text-sm tracking-[0.25em] text-[#A8874A] uppercase font-semibold">
              Portfolio
            </span>
            <span className="h-px w-8 bg-[#C9A96E]" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#3A3028] font-serif-kr">
            상차림 포트폴리오
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6B5B4B] max-w-xl mx-auto font-light">
            엄선된 전통 기물과 고급 생화, 감각적인 테이블 스타일링으로 완성된 실제 세팅 갤러리입니다.
          </p>
        </div>

        {/* 1차 Category Filter Tabs */}
        <div className="mb-4 flex justify-center">
          <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-2 px-2 max-w-full scrollbar-none scroll-smooth">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`
                    whitespace-nowrap px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 shrink-0
                    ${
                      isActive
                        ? 'bg-[#C9A96E] text-white shadow-md shadow-[#C9A96E]/20 scale-105'
                        : 'bg-[#F0E6D6]/70 text-[#6B5B4B] hover:bg-[#F0E6D6] hover:text-[#3A3028]'
                    }
                  `}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2차 SubCategory (등급) Filter Tabs */}
        {currentSubCategories && (
          <div className="mb-10 sm:mb-12 flex justify-center">
            <div className="inline-flex flex-wrap justify-center gap-2 px-3 py-2 rounded-2xl bg-[#F7F1E6] border border-[#E8DCC9]/70">
              {currentSubCategories.map((sub) => {
                const isSubActive = activeSubCategory === sub;
                return (
                  <button
                    key={sub}
                    onClick={() => handleSubCategoryChange(sub)}
                    className={`
                      whitespace-nowrap px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200
                      ${
                        isSubActive
                          ? 'bg-[#3A3028] text-white shadow-sm'
                          : 'text-[#6B5B4B] hover:bg-white/80 hover:text-[#3A3028]'
                      }
                    `}
                  >
                    {sub}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 2차 탭이 없을 때 여백 유지 */}
        {!currentSubCategories && <div className="mb-8 sm:mb-10" />}

        {/* Grid Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {visibleItems.map((item, index) => {
            const hasError = imageErrors[item.id];
            const categoryLabel = item.subCategory
              ? `${item.category} · ${item.subCategory}`
              : item.category;

            return (
              <div
                key={item.id}
                onClick={() => openLightbox(index)}
                className="group relative bg-white rounded-2xl overflow-hidden border border-[#E8DCC9]/60 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col"
              >
                {/* Image or Artistic Fallback Area */}
                <div
                  className="relative w-full h-64 sm:h-72 overflow-hidden flex items-center justify-center"
                  style={{ background: item.fallbackBg }}
                >
                  {!hasError && (
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      onError={() => handleImageError(item.id)}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  )}

                  {hasError && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                      <TraditionalPattern type={item.iconType} />
                      <span className="mt-2 text-xs font-serif-kr text-[#6B5B4B] tracking-widest font-medium">
                        {categoryLabel}
                      </span>
                    </div>
                  )}

                  {/* Badge */}
                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-[#6B5B4B] shadow-sm backdrop-blur-sm border border-[#E8DCC9]">
                      <Sparkles className="w-3 h-3 text-[#C9A96E]" />
                      {item.badge}
                    </span>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 text-[#3A3028] text-xs font-semibold backdrop-blur-sm shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <ZoomIn className="w-3.5 h-3.5 text-[#C9A96E]" />
                      <span>크게 보기</span>
                    </div>
                  </div>
                </div>

                {/* Card Content Information */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <span className="text-[11px] font-semibold text-[#A8874A] tracking-wider uppercase">
                      {categoryLabel}
                    </span>
                    <h3 className="text-lg font-bold text-[#3A3028] mt-1 group-hover:text-[#A8874A] transition-colors font-serif-kr">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#6B5B4B] line-clamp-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="mt-4 pt-3.5 border-t border-[#F0E6D6] flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 3).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] text-[#8B7B6B] bg-[#FBF7F0] px-2 py-0.5 rounded border border-[#E8DCC9]/50"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 더 보기 / 접기 버튼 */}
        {filteredItems.length > ITEMS_PER_PAGE && (
          <div className="mt-12 flex justify-center">
            {hasMore ? (
              <button
                type="button"
                onClick={handleLoadMore}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white border border-[#C9A96E] text-[#6B5B4B] hover:bg-[#C9A96E] hover:text-white font-semibold text-sm shadow-sm transition-all duration-300 active:scale-95"
              >
                <span>
                  상차림 더 보기 ({visibleItems.length} / {filteredItems.length})
                </span>
                <ChevronDown className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleCollapse}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#F0E6D6]/70 border border-[#E8DCC9] text-[#6B5B4B] hover:bg-[#F0E6D6] hover:text-[#3A3028] font-semibold text-sm transition-all duration-300 active:scale-95"
              >
                <span>접기</span>
                <ChevronUp className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        {/* Empty state safeguard */}
        {filteredItems.length === 0 && (
          <div className="py-20 text-center text-[#8B7B6B]">
            해당 카테고리의 상차림이 준비 중입니다.
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 p-2.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition-all shadow-lg active:scale-95"
            aria-label="닫기"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Modal Main Box */}
          <div
            className="relative w-full max-w-3xl max-h-[92vh] bg-[#FFFEF5] rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col my-auto border border-[#E8DCC9]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image Preview Area */}
            <div
              className="relative w-full h-64 sm:h-96 bg-[#2B231B] flex items-center justify-center overflow-hidden shrink-0"
              style={{ background: selectedItem.fallbackBg }}
            >
              {!imageErrors[selectedItem.id] ? (
                <img
                  src={selectedItem.src}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover"
                  onError={() => handleImageError(selectedItem.id)}
                />
              ) : (
                <div className="flex flex-col items-center justify-center p-8 text-center text-[#3A3028]">
                  <TraditionalPattern type={selectedItem.iconType} />
                  <span className="mt-3 font-serif-kr text-base font-bold text-[#3A3028]">
                    {selectedItem.title}
                  </span>
                  <span className="text-xs text-[#6B5B4B] mt-1">
                    더라엘파티 프리미엄 맞춤 세팅
                  </span>
                </div>
              )}

              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#C9A96E] text-white shadow-md">
                  {selectedItem.subCategory
                    ? `${selectedItem.category} · ${selectedItem.subCategory}`
                    : selectedItem.category}
                </span>
              </div>

              {/* Prev Button Overlay */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToPrev();
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-2.5 rounded-full bg-black/40 hover:bg-black/60 text-white transition-all backdrop-blur-sm active:scale-95 shadow-md"
                aria-label="이전 상차림 보기"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>

              {/* Next Button Overlay */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToNext();
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-2.5 rounded-full bg-black/40 hover:bg-black/60 text-white transition-all backdrop-blur-sm active:scale-95 shadow-md"
                aria-label="다음 상차림 보기"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>

            {/* Modal Detail Content Area */}
            <div className="p-5 sm:p-7 overflow-y-auto">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-[#A8874A]">
                  {selectedItem.badge}
                </span>
                <span className="text-xs text-[#8B7B6B]">
                  {selectedImageIndex + 1} / {filteredItems.length}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#3A3028] font-serif-kr">
                {selectedItem.title}
              </h3>

              <p className="mt-3 text-sm text-[#6B5B4B] leading-relaxed">
                {selectedItem.desc}
              </p>

              {/* Tags */}
              <div className="mt-4 pt-4 border-t border-[#F0E6D6]">
                <p className="text-xs font-semibold text-[#8B7B6B] mb-2 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#C9A96E]" />
                  <span>포함 품목 및 특징</span>
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedItem.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 text-xs text-[#3A3028] bg-[#F0E6D6]/60 px-2.5 py-1 rounded-full border border-[#E8DCC9]"
                    >
                      <Check className="w-3 h-3 text-[#C9A96E]" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA in Modal */}
              <div className="mt-6 pt-4 border-t border-[#F0E6D6] flex flex-col sm:flex-row gap-3">
                <a
                  href="#contact"
                  onClick={() => {
                    closeLightbox();
                    const el = document.getElementById('contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#C9A96E] hover:bg-[#b59357] text-white py-3 px-5 rounded-xl font-semibold text-sm transition-colors text-center"
                >
                  <Calendar className="w-4 h-4" />
                  <span>이 상차림으로 상담 예약하기</span>
                </a>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="sm:w-auto px-5 py-3 rounded-xl border border-[#D4C5B0] text-[#6B5B4B] hover:bg-[#F0E6D6]/40 text-sm font-medium transition-colors"
                >
                  목록으로 돌아가기
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}