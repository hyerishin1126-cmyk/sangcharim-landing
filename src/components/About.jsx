import { Heart, Truck, Sparkles, ShieldCheck } from 'lucide-react';

const features = [
  {
    Icon: Heart,
    title: '정성 가득 맞춤 상차림',
    desc: '행사 규모와 취향에 맞춘 1:1 맞춤 상담으로 세상에 하나뿐인 상차림을 완성합니다',
  },
  {
    Icon: Truck,
    title: '출장 서비스',
    desc: '수도권(서울, 경기, 인천) 출장 세팅이 가능합니다.(그 외 지역은 문의) | 호텔, 연회장, 자택 모두 OK',
  },
  {
    Icon: Sparkles,
    title: '프리미엄 소품 연출',
    desc: '고급 전통 소품과 생화로 격조 높은 분위기를 연출합니다',
  },
  {
    Icon: ShieldCheck,
    title: '안심 케어 시스템',
    desc: '세팅부터 수거까지 전담 매니저가 책임지고 관리합니다',
  },
];

export default function About() {
  return (
    <section id="about" className="bg-cream py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          {/* Gold decorative accent */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="block w-2 h-2 rounded-full bg-gold" />
            <span className="block w-8 h-[2px] bg-gold" />
            <span className="block w-2 h-2 rounded-full bg-gold" />
          </div>

          <p className="font-serif-kr text-gold text-sm tracking-widest uppercase mb-3">
            Brand Story
          </p>

          <h2 className="font-serif-kr text-3xl md:text-4xl text-primary leading-snug mb-6">
            마음을 담은 한 상, 더라엘파티
          </h2>

          <p className="text-secondary leading-relaxed">
            10년 이상의 경험으로 소중한 가족 행사를 위한 전통/현대식 맞춤 출장
            상차림을 전문으로 합니다. 호텔, 연회장, 자택 등 어디서든 정성스러운
            상차림으로 특별한 순간을 완성합니다.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ Icon, title, desc }) => (
            <div
              key={title}
              className="bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300"
            >
              {/* Icon circle */}
              <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mb-5">
                <Icon className="w-6 h-6 text-gold" strokeWidth={1.8} />
              </div>

              <h3 className="text-primary font-semibold text-lg mb-2">
                {title}
              </h3>

              <p className="text-secondary text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
