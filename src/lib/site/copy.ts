/**
 * 업종마다 달라지는 낱말. 다른 업종으로 만들 때 이 파일과 `src/lib/sample-site/content.ts` 를 바꾼다.
 * 업체 정보, 작업, 상담에서 고르는 답처럼 관리자에서 고치는 내용은 여기에 두지 않는다.
 */
export const siteCopy = {
  /** 메뉴와 큰 제목. 영어는 여기와 이름에만 쓴다. */
  nav: { works: 'Works', process: 'Process', contact: 'Contact' },
  /** 단추, 탭 이름, 관리자에 쓰는 우리말. */
  label: { works: '시공 사례', process: '진행 순서', contact: '상담 신청' },
  /** 한 자리에서 찍은 사진의 단계. 이 순서대로 밀어 보며 비교한다. */
  stages: ['도면', '공사 중', '완성'],
  work: {
    size: '평수',
    sizeUnit: '평',
    tasks: '시공 범위',
  },
  form: {
    area: { label: '현장 위치', placeholder: '예: 서울 마포구' },
    space: { label: '업종', name: '업종' },
    size: { label: '공사할 공간의 평수', unknown: '모름', custom: '직접 입력' },
    condition: { label: '현장 상태', name: '현장 상태' },
    timing: { label: '희망 공사 시기', name: '희망 공사 시기' },
    note: { label: '희망 공사 내용', placeholder: '예: 주방 확장, 간판 교체' },
    photos: { label: '현장 사진', hint: '최대 5장' },
    phone: { label: '연락처', placeholder: '010-0000-0000' },
    work: { label: '참고할 시공 사례' },
  },
  /** 가격은 화면에 적지 않는다. */
  price: '현장 확인 후 견적을 안내합니다.',
  /** 개인정보 동의 문구. 실제로 쓰기 전에 업체의 보관 기간에 맞게 고친다. */
  consent: {
    label: '개인정보 수집·이용에 동의합니다',
    rows: [
      ['수집 항목', '연락처, 현장 위치와 정보, 현장 사진'],
      ['이용 목적', '상담과 현장 방문 일정 안내'],
      ['보관 기간', '상담 종료 후 1년까지'],
    ],
    note: '동의를 거부할 수 있습니다. 동의하지 않으면 전화로 문의해 주세요.',
  },
} as const
