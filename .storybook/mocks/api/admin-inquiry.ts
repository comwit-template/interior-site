import { fn } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import type { InquiryStatus } from '../../../src/lib/site'
import type { AdminInquiryAPI, InquiryItem } from '../../../src/services/admin/api/inquiry'

const photosOf = (id: string) =>
  sampleData.works.find((work) => work.id === id)!.photos.slice(1, 2).map((photo) => photo.image)

const titleOf = (id: string) => sampleData.works.find((work) => work.id === id)!.title

// 연락처는 모두 자리표시다.
const row = (
  id: string,
  status: InquiryStatus,
  [space, sizeLabel, condition, timing, area]: [string, string, string, string, string],
  [createdLabel, createdAtLabel]: [string, string],
  more: Partial<InquiryItem> = {},
): InquiryItem => ({
  id, status, space, sizeLabel, condition, timing, area, createdLabel, createdAtLabel,
  phone: '010-0000-0000', note: '', workTitle: null, photos: [], ...more,
})
const samples = (): InquiryItem[] => [
  row('1', 'new', ['식당', '22평', '빈 점포', '되도록 빨리', '서울 성동구'], ['12분 전', '2026. 12. 24. 10:18'], {
    workTitle: titleOf('restaurant'),
    photos: photosOf('restaurant'),
    note: '주방을 손님 쪽으로 열고 싶어요. 환기는 지금 덕트를 그대로 쓸 수 있는지 궁금해요.',
  }),
  row('2', 'new', ['사무실', '45평', '계약 전', '석 달 뒤쯤', '서울 영등포구'], ['2시간 전', '2026. 12. 24. 08:31']),
  row('3', 'new', ['카페', '평수 모름', '계약 전', '아직 몰라요', '경기 안양시'], ['어제', '2026. 12. 23. 19:02'], { workTitle: titleOf('cafe') }),
  row('4', 'talking', ['미용실', '14평', '영업 중', '한두 달 안에', '인천 부평구'], ['어제', '2026. 12. 23. 11:40'], { workTitle: titleOf('salon'), photos: photosOf('salon') }),
  row('5', 'talking', ['카페', '18평', '빈 점포', '한두 달 안에', '서울 마포구'], ['3일 전', '2026. 12. 21. 15:27'], { photos: photosOf('cafe') }),
  row('6', 'done', ['사무실', '38평', '영업 중', '한두 달 안에', '경기 고양시'], ['1주 전', '2026. 12. 16. 14:05'], { workTitle: titleOf('office') }),
  row('7', 'done', ['옷가게', '12평', '빈 점포', '되도록 빨리', '서울 은평구'], ['2주 전', '2026. 12. 9. 09:52'], { photos: photosOf('boutique') }),
]
let rows = samples()

export const inquiry = {
  findAll: fn<AdminInquiryAPI['findAll']>(),
  setStatus: fn<AdminInquiryAPI['setStatus']>(),
  remove: fn<AdminInquiryAPI['remove']>(),
} satisfies AdminInquiryAPI

export function resetInquiries(initial = samples()) {
  rows = initial
  const count = (status: InquiryStatus) => rows.filter((item) => item.status === status).length
  inquiry.findAll.mockReset().mockImplementation(async ({ status }, { page, limit }) => {
    const items = rows.filter((item) => !status || item.status === status)
    return {
      items: structuredClone(items), total: items.length, page, limit,
      totalPages: Math.ceil(items.length / limit),
      counts: { new: count('new'), talking: count('talking'), done: count('done') },
    }
  })
  inquiry.setStatus.mockReset().mockImplementation(async (id, status) => {
    rows = rows.map((item) => (item.id === id ? { ...item, status } : item))
  })
  inquiry.remove.mockReset().mockImplementation(async (id) => {
    rows = rows.filter((item) => item.id !== id)
  })
}
