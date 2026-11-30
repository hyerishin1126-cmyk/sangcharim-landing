import React, { useState } from 'react';
import { CalendarCheck, Palette, PartyPopper, ChevronDown } from 'lucide-react';

const processSteps = [
  {
    step: '01',
    icon: CalendarCheck,
    title: '일정 상담 및 견적',
    desc: '전화 또는 카카오톡으로 행사 날짜, 규모, 희망 스타일을 상담하고 맞춤 견적을 안내받으세요.',
  },
  {
    step: '02',
    icon: Palette,
    title: '콘셉트 확정 및 예약',
    desc: '상차림 콘셉트를 확정하고 예약금을 입금하시면 예약이 완료됩니다.',
  },
  {
    step: '03',
    icon: PartyPopper,
    title: '현장 세팅 및 수거',
    desc: '행사 당일 전담 팀이 현장에 방문하여 세팅부터 수거까지 원스톱 케어합니다.',
  },
];

const faqItems = [
  {
    question: '출장 가능 지역은 어디인가요?',
    answer:
      '수도권(서울, 경기, 인천)은 기본 출장이며, 그 외 지역은 문의 부탁드립니다. 지방 출장 시 별도 출장비가 발생할 수 있으니 상담 시 안내드립니다.',
  },
  {
    question: '세팅에 소요되는 시간은 얼마나 되나요?',
    answer:
      '보통 행사 2시간 전에 현장에 도착하여 세팅을 시작합니다. 세팅 완료까지 약 1~1.5시간 정도 소요됩니다.',
  },
  {
    question: '떡이나 과일도 포함되어 있나요?',
    answer:
      '기본 상차림 패키지에는 포함되어 있지 않으며, 원하실 경우 유료 옵션으로 추가 가능합니다. 전통 떡(백설기, 송편 등)과 과일 모두 원하시는 구성에 맞춰 준비해 드립니다.',
  },
  {
    question: '예약 취소 시 환불 규정이 어떻게 되나요?',
    answer:
      '행사 7일 전까지 전액 환불, 3~6일 전 50% 환불, 2일 이내 환불 불가로 운영됩니다. 자세한 내용은 예약 시 안내드립니다.',
  },
  {
    question: '상차림 가격대는 어떻게 되나요?',
    answer:
      '상차림 구성과 규모에 따라 달라지며, 돌잔치 기본 패키지는 30만원부터, 생신연은 50만원부터 시작됩니다. 정확한 견적은 상담을 통해 안내드립니다.',
  },
];

export default function Process() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section id="process" className="bg-warm-beige py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-gold font-serif italic text-lg tracking-wide mb-3">
            Process
          </span>
          <div className="w-12 h-0.5 bg-gold mx-auto mb-5" />
          <h2 className="text-3xl md:text-4xl font-bold text-stone-800">
            예약 및 진행 절차
          </h2>
        </div>

        {/* Process Steps */}
        <div className="relative flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-6 mb-24">
          {/* Dashed connector line — desktop only */}
          <div
            className="hidden md:block absolute top-20 left-1/2 -translate-x-1/2 border-t-2 border-dashed border-gold/40"
            style={{ width: '60%' }}
            aria-hidden="true"
          />

          {processSteps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <React.Fragment key={step.step}>
                {/* Mobile dashed connector */}
                {idx > 0 && (
                  <div
                    className="md:hidden w-0.5 h-10 border-l-2 border-dashed border-gold/40"
                    aria-hidden="true"
                  />
                )}

                <div className="relative z-10 flex-1 w-full max-w-sm md:max-w-none">
                  <div className="bg-white rounded-2xl shadow-lg p-8 text-center transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl">
                    {/* Step number */}
                    <span className="block text-gold font-serif text-sm tracking-widest mb-4">
                      STEP
                    </span>
                    <span className="block text-gold font-bold text-4xl font-serif mb-5">
                      {step.step}
                    </span>

                    {/* Icon */}
                    <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gold/10 mx-auto mb-5">
                      <Icon className="w-7 h-7 text-gold" strokeWidth={1.5} />
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-lg font-bold text-stone-800 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-stone-500 text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-bold text-stone-800 text-center mb-10">
            자주 묻는 질문
          </h3>

          <div className="divide-y divide-stone-300/60">
            {faqItems.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between py-5 text-left focus:outline-none group"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base md:text-lg font-medium text-stone-800 group-hover:text-gold transition-colors pr-4">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-gold flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={2}
                    />
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? 'max-h-60 opacity-100 pb-5' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-stone-500 text-sm md:text-base leading-relaxed pl-1">
                      {item.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
