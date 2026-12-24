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
const PORTRAIT: [number, number] = [1086, 1448]
/** 비교하는 세 장 뒤에 가까이서 찍은 한 장을 붙인다. */
const workPhotos = (place: string) => [
  ...stages(place),
  { label: '가까이', image: photo(`${place}-detail`, PORTRAIT) },
]

export const content: SiteContent = {
  company: {
    name: 'HALFLIGHT',
    phone: '010-0000-0000',
    email: 'hello@example.com',
    owner: '홍길동',
    businessNumber: '000-00-00000',
    license: '실내건축공사업 등록 제0000-00-00호',
    address: '서울특별시 ○○구 ○○로 00, 1층',
    hours: '평일 10:00 – 18:00',
    area: '서울 · 경기 · 인천',
  },
  hero: {
    title: 'HALFLIGHT',
    body: '도면 한 장에서 시작해 첫 불이 켜지는 저녁까지, 작은 가게의 공간을 그리고 짓습니다.',
    stages: stages('front', [1672, 941]),
  },
  steps: [
    {
      title: '현장 재기',
      body: '가게에 가서 벽과 기둥, 창, 배관 자리를 하나씩 잽니다. 어떤 장사를 하실지, 꼭 두고 싶은 것이 무엇인지도 그 자리에서 듣습니다.',
      ready: '가게 주소, 들어갈 수 있는 시간',
      image: photo('steps-measure', PORTRAIT),
    },
    {
      title: '도면과 자재',
      body: '잰 치수로 도면을 그리고, 돌과 나무, 타일을 직접 만져 보며 고릅니다. 공사를 시작하기 전에 완성된 모습을 도면으로 맞춥니다.',
      ready: '마음에 드는 가게 사진',
      image: photo('steps-draw', PORTRAIT),
    },
    {
      title: '견적과 계약',
      body: '도면에 그린 만큼 항목을 나눠 견적서를 드립니다. 무엇에 얼마가 드는지 함께 읽고, 뺄 것과 더할 것을 정한 뒤에 계약합니다.',
      ready: '임대차 계약서의 공사 조건',
      image: photo('steps-quote', PORTRAIT),
    },
    {
      title: '공사',
      body: '도면대로 짓습니다. 벽을 막기 전, 타일을 붙이기 전처럼 되돌리기 어려운 때마다 사진을 보내고 확인받습니다.',
      ready: '',
      image: photo('steps-build', PORTRAIT),
    },
    {
      title: '확인하고 넘기기',
      body: '불을 켜고 문을 여닫으며 도면과 하나씩 맞춰 봅니다. 고칠 곳을 적어 마저 손본 뒤에 열쇠를 돌려드립니다.',
      ready: '',
      image: photo('steps-handover', PORTRAIT),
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
    title: '어떤 공간을 그리고 계세요?',
    body: '업종만 골라 주셔도 이야기를 시작할 수 있어요.',
  },
}

/** 보이는 순서대로 적는다. id 는 주소가 된다: /works/cafe */
export const works: (WorkInput & { id: string })[] = [
  {
    id: 'cafe',
    title: 'Slow Counter',
    area: '서울 마포구',
    space: '카페',
    size: 18,
    summary:
      '돌로 만든 긴 카운터 하나를 먼저 놓았습니다. 창가에는 깊은 자리를 붙이고, 늦은 오후의 빛이 바닥까지 닿게 가운데를 비웠습니다.',
    tasks: ['트래버틴 카운터', '월넛 창가 자리', '벽과 기둥 미장', '바닥 마이크로 시멘트', '조명과 전기'],
    photos: workPhotos('cafe'),
    published: true,
  },
  {
    id: 'restaurant',
    title: 'Open Kitchen',
    area: '경기 부천시',
    space: '식당',
    size: 24,
    summary:
      '주방을 막지 않고 긴 나무 카운터로만 나눴습니다. 옮길 수 없는 기둥 두 개는 올리브색 타일로 감싸 가게의 얼굴로 삼았습니다.',
    tasks: ['열린 주방과 카운터', '기둥 타일', '배기 후드', '벽 미장', '전기와 배관'],
    photos: workPhotos('restaurant'),
    published: true,
  },
  {
    id: 'salon',
    title: 'Three Mirrors',
    area: '인천 부평구',
    space: '미용실',
    size: 15,
    summary:
      '거울 세 개를 한쪽 벽에 나란히 세우고 샴푸실은 벽 뒤로 돌렸습니다. 커튼을 지난 빛이 거울까지 부드럽게 닿습니다.',
    tasks: ['샴푸실 벽과 배관', '거울과 돌 선반', '벽 미장', '바닥 마감', '린넨 커튼'],
    photos: workPhotos('salon'),
    published: true,
  },
  {
    id: 'office',
    title: 'Long Table',
    area: '서울 성동구',
    space: '사무실',
    size: 32,
    summary:
      '긴 책상 하나에 모두가 함께 앉습니다. 창가의 콘크리트 기둥은 그대로 두고, 회의실만 얇은 철과 유리로 나눴습니다.',
    tasks: ['유리 회의실', '월넛 책상', '카펫 타일', '벽 미장', '조명과 콘센트'],
    photos: workPhotos('office'),
    published: true,
  },
  {
    id: 'boutique',
    title: 'Linen Room',
    area: '서울 은평구',
    space: '옷가게',
    size: 12,
    summary:
      '얇은 철제 행거와 낮은 돌 진열대만 남겼습니다. 옷이 적게 걸릴수록 천의 결이 잘 보입니다.',
    tasks: ['벽 석회 마감', '철제 행거', '돌 진열대', '헤링본 마루', '탈의실 커튼'],
    photos: workPhotos('boutique'),
    published: true,
  },
]
