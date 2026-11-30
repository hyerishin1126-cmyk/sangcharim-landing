import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

const FloatingBar = () => {
  return (
    <>
      {/* Spacer so bottom contents (forms, footer) aren't obscured on mobile */}
      <div className="h-24 md:hidden pointer-events-none" aria-hidden="true" />

      {/* Floating Bar */}
      <aside
        aria-label="빠른 상담 바로가기"
        className="fixed bottom-0 left-0 right-0 z-30 md:hidden bg-white/95 backdrop-blur-md border-t border-[#E8DCC9] shadow-[0_-4px_25px_rgba(58,48,40,0.12)]"
        style={{ paddingBottom: 'max(env(safe-area-inset-bottom, 0px), 8px)' }}
      >
        <div className="flex items-center gap-2.5 px-3 py-2.5 max-w-lg mx-auto">
          {/* Phone Button */}
          <a
            href="tel:010-3046-7773"
            className="flex-1 flex items-center justify-center gap-2 bg-[#4A3F35] text-white rounded-xl py-3 px-3 font-semibold text-sm transition-all hover:bg-[#3A3028] active:scale-[0.98] shadow-sm"
          >
            <Phone className="w-4 h-4 text-[#E8D5A8]" />
            <span>전화 상담</span>
          </a>

          {/* KakaoTalk Button */}
          <a
            href="https://open.kakao.com/o/sExample"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-[#FEE500] hover:bg-[#FADA0A] text-[#191919] rounded-xl py-3 px-3 font-semibold text-sm transition-all active:scale-[0.98] shadow-sm"
          >
            <MessageCircle className="w-4 h-4 fill-[#191919]" />
            <span>카카오톡 문의</span>
          </a>
        </div>
      </aside>
    </>
  );
};

export default FloatingBar;
