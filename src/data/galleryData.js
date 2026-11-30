// 등급별 20개 항목 자동 생성 함수
const createGradeItems = ({
  startId,
  category,
  subCategory,
  folder,
  count = 20,
  titlePrefix,
  defaultDesc,
  defaultTags,
  themeColor,
  fallbackBg,
  iconType,
  customItems = {},
}) =>
  Array.from({ length: count }, (_, idx) => {
    const num = idx + 1;
    const padded = String(num).padStart(2, '0');
    const custom = customItems[num] || {};

    return {
      id: startId + idx,
      category,
      subCategory,
      title: custom.title || `${titlePrefix} ${padded}`,
      desc: custom.desc || defaultDesc,
      badge: custom.badge || subCategory,
      tags: custom.tags || defaultTags,
      src: `/images/portfolio/${folder}/${padded}.jpg`,
      themeColor,
      fallbackBg,
      iconType,
    };
  });

// 기존 소품·옵션 3개 유지
const propsItems = [
  {
    id: 161,
    category: '소품·옵션',
    subCategory: null,
    title: '궁중 전통 돌잡이 용품 12종 세트',
    desc: '마패, 엽전, 붓, 벼루, 오색실, 활과 화살 등 천연 목재와 비단으로 장인이 정성껏 제작한 전통 돌잡이 소품입니다.',
    themeColor: 'from-[#998162] to-[#63523B]',
    badge: '무료 대여',
    tags: ['마패', '오색실', '명주실타래', '벼루와 붓', '청진기(현대추가)'],
    src: 'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=800&auto=format&fit=crop&q=80',
    fallbackBg: 'linear-gradient(135deg, #F8F3EC 0%, #E2D7C7 100%)',
    iconType: 'props',
  },
  {
    id: 162,
    category: '소품·옵션',
    subCategory: null,
    title: '전통 유기 소반 & 실크 보자기 포장',
    desc: '은은한 광택의 안성 방짜유기와 명주 비단 보자기로 감싼 떡·다과 세팅으로 상차림의 품격을 한 층 높여드립니다.',
    themeColor: 'from-[#8E7859] to-[#594934]',
    badge: '프리미엄 옵션',
    tags: ['방짜 유기', '수제 비단 매듭', '전통 나전칠기 소반', '다과합'],
    src: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&auto=format&fit=crop&q=80',
    fallbackBg: 'linear-gradient(135deg, #F5EFE7 0%, #DDD3C3 100%)',
    iconType: 'props',
  },
  {
    id: 163,
    category: '소품·옵션',
    subCategory: null,
    title: '계절 맞춤 프리미엄 생화 스타일링',
    desc: '당일 새벽 꽃시장에서 공수한 신선한 계절 생화로 전문 플로리스트가 상차림 테마에 맞춰 풍성하게 연출합니다.',
    themeColor: 'from-[#A89885] to-[#706454]',
    badge: '플로리스트 연출',
    tags: ['계절 생화', '테이블 센터피스', '화병 연출', '행사 후 패킹 서비스'],
    src: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=800&auto=format&fit=crop&q=80',
    fallbackBg: 'linear-gradient(135deg, #F9F6F0 0%, #E7E0D3 100%)',
    iconType: 'props',
  },
];

export const galleryItems = [
  // 1. 돌잔치 전통 - 베이직 (20개: trad-basic/01.jpg ~ 20.jpg)
  ...createGradeItems({
    startId: 1,
    category: '돌잔치 전통',
    subCategory: '베이직',
    folder: 'trad-basic',
    titlePrefix: '전통 베이직 돌상',
    defaultDesc: '단아하고 정갈한 전통 기물과 보자기로 첫돌의 의미를 담은 실속형 전통 상차림입니다.',
    defaultTags: ['전통 베이직', '돌잡이 용품', '전통 기물'],
    themeColor: 'from-[#8C6D46] to-[#5C4527]',
    fallbackBg: 'linear-gradient(135deg, #F5EBE1 0%, #E6D5C3 100%)',
    iconType: 'traditional',
    customItems: {
      // 특정 번호만 제목/설명을 바꾸고 싶을 때 아래처럼 추가하세요
      // 1: { title: '전통 베이직 [궁중 온유]', desc: '설명 입력', tags: ['태그1', '태그2'] },
    },
  }),

  // 2. 돌잔치 전통 - 스탠다드 (20개: trad-standard/01.jpg ~ 20.jpg)
  ...createGradeItems({
    startId: 21,
    category: '돌잔치 전통',
    subCategory: '스탠다드',
    folder: 'trad-standard',
    titlePrefix: '전통 스탠다드 돌상',
    defaultDesc: '풍성한 전통 소품과 고급 병풍, 화사한 포인트 연출이 어우러진 인기 전통 상차림입니다.',
    defaultTags: ['전통 스탠다드', '고급 병풍', '전통 유기'],
    themeColor: 'from-[#9A7A50] to-[#654E30]',
    fallbackBg: 'linear-gradient(135deg, #F7EFE5 0%, #E5D7C6 100%)',
    iconType: 'traditional',
  }),

  // 3. 돌잔치 전통 - 프리미엄 (20개: trad-premium/01.jpg ~ 20.jpg)
  ...createGradeItems({
    startId: 41,
    category: '돌잔치 전통',
    subCategory: '프리미엄',
    folder: 'trad-premium',
    titlePrefix: '전통 프리미엄 돌상',
    defaultDesc: '호텔 및 전문 연회장에 최적화된 하이엔드 전통 상차림으로 격조 높은 분위기를 완성합니다.',
    defaultTags: ['전통 프리미엄', '호텔 출장', '고급 실크 자수'],
    themeColor: 'from-[#A38760] to-[#6E5A3D]',
    fallbackBg: 'linear-gradient(135deg, #F9F4EC 0%, #E5DDD0 100%)',
    iconType: 'traditional',
  }),

  // 4. 돌잔치 현대 - 베이직 (20개: modern-basic/01.jpg ~ 20.jpg)
  ...createGradeItems({
    startId: 61,
    category: '돌잔치 현대',
    subCategory: '베이직',
    folder: 'modern-basic',
    titlePrefix: '현대 베이직 돌상',
    defaultDesc: '은은한 웜베이지 린넨과 미니멀한 오브제로 세련되게 완성하는 현대식 베이직 돌상입니다.',
    defaultTags: ['현대 베이직', '미니멀 세팅', '감성 돌상'],
    themeColor: 'from-[#A69B89] to-[#736B5E]',
    fallbackBg: 'linear-gradient(135deg, #F7F5F0 0%, #E8E3DA 100%)',
    iconType: 'modern',
  }),

  // 5. 돌잔치 현대 - 스탠다드 (20개: modern-standard/01.jpg ~ 20.jpg)
  ...createGradeItems({
    startId: 81,
    category: '돌잔치 현대',
    subCategory: '스탠다드',
    folder: 'modern-standard',
    titlePrefix: '현대 스탠다드 돌상',
    defaultDesc: '풍성한 플라워 장식과 감각적인 컬러 매치로 화사한 사진이 완성되는 현대식 스탠다드 돌상입니다.',
    defaultTags: ['현대 스탠다드', '플라워 연출', '포토제닉'],
    themeColor: 'from-[#B3A694] to-[#7D7364]',
    fallbackBg: 'linear-gradient(135deg, #FCFAF6 0%, #EBE5DB 100%)',
    iconType: 'modern',
  }),

  // 6. 생신연 - 베이직 (20개: birthday-basic/01.jpg ~ 20.jpg)
  ...createGradeItems({
    startId: 101,
    category: '생신연',
    subCategory: '베이직',
    folder: 'birthday-basic',
    titlePrefix: '생신연 베이직 상차림',
    defaultDesc: '소규모 가족 모임과 프라이빗 룸에 깔끔하게 어우러지는 정갈한 생신연 베이직 상차림입니다.',
    defaultTags: ['생신연 베이직', '소규모 맞춤', '환갑·칠순'],
    themeColor: 'from-[#8F7757] to-[#5E4C33]',
    fallbackBg: 'linear-gradient(135deg, #F3ECE2 0%, #DFD3C3 100%)',
    iconType: 'jubilee',
  }),

  // 7. 생신연 - 스탠다드 (20개: birthday-standard/01.jpg ~ 20.jpg)
  ...createGradeItems({
    startId: 121,
    category: '생신연',
    subCategory: '스탠다드',
    folder: 'birthday-standard',
    titlePrefix: '생신연 스탠다드 상차림',
    defaultDesc: '부모님의 건강과 장수를 기원하며 품격 있는 병풍과 헌수 소품으로 채운 스탠다드 생신연 상차림입니다.',
    defaultTags: ['생신연 스탠다드', '헌수 소품', '칠순·팔순'],
    themeColor: 'from-[#9C8262] to-[#63513C]',
    fallbackBg: 'linear-gradient(135deg, #F6EFE6 0%, #E3D7C7 100%)',
    iconType: 'jubilee',
  }),

  // 8. 생신연 - 프리미엄 (20개: birthday-premium/01.jpg ~ 20.jpg)
  ...createGradeItems({
    startId: 141,
    category: '생신연',
    subCategory: '프리미엄',
    folder: 'birthday-premium',
    titlePrefix: '생신연 프리미엄 상차림',
    defaultDesc: '호텔 연회장 및 대규모 가족 행사에 어울리는 최고급 생화와 전통 기물의 프리미엄 생신연 상차림입니다.',
    defaultTags: ['생신연 프리미엄', '호텔 연회', '고급 생화'],
    themeColor: 'from-[#826A4A] to-[#4F3E28]',
    fallbackBg: 'linear-gradient(135deg, #F4ECE1 0%, #DDD1BF 100%)',
    iconType: 'jubilee',
  }),

  // 9. 소품·옵션
  ...propsItems,
];

export const categories = ['전체', '돌잔치 전통', '돌잔치 현대', '생신연', '소품·옵션'];

export const subCategories = {
  '돌잔치 전통': ['전체', '베이직', '스탠다드', '프리미엄'],
  '돌잔치 현대': ['전체', '베이직', '스탠다드'],
  '생신연': ['전체', '베이직', '스탠다드', '프리미엄'],
};