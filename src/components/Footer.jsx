import { Heart } from 'lucide-react';

const quickLinks = [
  { label: '브랜드 소개', href: '#about' },
  { label: '포트폴리오', href: '#portfolio' },
  { label: '진행 절차', href: '#process' },
  { label: '상담 문의', href: '#contact' },
];

export default function Footer() {
  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-brown-dark text-white/90 py-12 md:py-16 pb-20 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Brand Info */}
          <div>
            <h3 className="font-serif-kr text-xl font-semibold text-white mb-3">
              더라엘파티
            </h3>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              정성을 담아 차리는 한 상,
              <br />
              소중한 순간을 더욱 특별하게 만들어 드립니다.
            </p>
            <div className="flex items-center text-white/40 text-xs">
              <span>Made with</span>
              <Heart size={12} className="mx-1 text-gold fill-gold" />
              <span>in Korea</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              바로가기
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-white/60 text-sm hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              연락처
            </h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li>
                <span className="text-white/40 mr-2">전화</span>
                010-3046-7773
              </li>
              <li>
                <span className="text-white/40 mr-2">이메일</span>
                raelparty@gmail.com
              </li>
              <li>
                <span className="text-white/40 mr-2">주소</span>
                서울특별시 강서구 수명로 31, 3층 더라엘파티
              </li>
              <li>
                <span className="text-white/40 mr-2">영업시간</span>
                평일 09:00 – 22:00
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-xs">
              © {new Date().getFullYear()} 더라엘파티. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 text-xs text-white/40">
              <a href="#" className="hover:text-white/70 transition-colors duration-200">
                개인정보처리방침
              </a>
              <a href="#" className="hover:text-white/70 transition-colors duration-200">
                이용약관
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
