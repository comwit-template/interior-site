/**
 * 업종마다 달라지는 낱말. 다른 업종으로 만들 때 이 파일과 `src/lib/sample-site/content.ts` 를 바꾼다.
 * 업체 정보, 작업, 상담에서 고르는 답처럼 관리자에서 고치는 내용은 여기에 두지 않는다.
 */
export const siteCopy = {
  /** 메뉴와 큰 제목. 영어는 여기와 이름에만 쓴다. */
  nav: { works: 'Works', process: 'Process', contact: 'Contact' },
  /** 단추, 탭 이름, 관리자에 쓰는 우리말. */
  label: { works: '작업', process: '진행 순서', contact: '상담 신청' },
  /** 한 자리에서 찍은 사진의 단계. 이 순서대로 밀어 보며 비교한다. */
  stages: ['도면', '공사 중', '완성'],
  work: {
    size: '평수',
    sizeUnit: '평',
    tasks: '공사한 것',
  },
  form: {
    area: { label: '가게 위치', placeholder: '예: 서울 마포구' },
    space: { label: '어떤 공간인가요?', name: '업종' },
    size: { label: '몇 평인가요?', unknown: '잘 모르겠어요', custom: '직접 적기' },
    condition: { label: '지금 어떤 상태인가요?', name: '지금 상태' },
    timing: { label: '언제 공사하고 싶으세요?', name: '희망 시기' },
    note: { label: '더 알려 주실 것', placeholder: '예: 주방을 넓히고 싶어요. 간판도 바꾸고 싶어요.' },
    photos: { label: '가게 사진', hint: '있으면 상담이 빨라져요. 5장까지 올릴 수 있어요.' },
    phone: { label: '연락처', placeholder: '010-0000-0000' },
    work: { label: '마음에 든 작업' },
  },
  /** 가격은 화면에 적지 않는다. */
  price: '금액은 현장을 보고 정해요.',
  /** 개인정보 동의 문구. 실제로 쓰기 전에 업체의 보관 기간에 맞게 고친다. */
  consent: {
    label: '개인정보 수집과 이용에 동의합니다',
    rows: [
      ['모으는 정보', '연락처, 가게 위치와 정보, 가게 사진'],
      ['쓰는 곳', '상담과 현장 방문 일정 안내'],
      ['보관 기간', '상담을 마친 뒤 1년까지'],
    ],
    note: '동의하지 않으셔도 됩니다. 그때는 전화로 문의해 주세요.',
  },
} as const
