import { fn } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import type { InquiryStatus } from '../../../src/lib/site'
import type { AdminInquiryAPI, InquiryItem } from '../../../src/services/admin/api/inquiry'

// 견본의 답과 작업에서 순서대로 골라 쓴다. 업체에 맞게 바꿔도 그대로 맞는다.
const { choices } = sampleData.content
const pick = <T,>(list: readonly T[], index: number) => list[index % list.length]
const workOf = (index: number) => pick(sampleData.works, index)
const photosOf = (index: number) => [pick(workOf(index).photos, 1).image]

// 연락처는 모두 자리표시다.
const row = (
  id: string,
  status: InquiryStatus,
  [space, sizeLabel, condition, timing, area]: [number, string, number, number, string],
  [createdLabel, createdAtLabel]: [string, string],
  more: Partial<InquiryItem> = {},
): InquiryItem => ({
  id, status, sizeLabel, area, createdLabel, createdAtLabel,
  space: pick(choices.spaces, space),
  condition: pick(choices.conditions, condition),
  timing: pick(choices.timings, timing),
  phone: '010-0000-0000', note: '', workTitle: null, photos: [], ...more,
})
const samples = (): InquiryItem[] => [
  row('1', 'new', [1, '22평', 0, 0, '서울 성동구'], ['12분 전', '2026. 12. 24. 10:18'], {
    workTitle: workOf(1).title,
    photos: photosOf(1),
    note: '주방을 손님 쪽으로 열고 싶어요. 환기는 지금 덕트를 그대로 쓸 수 있는지 궁금해요.',
  }),
  row('2', 'new', [3, '45평', 2, 2, '서울 영등포구'], ['2시간 전', '2026. 12. 24. 08:31']),
  row('3', 'new', [0, '평수 모름', 2, 3, '경기 안양시'], ['어제', '2026. 12. 23. 19:02'], { workTitle: workOf(0).title }),
  row('4', 'talking', [2, '14평', 1, 1, '인천 부평구'], ['어제', '2026. 12. 23. 11:40'], { workTitle: workOf(2).title, photos: photosOf(2) }),
  row('5', 'talking', [0, '18평', 0, 1, '서울 마포구'], ['3일 전', '2026. 12. 21. 15:27'], { photos: photosOf(0) }),
  row('6', 'done', [3, '38평', 1, 1, '경기 고양시'], ['1주 전', '2026. 12. 16. 14:05'], { workTitle: workOf(3).title }),
  row('7', 'done', [4, '12평', 0, 0, '서울 은평구'], ['2주 전', '2026. 12. 9. 09:52'], { photos: photosOf(4) }),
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
