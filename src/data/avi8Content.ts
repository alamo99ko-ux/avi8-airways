export type Language = 'ko' | 'en';

/**
 * 상담신청링크 (구글폼 URL 연결 위치)
 * 아래 따옴표 안에 실제 구글폼 URL을 입력하시면 상담신청링크 버튼이 해당 URL로 바로 연결됩니다.
 */
export const GOOGLE_FORM_URL = 'https://forms.gle/tPdMymNyHEJ1vbyQ6';

export const HERO_IMAGE = '/src/assets/images/hero_avi8_airbus_1796021533273.jpg';
export const A320_IMAGE = '/src/assets/images/fleet_a320_passenger_1796021533850.jpg';
export const A321_IMAGE = '/src/assets/images/fleet_a321_freighter_1796021534675.jpg';
export const FFS_IMAGE = '/src/assets/images/ffs_simulator_cockpit_1796021535291.jpg';

export interface Counselor {
  id: string;
  nameKo: string;
  nameEn: string;
  roleKo: string;
  roleEn: string;
  phoneDisplay: string;
  phoneRaw: string;
  smsBodyKo: string;
  smsBodyEn: string;
}

export const COUNSELORS: Counselor[] = [
  {
    id: 'cindy',
    nameKo: '신디 (Cindy)',
    nameEn: 'Cindy',
    roleKo: '부기장 입사·훈련 상담 담당',
    roleEn: 'First Officer Recruitment & Training Advisor',
    phoneDisplay: '010-2703-7112',
    phoneRaw: '01027037112',
    smsBodyKo:
      '익명 또는 닉네임 :\n휴대번호:\n이메일주소:\nCPL 취득년도 :\n총비행시간 :\n메시지 남겨주시면 상담일자를 안내드리겠습니다.\n개인정보수집및활용에 동의합니다',
    smsBodyEn:
      'Anonymous or Nickname :\nMobile Number:\nEmail Address:\nCPL Issue Year :\nTotal Flight Hours :\nPlease leave a message and we will guide you on your consultation date.\nI consent to the collection and use of personal information.',
  },
  {
    id: 'harrison',
    nameKo: '해리슨 (Harrison)',
    nameEn: 'Harrison',
    roleKo: '운항·기종전환(A320) 상담 담당',
    roleEn: 'Flight Operations & Type Rating Advisor',
    phoneDisplay: '010-3962-7856',
    phoneRaw: '01039627856',
    smsBodyKo:
      '익명 또는 닉네임 :\n휴대번호:\n이메일주소:\nCPL 취득년도 :\n총비행시간 :\n메시지 남겨주시면 상담일자를 안내드리겠습니다.\n개인정보수집및활용에 동의합니다',
    smsBodyEn:
      'Anonymous or Nickname :\nMobile Number:\nEmail Address:\nCPL Issue Year :\nTotal Flight Hours :\nPlease leave a message and we will guide you on your consultation date.\nI consent to the collection and use of personal information.',
  },
];

export interface FleetItem {
  id: string;
  category: 'passenger' | 'cargo' | 'expansion';
  phaseKo: string;
  phaseEn: string;
  aircraft: string;
  countKo: string;
  countEn: string;
  timingKo: string;
  timingEn: string;
  roleKo: string;
  roleEn: string;
  detailKo: string;
  detailEn: string;
  image?: string;
}

export const FLEET_DATA: FleetItem[] = [
  {
    id: 'a320',
    category: 'passenger',
    phaseKo: '초기 도입',
    phaseEn: 'Initial Fleet',
    aircraft: 'Airbus A320-200',
    countKo: '3대',
    countEn: '3 Aircraft',
    timingKo: '2027년 5월 상업운항 목표 (12월 즉시 훈련시작 가능)',
    timingEn: 'Target May 2027 Commercial Launch (Immediate Dec Training Start)',
    roleKo: '여객 정기편·차터 및 벨리 카고(Belly Cargo)',
    roleEn: 'Scheduled Passenger, Charter & Belly Cargo',
    detailKo:
      '동남아 핵심 거점 노선 및 ACMI 여객 운항의 주력 기종으로, 부기장 500시간 라인 트레이닝 및 초기 운항 투입의 중심 기재입니다.',
    detailEn:
      'Core narrowbody workhorse for Southeast Asian scheduled/charter passenger operations and primary line training sectors up to 500 flight hours.',
    image: A320_IMAGE,
  },
  {
    id: 'a321p2f',
    category: 'cargo',
    phaseKo: '초기 도입',
    phaseEn: 'Initial Fleet',
    aircraft: 'Airbus A321-200P2F',
    countKo: '2대',
    countEn: '2 Aircraft',
    timingKo: '2027년 5월 상업운항 목표 (초기 5대 구성)',
    timingEn: 'Target May 2027 Commercial Launch (Initial 5-Jet Fleet)',
    roleKo: '전용 화물기 (Dedicated Freighter)',
    roleEn: 'Dedicated Narrowbody Freighter',
    detailKo:
      'A320 패밀리 조종실 공통성(Commonality)을 기반으로 여객과 화물 운항을 아우르며, EAS Group·Chapman Freeborn 협력 화물 수요에 투입됩니다.',
    detailEn:
      'Shares Airbus A320 flight deck commonality while expanding pilot operational versatility across regional express freight and ACMI cargo contracts.',
    image: A321_IMAGE,
  },
  {
    id: 'a330f',
    category: 'expansion',
    phaseKo: '추가 도입 추진',
    phaseEn: 'Expansion Pipeline',
    aircraft: 'Airbus A330P2F / A330F',
    countKo: '도입 추진 중',
    countEn: 'In Acquisition Talks',
    timingKo: '2026.10.29 Serene Air MOU 체결 후 중장거리 단계 도입',
    timingEn: 'Post-Oct 2026 Serene Air MOU · Medium/Long-Haul Phase',
    roleKo: '중장거리 전용 화물 운송 (Widebody Cargo)',
    roleEn: 'Medium & Long-Haul Widebody Cargo',
    detailKo:
      '한국·일본·중국·인도·호주·중동 등 중장거리 네트워크 확장을 위한 광동체 화물기 도입을 추진 중으로, 향후 상위 기종 전환(Widebody Upgrade) 비전을 제공합니다.',
    detailEn:
      'Planned widebody freighter platform enabling routes to Korea, Japan, India, Australia, and the Middle East—offering clear long-term upgrade pathways.',
  },
];

export interface RouteNode {
  code: string;
  cityKo: string;
  cityEn: string;
  countryKo: string;
  countryEn: string;
  type: 'hub' | 'official' | 'expansion';
  x: number;
  y: number;
  noteKo: string;
  noteEn: string;
}

export const ROUTE_NODES: RouteNode[] = [
  {
    code: 'KTI',
    cityKo: '프놈펜 (Main Base)',
    cityEn: 'Phnom Penh (Main Base)',
    countryKo: '캄보디아',
    countryEn: 'Cambodia',
    type: 'hub',
    x: 430,
    y: 295,
    noteKo: '테초 국제공항(KTI) 메인 허브 · 초기 운항 및 A320/A321P2F 기지',
    noteEn: 'Techo International Airport (KTI) Main Base for initial passenger & cargo fleet',
  },
  {
    code: 'SGN',
    cityKo: '호치민 (Secondary Base)',
    cityEn: 'Ho Chi Minh City (Secondary Base)',
    countryKo: '베트남',
    countryEn: 'Vietnam',
    type: 'hub',
    x: 465,
    y: 308,
    noteKo: '베트남 세컨더리 베이스 · EAS Group 화물 GSA 거점 연계',
    noteEn: 'Secondary operational base in Vietnam linked with EAS Group cargo GSA',
  },
  {
    code: 'BKK',
    cityKo: '방콕',
    cityEn: 'Bangkok',
    countryKo: '태국',
    countryEn: 'Thailand',
    type: 'official',
    x: 382,
    y: 274,
    noteKo: '동남아 핵심 여객·벨리카고 고수요 간선',
    noteEn: 'High-frequency regional passenger and belly-cargo corridor',
  },
  {
    code: 'HKT',
    cityKo: '푸켓',
    cityEn: 'Phuket',
    countryKo: '태국',
    countryEn: 'Thailand',
    type: 'official',
    x: 365,
    y: 332,
    noteKo: '계절성 차터 및 레저 여객 운항 노선',
    noteEn: 'Seasonal leisure charter and ACMI passenger demand route',
  },
  {
    code: 'HAN',
    cityKo: '하노이',
    cityEn: 'Hanoi',
    countryKo: '베트남',
    countryEn: 'Vietnam',
    type: 'official',
    x: 438,
    y: 205,
    noteKo: '북부 베트남 화물·여객 연계 노선',
    noteEn: 'Northern Vietnam commercial and express freight sector',
  },
  {
    code: 'SIN',
    cityKo: '싱가포르',
    cityEn: 'Singapore',
    countryKo: '싱가포르',
    countryEn: 'Singapore',
    type: 'official',
    x: 428,
    y: 392,
    noteKo: '글로벌 물류·ACMI 파트너십 중심 허브 연계',
    noteEn: 'Strategic financial, MRO, and regional air-freight hub link',
  },
  {
    code: 'KUL',
    cityKo: '쿠알라룸푸르',
    cityEn: 'Kuala Lumpur',
    countryKo: '말레이시아',
    countryEn: 'Malaysia',
    type: 'official',
    x: 405,
    y: 372,
    noteKo: '말레이시아 주요 상용·화물 연결 노선',
    noteEn: 'Major ASEAN commercial and regional cargo connection',
  },
  {
    code: 'CGK',
    cityKo: '자카르타',
    cityEn: 'Jakarta',
    countryKo: '인도네시아',
    countryEn: 'Indonesia',
    type: 'official',
    x: 462,
    y: 446,
    noteKo: '인도네시아 수도권 대용량 여객·화물 노선',
    noteEn: 'High-density Indonesian passenger and freighter corridor',
  },
  {
    code: 'DPS',
    cityKo: '발리',
    cityEn: 'Bali',
    countryKo: '인도네시아',
    countryEn: 'Indonesia',
    type: 'official',
    x: 525,
    y: 454,
    noteKo: '동남아 대표 전세기·차터 휴양 노선',
    noteEn: 'Key Southeast Asian charter and holiday capacity market',
  },
  {
    code: 'MNL',
    cityKo: '마닐라',
    cityEn: 'Manila',
    countryKo: '필리핀',
    countryEn: 'Philippines',
    type: 'official',
    x: 575,
    y: 270,
    noteKo: '동남아 도서권 여객·화물 네트워크 노선',
    noteEn: 'Archipelagic commercial passenger and air-cargo link',
  },
  {
    code: 'HKG',
    cityKo: '홍콩',
    cityEn: 'Hong Kong',
    countryKo: '홍콩',
    countryEn: 'Hong Kong',
    type: 'official',
    x: 512,
    y: 194,
    noteKo: '아시아 핵심 항공화물 환적 거점 연결',
    noteEn: 'Premier Asian international air-freight transshipment hub',
  },
  {
    code: 'CAN',
    cityKo: '광저우',
    cityEn: 'Guangzhou',
    countryKo: '중국',
    countryEn: 'China',
    type: 'official',
    x: 494,
    y: 176,
    noteKo: '중국 남부 제조·전자상거래 화물 중심 노선',
    noteEn: 'Southern China e-commerce and manufacturing cargo gateway',
  },
  {
    code: 'TPE',
    cityKo: '타이베이',
    cityEn: 'Taipei',
    countryKo: '대만',
    countryEn: 'Taiwan',
    type: 'official',
    x: 578,
    y: 176,
    noteKo: '동아시아 반도체·특송 화물 및 여객 노선',
    noteEn: 'East Asian high-tech freight and regional passenger sector',
  },
  {
    code: 'KOR',
    cityKo: '대한민국',
    cityEn: 'South Korea',
    countryKo: '동북아 확장',
    countryEn: 'Northeast Asia Expansion',
    type: 'expansion',
    x: 622,
    y: 102,
    noteKo: 'CAPA 보도 확장 시장 · 한국발 여객 차터 및 화물 네트워크',
    noteEn: 'CAPA-reported expansion market for Korea passenger charter & cargo',
  },
  {
    code: 'JPN',
    cityKo: '일본',
    cityEn: 'Japan',
    countryKo: '동북아 확장',
    countryEn: 'Northeast Asia Expansion',
    type: 'expansion',
    x: 690,
    y: 112,
    noteKo: 'CAPA 보도 확장 시장 · 일본 주요 공항 화물·ACMI 진출 계획',
    noteEn: 'CAPA-reported expansion market targeting Japanese cargo & ACMI demand',
  },
  {
    code: 'CHN',
    cityKo: '중국 전역',
    cityEn: 'Mainland China',
    countryKo: '동아시아 확장',
    countryEn: 'East Asia Expansion',
    type: 'expansion',
    x: 482,
    y: 118,
    noteKo: 'CAPA 보도 확장 시장 · 광저우 외 중국 주요 화물 거점 확대',
    noteEn: 'CAPA-reported network growth beyond Guangzhou into major Chinese hubs',
  },
  {
    code: 'IND',
    cityKo: '인도',
    cityEn: 'India',
    countryKo: '남아시아 확장',
    countryEn: 'South Asia Expansion',
    type: 'expansion',
    x: 205,
    y: 222,
    noteKo: 'CAPA 보도 확장 시장 · 급성장하는 인도-동남아 항공화물·여객 시장',
    noteEn: 'CAPA-reported high-growth South Asia passenger & freight corridor',
  },
  {
    code: 'AUS',
    cityKo: '호주',
    cityEn: 'Australia',
    countryKo: '오세아니아 확장',
    countryEn: 'Oceania Expansion',
    type: 'expansion',
    x: 655,
    y: 486,
    noteKo: 'CAPA 보도 확장 시장 · A330F 도입과 연계한 중장거리 화물 시장',
    noteEn: 'CAPA-reported long-haul market aligned with future A330F operations',
  },
  {
    code: 'MEA',
    cityKo: '중동 지역',
    cityEn: 'Middle East',
    countryKo: '중동 확장',
    countryEn: 'Middle East Expansion',
    type: 'expansion',
    x: 78,
    y: 204,
    noteKo: 'CAPA 보도 확장 시장 · 중동 ACMI 및 장거리 차터 화물 네트워크',
    noteEn: 'CAPA-reported ACMI wet-lease and long-haul charter expansion zone',
  },
];

export interface MilestoneItem {
  date: string;
  titleKo: string;
  titleEn: string;
  descKo: string;
  descEn: string;
}

export const MILESTONES: MilestoneItem[] = [
  {
    date: '2026.08.04',
    titleKo: '항공사 설립 및 운항 계획 공식 발표',
    titleEn: 'Official Airline Launch & Operations Announcement',
    descKo: '프놈펜(KTI)·호치민(SGN) 기반 동남아 ACMI·차터 항공사 출범 공식화',
    descEn: 'Formal launch of Southeast Asian ACMI & charter carrier based in KTI and SGN.',
  },
  {
    date: '2026.09.03',
    titleKo: '초기 항공기 5대 도입 계획 발표',
    titleEn: 'Initial 5-Aircraft Fleet Plan Confirmed',
    descKo: 'Airbus A320-200(3대) 및 A321-200P2F(2대) 초기 기단 구성 확정',
    descEn: 'Confirmed initial 5-jet fleet of 3× Airbus A320-200 and 2× A321-200P2F.',
  },
  {
    date: '2026.10.29',
    titleKo: 'Serene Air와 A330 매입·리스 및 화물기 개조 MOU 체결',
    titleEn: 'A330 Acquisition & Freighter Conversion MOU with Serene Air',
    descKo: '중장거리 화물 노선 확대를 위한 A330P2F/A330F 도입 협력 착수',
    descEn: 'Strategic MOU covering A330 purchase, lease, and widebody freighter conversion.',
  },
  {
    date: '2026.11.16',
    titleKo: 'EAS Group과 베트남·캄보디아 화물 판매 GSA 계약 체결',
    titleEn: 'Cargo GSA Agreement Signed with EAS Group',
    descKo: '핵심 거점인 캄보디아·베트남 항공화물 상용 물량 확보 기반 구축',
    descEn: 'Secured dedicated cargo sales representation across Cambodia and Vietnam.',
  },
  {
    date: '2026.11',
    titleKo: '글로벌 항공기 차터 전문기업 Chapman Freeborn과 협력 발표',
    titleEn: 'Global Charter Partnership with Chapman Freeborn',
    descKo: '글로벌 여객·화물 차터 및 ACMI 운항 네트워크 확대 파트너십 체결',
    descEn: 'Commercial charter and ACMI network partnership with global broker Chapman Freeborn.',
  },
  {
    date: '2026.12',
    titleKo: '12월 즉시 훈련시작 가능 (부기장 기종전환 과정)',
    titleEn: 'Immediate Training Start Available in December',
    descKo: '선발 인원 04명 대상 A320 기종한정 및 500시간 라인 트레이닝 여정 시작',
    descEn: 'Cohort of 04 Non-Type-Rated pilots begins A320 Type Rating & 500-hr pathway.',
  },
];

export const COPY = {
  ko: {
    brand: 'AVi8 Airways',
    nav: {
      briefing: '부기장 모집',
      fleet: '보유 기종',
      routes: '운항 노선',
      training: '훈련·처우',
      apply: '상담 신청',
    },
    langToggleLabel: '언어 선택',
    koBtn: '한국어',
    enBtn: 'ENGLISH (영문 보기)',
    hero: {
      kicker: '부기장(First Officer) 인재 모집 · 12월 즉시 훈련시작 가능',
      title: 'AVi8 Airways의 첫 윙을 달고 함께 비행할 부기장님을 모십니다',
      subtitle:
        '캄보디아 프놈펜(KTI)과 베트남 호치민(SGN)을 거점으로 2027년 5월 상업운항을 개시하는 AVi8 Airways에서, Airbus A320 기종면허(Type Rating) 취득부터 500비행시간 라인 트레이닝까지 체계적으로 성장할 부기장 후보생을 모집합니다.',
      primaryCta: '상담 신청하기',
      secondaryCta: '훈련·처우 조건 확인',
      imageCaption: 'Main Base: 캄보디아 프놈펜 테초 국제공항(KTI) · Airbus A320-200 / A321-200P2F',
    },
    kpis: [
      { label: '모집 대상 · 인원', value: '04명', sub: 'Non-Type-Rated 부기장 후보' },
      { label: '교육훈련 일정', value: '12월 즉시 시작', sub: 'Type Rating → 500시간 라인훈련' },
      { label: '상업운항 개시 목표', value: '2027.05', sub: '프놈펜(KTI) · 호치민(SGN) 거점' },
      { label: '초기 도입 기단', value: '총 5대 + A330F', sub: 'A320 3대 · A321P2F 2대 · 광동체 추진' },
    ],
    career: {
      eyebrow: '01. 부기장 입사 안내 및 항공사 소개',
      title: '왜 지금 AVi8 Airways 부기장으로 합류해야 하는가',
      lead:
        'AVi8 Airways는 동남아 여객 정기편, 여객·화물 Charter, 그리고 ACMI 운항을 수행하는 차세대 항공운송 사업자입니다. 창립 초기 5대의 Airbus 협동체와 추진 중인 A330F 광동체 프로젝트에 맞추어, 항공사 성장의 시작을 함께할 1기 부기장단을 선발합니다.',
      highlights: [
        {
          title: '체계적인 Airbus 커리어 트랙',
          desc: 'A320-200 여객기와 A321-200P2F 화물기의 조종실 공통성을 바탕으로 다양한 운항 경험을 쌓고, 향후 A330F 중장거리 기종 전환 기회까지 열려 있습니다.',
        },
        {
          title: '500비행시간 라인 트레이닝 연계',
          desc: '단순 면허 취득에 그치지 않고, 실제 항공사 운항 노선에 투입되어 500비행시간까지 완성하는 실무 중심의 라인 트레이닝 프로세스를 제공합니다.',
        },
        {
          title: '급여 처우 · 항공사 일반 기준 적용',
          desc: '급여 및 처우는 항공사 일반 기준을 적용하며, 세부 조건은 서류 확인 후 별도 상담을 통해 상세히 안내해 드립니다.',
        },
      ],
      milestonesTitle: '최근 주요 사업 진행 현황 (2026.11.29 기준)',
    },
    fleet: {
      eyebrow: '02. 보유·도입 예정 기종 및 도입 시기',
      title: '초기 5대 Airbus 기단 및 중장거리 화물기 확장 계획',
      subtitle:
        '2027년 5월 상업운항 개시 시점에 맞추어 초기 5대(A320-200 3대, A321-200P2F 2대)를 도입하며, Serene Air와의 MOU를 통해 A330P2F 중장거리 화물기 추가 도입을 추진하고 있습니다.',
      filters: {
        all: '전체 기종 (3)',
        passenger: '여객기 (A320)',
        cargo: '화물기 (A321P2F · A330F)',
      },
      tableHeaders: ['구분', '기종', '대수', '도입·운항 목표 시기', '주요 용도'],
    },
    routes: {
      eyebrow: '03. 주요 운항 노선 및 확장 네트워크',
      title: '프놈펜(KTI)·호치민(SGN) 중심 아시아·태평양 노선망',
      subtitle:
        '프놈펜(KTI) 출발 기준 공식 홈페이지 공개 12개 주요 노선과 CAPA 항공 전문 매체를 통해 발표된 6개 중장거리 확장 시장을 한눈에 확인하세요.',
      tabOfficial: '공식 공개 노선 (KTI 출발 12개)',
      tabExpansion: 'CAPA 보도 추가 확장 시장 (6개)',
      hubLabel: '운항 거점 (Base)',
      officialLabel: '공식 운항 가능 노선',
      expansionLabel: '추가 진출 예정 시장',
      selectHint: '지도의 공항 코드 또는 아래 노선 카드를 클릭하면 세부 운항 정보를 볼 수 있습니다.',
    },
    simulator: {
      eyebrow: '04. FFS 시뮬레이터 훈련센터 및 교육 과정',
      title: 'Airbus A320 Level-D FFS 기반 정밀 기종전환 훈련',
      subtitle:
        'AVi8 Airways 부기장 교육 프로그램은 캄보디아 프놈펜 내 CAE Level-D Airbus A320 Full Flight Simulator(FFS) 인프라 및 동남아 인증 지역 훈련센터 네트워크와 연계하여 EASA·SSCA 기준에 부합하는 고밀도 시뮬레이터 훈련을 수행합니다.',
      imageCaption: 'Airbus A320 Level-D Full Flight Simulator (FFS) 야간 계기접근(ILS) 훈련 환경',
      stages: [
        {
          step: '01. 지상학 및 CBT 과정',
          meta: 'Ground School · Systems & SOP',
          desc: 'Airbus A320 항공기 시스템, 성능 계산, 비행관리장치(FMGS), 회사 표준운항절차(SOP) 및 A321P2F 화물기 차이점 교육을 이수합니다.',
        },
        {
          step: '02. Level-D FFS 시뮬레이터 훈련',
          meta: 'Full Flight Simulator · LOFT & Skill Test',
          desc: '실제 조종실과 100% 동일한 6축 모션 Level-D FFS에서 정상/비정상 절차, 계기접근, 윈드시어/엔진고장 대응 및 기종한정 실기평가를 완료합니다.',
        },
        {
          step: '03. 비자·면장 전환 및 500시간 라인 훈련',
          meta: 'Line Training · Up to 500 Flight Hours',
          desc: '취업비자 및 현지 면장 인증(Validation) 절차를 포함해 실제 상용 노선에 탑승하여 500비행시간 라인 트레이닝을 완수합니다.',
        },
      ],
    },
    fees: {
      eyebrow: '05. 교육훈련 및 처우 기준 안내',
      title: '교육훈련 방식 및 급여·처우 안내',
      noticeHeadline:
        '최초 기종면허 취득 교육훈련비와 500비행시간까지의 교육훈련비는 본인 부담이며, 분할납부가 가능합니다.',
      noticeSub:
        '세부 교육훈련비 및 분할납부 일정은 상담 신청자에 한하여 개별적으로 상세히 안내해 드립니다.',
      cards: [
        {
          label: '훈련 개시 및 인원',
          value: '12월 즉시 훈련시작 가능',
          note: '선발 인원 04명 (Non-Type-Rated 부기장 후보) · A320 Type Rating 및 500시간 라인 트레이닝 연계',
        },
        {
          label: '교육훈련비 납부 방식',
          value: '본인 부담 · 분할납부 가능',
          note: '세부 비용 및 분할납부 일정은 아래 상담 신청자를 대상으로 별도 개별 안내드립니다.',
        },
        {
          label: '급여 및 처우 조건',
          value: '항공사 일반 기준 적용',
          note: '급여 및 복리후생 등 상세 처우 조건은 별도 상담 시 안내해 드립니다.',
        },
      ],
    },
    apply: {
      eyebrow: '06. 문자 상담 · 응시조건 · 상담신청링크',
      title: '부기장 입사·훈련 상담 바로 신청하기',
      subtitle:
        '지원 자격, 12월 즉시 훈련시작 일정, 교육훈련비 분할납부 및 급여·처우 세부 사항은 담당자에게 문자로 문의하시거나 아래 상담신청링크를 통해 접수해 주세요.',
      smsSectionTitle: '담당자 휴대폰 문자 상담',
      smsBtn: '문자메시지 보내기',
      copyBtn: '번호 복사',
      copiedBtn: '복사됨',
      eligibilityTitle: '부기장 응시조건',
      eligibilityItems: [
        'CPL, IFR, Multi-Engine 소지자',
        'ICAO 영어 Level 4 (운항시작전까지)',
        '항공신체검사 1종 (기종훈련시작전까지)',
        '해외여행결격사유 없는자',
      ],
      formLinkLabel: '상담신청링크',
      formLinkBtn: '상담신청링크',
    },
    footer: {
      rights: '© 2026 AVi8 Airways Recruitment Briefing. All rights reserved.',
      author: '작성자: SEBA Academy',
      refSite: '참고 공식 사이트: avi8airways.com',
    },
    sidebar: {
      top: '맨 처음',
      bottom: '맨 끝',
      tabs: [
        { id: 'home', label: '모집 핵심' },
        { id: 'career', label: '항공사 소개' },
        { id: 'fleet', label: '보유 기종' },
        { id: 'routes', label: '운항 노선' },
        { id: 'simulator', label: 'FFS 훈련' },
        { id: 'fees', label: '훈련·처우' },
        { id: 'apply', label: '상담 신청' },
      ],
    },
  },
  en: {
    brand: 'AVi8 Airways',
    nav: {
      briefing: 'First Officer',
      fleet: 'Fleet',
      routes: 'Routes',
      training: 'Training & Terms',
      apply: 'Apply Now',
    },
    langToggleLabel: 'Language',
    koBtn: '한국어 (Korean)',
    enBtn: 'ENGLISH',
    hero: {
      kicker: 'First Officer Recruitment · Immediate Training Start Available in December',
      title: 'Join AVi8 Airways as a First Officer and Build Your Airbus Career',
      subtitle:
        'Preparing for commercial launch in May 2027 from Phnom Penh (KTI) and Ho Chi Minh City (SGN), AVi8 Airways is recruiting First Officer candidates for an integrated Airbus A320 Type Rating and 500-hour Line Training pathway.',
      primaryCta: 'Request Counseling',
      secondaryCta: 'View Training & Terms',
      imageCaption: 'Main Base: Phnom Penh Techo International Airport (KTI) · Airbus A320-200 / A321-200P2F',
    },
    kpis: [
      { label: 'Open Positions', value: '04 Pilots', sub: 'Non-Type-Rated First Officers' },
      { label: 'Training Schedule', value: 'Immediate Dec Start', sub: 'Type Rating → 500-Hr Line Training' },
      { label: 'Target Commercial Launch', value: 'May 2027', sub: 'Phnom Penh (KTI) · Ho Chi Minh (SGN)' },
      { label: 'Initial Fleet Plan', value: '5 Jets + A330F', sub: '3× A320 · 2× A321P2F · A330F Planned' },
    ],
    career: {
      eyebrow: '01. First Officer Briefing & Airline Overview',
      title: 'Why Fly Your Next 500 Hours with AVi8 Airways',
      lead:
        'AVi8 Airways is a Southeast Asian scheduled passenger, charter, and ACMI operator headquartered in Phnom Penh (KTI) with a secondary base in Ho Chi Minh City (SGN). As we induct our initial 5 Airbus narrowbodies and evaluate A330 widebody freighters, we are seeking committed First Officers to grow with the airline from day one.',
      highlights: [
        {
          title: 'Airbus Narrowbody-to-Widebody Pathway',
          desc: 'Gain operational versatility across A320-200 passenger jets and A321-200P2F freighters using Airbus cockpit commonality, with long-term upgrade prospects toward planned A330F widebodies.',
        },
        {
          title: '500-Hour Structured Line Training',
          desc: 'Beyond obtaining your initial Type Rating, fly real revenue and operational sectors under seasoned line training captains all the way to 500 flight hours.',
        },
        {
          title: 'Standard Airline Compensation & Benefits',
          desc: 'Salary and employment conditions follow standard airline industry guidelines, with detailed terms covered individually during your consultation.',
        },
      ],
      milestonesTitle: 'Recent Corporate & Operational Milestones (As of Nov 29, 2026)',
    },
    fleet: {
      eyebrow: '02. Fleet Acquisition & Delivery Schedule',
      title: 'Initial 5-Aircraft Airbus Fleet & Widebody Freighter Expansion',
      subtitle:
        'Targeting May 2027 commercial operations, AVi8 Airways is introducing 3× Airbus A320-200 passenger jets and 2× Airbus A321-200P2F dedicated freighters, while advancing A330P2F widebody plans under its Oct 2026 MOU with Serene Air.',
      filters: {
        all: 'All Aircraft (3)',
        passenger: 'Passenger (A320)',
        cargo: 'Cargo (A321P2F · A330F)',
      },
      tableHeaders: ['Phase', 'Aircraft Type', 'Count', 'Target Introduction', 'Operational Role'],
    },
    routes: {
      eyebrow: '03. Route Network & Expansion Markets',
      title: 'Asia-Pacific Network Centered on Phnom Penh (KTI) & Ho Chi Minh (SGN)',
      subtitle:
        'Explore the 12 official regional routes published ex-Phnom Penh (KTI) alongside 6 long-range expansion markets reported by CAPA Aviation.',
      tabOfficial: 'Official KTI Routes (12)',
      tabExpansion: 'CAPA Expansion Markets (6)',
      hubLabel: 'Operational Base',
      officialLabel: 'Published Route',
      expansionLabel: 'Planned Expansion Market',
      selectHint: 'Click any airport node on the map or route card below to inspect corridor details.',
    },
    simulator: {
      eyebrow: '04. FFS Simulator Training Center & Curriculum',
      title: 'Level-D Airbus A320 Full Flight Simulator (FFS) Training Pipeline',
      subtitle:
        'First Officer training leverages Phnom Penh local CAE-built Airbus A320 Level-D Full Flight Simulator (FFS) capability and certified Southeast Asian regional FFS partner facilities, ensuring full EASA/SSCA operational readiness.',
      imageCaption: 'Airbus A320 Level-D Full Flight Simulator (FFS) Night ILS Approach Environment',
      stages: [
        {
          step: '01. Ground School & CBT',
          meta: 'Systems · Performance · SOP',
          desc: 'Master Airbus A320 aircraft systems, FMGS navigation, weight & balance, airline SOPs, and A321P2F freighter differences.',
        },
        {
          step: '02. Level-D FFS Type Rating',
          meta: '6-Axis Full Flight Simulator · LOFT',
          desc: 'Complete normal/abnormal flight maneuvers, precision approaches, windshear/engine-failure drills, and License Skill Test in a Level-D FFS.',
        },
        {
          step: '03. Visa, License Validation & 500-Hr Line Training',
          meta: 'Active Line Operations · To 500 Hours',
          desc: 'Includes visa and license validation administration followed by supervised line flying across the KTI/SGN network up to 500 flight hours.',
        },
      ],
    },
    fees: {
      eyebrow: '05. Training & Compensation Guidelines',
      title: 'Training Structure & Standard Airline Terms',
      noticeHeadline:
        'Initial Type Rating training fees and flight training up to 500 flight hours are self-funded by the pilot, and payment in instalments is available.',
      noticeSub:
        'Exact tuition fees and instalment schedules are provided exclusively during individual consultation.',
      cards: [
        {
          label: 'Training Start & Intake',
          value: 'Immediate Dec Start',
          note: '04 Non-Type-Rated First Officer slots · Integrated A320 Type Rating & 500-hour Line Training.',
        },
        {
          label: 'Training Tuition & Instalments',
          value: 'Self-Funded · Instalments Available',
          note: 'Specific tuition amounts and instalment terms are disclosed individually to applicants.',
        },
        {
          label: 'Compensation & Benefits',
          value: 'Standard Airline Terms',
          note: 'Salary and employment benefits follow standard airline guidelines and are discussed separately.',
        },
      ],
    },
    apply: {
      eyebrow: '06. SMS Counseling · Eligibility · Consultation Link',
      title: 'Apply or Request First Officer Counseling',
      subtitle:
        'Contact our advisors directly via SMS or submit your inquiry through the consultation application link below for training tuition, December start scheduling, and compensation details.',
      smsSectionTitle: 'Direct Mobile SMS Counseling',
      smsBtn: 'Send SMS',
      copyBtn: 'Copy Number',
      copiedBtn: 'Copied',
      eligibilityTitle: 'Eligibility Requirements',
      eligibilityItems: [
        'Holder of CPL, IFR, and Multi-Engine Rating',
        'ICAO English Level 4 (prior to flight operations)',
        'Class 1 Aviation Medical (prior to Type Rating)',
        'No disqualifications for overseas travel',
      ],
      formLinkLabel: 'Consultation Application Link',
      formLinkBtn: 'Consultation Application Link',
    },
    footer: {
      rights: '© 2026 AVi8 Airways Recruitment Briefing. All rights reserved.',
      author: 'Created by SEBA Academy',
      refSite: 'Reference Airline Site: avi8airways.com',
    },
    sidebar: {
      top: 'Top',
      bottom: 'Bottom',
      tabs: [
        { id: 'home', label: 'Briefing' },
        { id: 'career', label: 'Airline' },
        { id: 'fleet', label: 'Fleet' },
        { id: 'routes', label: 'Routes' },
        { id: 'simulator', label: 'FFS Center' },
        { id: 'fees', label: 'Training' },
        { id: 'apply', label: 'Apply' },
      ],
    },
  },
} as const;
