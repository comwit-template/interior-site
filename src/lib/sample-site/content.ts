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
    license: '',
    address: '서울특별시 ○○구 ○○로 00, 1층',
    hours: '평일 10:00 – 18:00',
    area: '서울·경기·인천',
  },
  hero: {
    title: 'HALFLIGHT',
    body: '상업 공간 설계·시공',
    stages: stages('front', [1672, 941]),
  },
  steps: [
    {
      title: '현장 실측',
      body: '현장에서 벽과 기둥, 창의 치수를 재고 배관 위치를 확인합니다. 업종과 필요한 설비를 함께 파악합니다.',
      ready: '현장 주소와 방문 가능한 시간',
      image: photo('steps-measure', PORTRAIT),
    },
    {
      title: '설계와 자재 선정',
      body: '실측한 도면을 보며 가구와 설비 위치를 정합니다. 석재와 목재, 타일은 직접 재질을 확인하고 고릅니다.',
      ready: '참고할 매장 사진',
      image: photo('steps-draw', PORTRAIT),
    },
    {
      title: '견적과 계약',
      body: '도면을 기준으로 공사 항목별 견적서를 드립니다. 비용을 확인하고 시공 범위를 조정한 뒤 계약합니다.',
      ready: '임대차 계약서의 공사 조건',
      image: photo('steps-quote', PORTRAIT),
    },
    {
      title: '시공',
      body: '벽을 닫거나 타일을 붙이면 수정하기 어렵습니다. 이런 공정은 미리 현장 사진을 보내 확인을 받습니다.',
      ready: '',
      image: photo('steps-build', PORTRAIT),
    },
    {
      title: '준공 점검과 인도',
      body: '도면과 시공 결과를 대조하고 조명과 출입문을 점검합니다. 보수가 필요한 곳을 손본 뒤 열쇠를 돌려드립니다.',
      ready: '',
      image: photo('steps-handover', PORTRAIT),
    },
  ],
  choices: {
    spaces: ['카페', '식당', '미용실', '사무실', '옷가게'],
    conditions: ['빈 점포', '영업 중', '계약 전'],
    timings: ['되도록 빨리', '한두 달 안에', '석 달 뒤쯤', '미정'],
    sizes: [10, 15, 20, 30, 40],
    sizeSteps: [15, 25],
  },
  contact: {
    title: '업종별 인테리어 상담',
    body: '선택한 업종으로 상담 신청서를 엽니다.',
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
      '긴 석재 카운터 맞은편에 월넛 창가 좌석을 두고, 가운데는 주문과 이동을 위한 통로로 비웠습니다.',
    tasks: ['트래버틴 카운터', '월넛 창가 좌석', '벽과 기둥 미장', '마이크로시멘트 바닥', '조명과 전기'],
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
      '벽 대신 긴 목재 카운터로 주방과 홀을 나눴습니다. 옮길 수 없는 기둥 두 개는 올리브색 타일로 마감했습니다.',
    tasks: ['오픈 주방과 카운터', '기둥 타일', '배기 후드', '벽 미장', '전기와 배관'],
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
      '한쪽 벽에 거울 세 개를 나란히 설치했습니다. 벽 뒤로 샴푸실을 분리하고 배관을 연결했습니다.',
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
      '창가의 콘크리트 기둥은 그대로 두고 긴 공용 책상을 배치했습니다. 회의실은 철제 프레임과 유리로 구획했습니다.',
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
      '의류는 철제 행거에 걸고 소품은 낮은 석재 진열대에 놓도록 진열 공간을 나눴습니다. 탈의실에는 문 대신 커튼을 달았습니다.',
    tasks: ['벽 석회 마감', '철제 행거', '돌 진열대', '헤링본 마루', '탈의실 커튼'],
    photos: workPhotos('boutique'),
    published: true,
  },
]
