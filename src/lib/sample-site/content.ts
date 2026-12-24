import type { SiteContent, WorkInput } from '@/lib/site'
import type { ImageAsset } from '@/lib/image'

/**
 * 견본 내용. 연결하기 전에는 이 파일이 곧 홈페이지이고, `pnpm seed:site` 가 이 내용을 DB로 옮긴다.
 * 업체 정보와 작업은 모두 지어낸 예시이고 도면과 사진은 AI로 만들었다(docs/photos.md).
 */

/** `public/site/` 의 사진. 목록에 쓰는 작은 파일(`-s`)이 함께 있다. */
const photo = (name: string, [width, height] = [1448, 1086]): ImageAsset => ({
  url: `/site/${name}.webp`,
  width,
  height,
  thumb: `/site/${name}-s.webp`,
})
const stages = (place: string, size?: [number, number]) => [
  { label: '도면', image: photo(`${place}-plan`, size) },
  { label: '공사 중', image: photo(`${place}-during`, size) },
  { label: '완성', image: photo(`${place}-after`, size) },
]

export const content: SiteContent = {
  company: {
    name: '반듯도면',
    phone: '010-0000-0000',
    email: 'hello@example.com',
    owner: '홍길동',
    businessNumber: '000-00-00000',
    license: '실내건축공사업 등록 제0000-00-00호',
    address: '서울특별시 ○○구 ○○로 00, 1층',
    area: '서울 · 경기 · 인천',
  },
  hero: {
    headline: ['도면이', '가게가 되기까지'],
    caption: '벽돌로 새로 세운 카페 정면',
    stages: stages('front', [1672, 941]),
  },
  steps: [
    {
      title: '현장 재기',
      body: '가게에 가서 벽과 기둥, 창, 배관 자리를 하나씩 잽니다. 어떤 장사를 하실지, 꼭 두고 싶은 것이 무엇인지도 그 자리에서 듣습니다.',
      ready: '가게 주소, 들어갈 수 있는 시간',
      image: photo('steps-measure'),
    },
    {
      title: '도면과 자재',
      body: '잰 치수로 도면을 그리고, 벽돌과 나무, 타일을 직접 만져 보며 고릅니다. 공사를 시작하기 전에 완성된 모습을 도면으로 맞춥니다.',
      ready: '마음에 드는 가게 사진',
      image: photo('steps-draw'),
    },
    {
      title: '견적과 계약',
      body: '도면에 그린 만큼 항목을 나눠 견적서를 드립니다. 무엇에 얼마가 드는지 함께 읽고, 뺄 것과 더할 것을 정한 뒤에 계약합니다.',
      ready: '임대차 계약서의 공사 조건',
      image: photo('steps-quote'),
    },
    {
      title: '공사',
      body: '도면대로 짓습니다. 벽을 막기 전, 타일을 붙이기 전처럼 되돌리기 어려운 때마다 사진을 보내고 확인받습니다.',
      ready: '',
      image: photo('steps-build'),
    },
    {
      title: '확인하고 넘기기',
      body: '불을 켜고 문을 여닫으며 도면과 하나씩 맞춰 봅니다. 고칠 곳을 적어 마저 손본 뒤에 열쇠를 돌려드립니다.',
      ready: '',
      image: photo('steps-handover'),
    },
  ],
  choices: {
    spaces: ['카페', '식당', '미용실', '사무실', '옷가게'],
    conditions: ['빈 점포', '영업 중', '계약 전'],
    timings: ['되도록 빨리', '한두 달 안에', '석 달 뒤쯤', '아직 몰라요'],
    sizes: [10, 15, 20, 30, 40],
    sizeSteps: [15, 25],
  },
  contact: {
    title: '어떤 가게를 여세요?',
    body: '업종만 골라 주셔도 상담을 시작할 수 있어요.',
  },
}

/** 보이는 순서대로 적는다. id 는 주소가 된다: /works/cafe */
export const works: (WorkInput & { id: string })[] = [
  {
    id: 'cafe',
    title: '벽돌 카운터가 있는 카페',
    area: '서울 마포구',
    space: '카페',
    size: 18,
    summary:
      '문을 열면 벽돌을 쌓은 카운터가 먼저 보입니다. 창가에는 긴 의자를 붙여 가운데 기둥 옆으로 사람이 편히 지나다니게 했습니다.',
    tasks: ['벽돌 카운터', '참나무 창틀', '창가 붙박이 의자', '벽과 천장 미장', '바닥 마감과 조명'],
    photos: stages('cafe'),
    published: true,
  },
  {
    id: 'restaurant',
    title: '주방이 보이는 국숫집',
    area: '경기 부천시',
    space: '식당',
    size: 24,
    summary:
      '주방을 막지 않고 긴 나무 카운터를 놓았습니다. 옮길 수 없는 기둥 두 개는 초록 타일로 감싸 가게의 얼굴로 삼았습니다.',
    tasks: ['열린 주방과 카운터', '기둥 타일', '배기 후드', '바닥 테라조', '전기와 배관'],
    photos: stages('restaurant'),
    published: true,
  },
  {
    id: 'salon',
    title: '거울 세 개로 여는 미용실',
    area: '인천 부평구',
    space: '미용실',
    size: 15,
    summary:
      '거울 세 개를 한쪽 벽에 나란히 두고, 샴푸실은 벽 뒤로 돌렸습니다. 창에서 들어온 빛이 거울까지 닿습니다.',
    tasks: ['샴푸실 벽과 배관', '거울과 선반', '바닥 타일', '벽 미장', '조명'],
    photos: stages('salon'),
    published: true,
  },
  {
    id: 'office',
    title: '기둥을 그대로 둔 사무실',
    area: '서울 성동구',
    space: '사무실',
    size: 32,
    summary:
      '창가의 콘크리트 기둥은 그대로 두고 회의실만 유리로 나눴습니다. 가운데 긴 책상에서 열 사람이 함께 일합니다.',
    tasks: ['유리 회의실', '붙박이 수납장', '바닥 카펫 타일', '천장 도장', '조명과 콘센트'],
    photos: stages('office'),
    published: true,
  },
  {
    id: 'boutique',
    title: '옷이 먼저 보이는 옷가게',
    area: '서울 은평구',
    space: '옷가게',
    size: 12,
    summary:
      '선반을 줄이고 얇은 걸이만 남겨 옷이 먼저 보이게 했습니다. 안쪽 옷 갈아입는 자리에는 벽돌색 커튼을 달았습니다.',
    tasks: ['벽 석회 마감', '옷걸이와 진열대', '탈의실 커튼', '헤링본 마루', '조명'],
    photos: stages('boutique'),
    published: true,
  },
]
