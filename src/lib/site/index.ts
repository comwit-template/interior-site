import { z } from 'zod'
import { siteCopy } from './copy'

export { siteCopy } from './copy'

/** 고객 화면, 관리자, 견본, DB가 함께 쓰는 내용의 모양과 입력 한도. */

const line = (max: number) =>
  z
    .string()
    .trim()
    .min(1, '비어 있는 칸이 있어요.')
    .max(max, `${max}자까지 쓸 수 있어요.`)

export const photoSchema = z.object({
  url: z.string().max(500).regex(/^(https:\/\/|\/[^/])/, '사진 주소가 올바르지 않아요.'),
  width: z.number().int().positive().max(10000),
  height: z.number().int().positive().max(10000),
  thumb: z.string().max(500).regex(/^(https:\/\/|\/[^/])/).optional(),
})
const pyeong = z.number('평수는 숫자로 적어 주세요.').int().min(1).max(999)
/** 하나만 고르는 답들. 같은 답이 두 번 있으면 어느 것을 눌렀는지 알 수 없다. */
const options = z
  .array(line(12))
  .min(1, '고를 답을 하나 이상 적어 주세요.')
  .max(10, '답은 10개까지 넣을 수 있어요.')
  .refine((list) => new Set(list).size === list.length, '같은 답이 두 번 있어요.')
const staged = z.object({ label: line(12), image: photoSchema })

export const siteContentSchema = z.object({
  company: z.object({
    name: line(20),
    phone: line(20).regex(/^[0-9-]+$/, '전화번호는 숫자와 -만 쓸 수 있어요.'),
    email: z.union([z.literal(''), z.email('이메일 주소를 확인해 주세요.')]),
    owner: line(20),
    businessNumber: line(20),
    /** 실내건축공사업 같은 면허와 등록 번호. 비우면 화면에 나오지 않는다. */
    license: z.string().trim().max(60, '60자까지 쓸 수 있어요.'),
    address: line(100),
    /** 비우면 화면에 나오지 않는다. */
    hours: z.string().trim().max(40, '40자까지 쓸 수 있어요.'),
    /** 공사하러 가는 지역. 맨 아래에 나온다. */
    area: line(40),
  }),
  hero: z.object({
    /** 첫 화면의 아주 큰 글씨. 길이에 맞춰 화면 폭을 꽉 채운다. */
    title: line(16),
    /** 바로 아래에 이어지는 한 문장. */
    body: line(90),
    /** 한 자리에서 찍은 사진. 앞에서부터 밀려난다. */
    stages: z.array(staged).min(2, '첫 화면 사진은 두 장이 있어야 해요.').max(3),
  }),
  steps: z
    .array(
      z.object({
        title: line(16),
        body: line(160),
        /** 손님이 준비할 것. 없으면 비운다. */
        ready: z.string().trim().max(60, '60자까지 쓸 수 있어요.'),
        image: photoSchema,
      }),
    )
    .min(2)
    .max(8),
  /** 상담에서 고르는 답과 작업을 거르는 평수. */
  choices: z.object({
    spaces: options,
    conditions: options,
    timings: options,
    sizes: z.array(pyeong).min(1, '평수를 하나 이상 적어 주세요.').max(8),
    /** 작업 목록을 셋으로 나누는 평수 두 개. [15, 25] 면 15평 미만, 15~24평, 25평 이상. */
    sizeSteps: z
      .tuple([pyeong, pyeong])
      .refine(([small, large]) => small < large, '나누는 평수는 작은 것부터 적어 주세요.'),
  }),
  contact: z.object({ title: line(24), body: line(60) }),
})
export type SiteContent = z.infer<typeof siteContentSchema>

export const workId = z.string().regex(/^[a-z0-9-]{1,40}$/)
export const workSchema = z.object({
  title: line(40),
  area: line(20),
  space: line(12),
  size: z.number().int().positive().max(9999),
  summary: line(300),
  tasks: z.array(line(30)).min(1, '공사한 것을 하나 이상 적어 주세요.').max(10),
  photos: z.array(staged).min(2, '사진이 두 장은 있어야 비교할 수 있어요.').max(8),
  published: z.boolean(),
})
export type WorkInput = z.infer<typeof workSchema>
export type WorkView = WorkInput & { id: string }

/** 목록에 쓰는 한 줄. 예: 서울 마포구 · 카페 · 18평 */
export const workLine = (work: Pick<WorkInput, 'area' | 'space' | 'size'>) =>
  [work.area, work.space, work.size + siteCopy.work.sizeUnit].join(' · ')

/** 앞의 세 장까지 밀어서 비교하고, 네 번째부터는 아래에 이어서 보여 준다. */
export const COMPARED = 3
/** 다 지은 모습. 비교하는 사진 가운데 마지막 장이다. */
export const finished = (work: Pick<WorkInput, 'photos'>) =>
  work.photos.slice(0, COMPARED).at(-1)!

/** 작업 목록을 거르는 조건. 평수는 min 이상 max 미만이다. */
export type WorkFilter = { space: string | null; min: number | null; max: number | null }
export const everyWork: WorkFilter = { space: null, min: null, max: null }

/** 나누는 평수 두 개로 만든 세 묶음. */
export const sizeBands = ([small, large]: SiteContent['choices']['sizeSteps']) =>
  [
    { label: `${small}평 미만`, min: null, max: small },
    { label: large === small + 1 ? `${small}평` : `${small}~${large - 1}평`, min: small, max: large },
    { label: `${large}평 이상`, min: large, max: null },
  ] as const

/** 1평은 약 3.3㎡. */
export const squareMeters = (size: number) => Math.round(size * 3.3058)

export const PHOTO_LIMIT = 5
export const uploadType = z.enum(['image/webp', 'image/jpeg'])
export type UploadType = z.infer<typeof uploadType>

/** 숫자만 남기고 전화번호 모양으로 만든다. */
export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  const head = digits.startsWith('02') ? 2 : 3
  if (digits.length <= head) return digits
  const middle = digits.length - head > 7 ? 4 : 3
  return [digits.slice(0, head), digits.slice(head, head + middle), digits.slice(head + middle)]
    .filter(Boolean)
    .join('-')
}

/** 고를 수 있는 답인지는 서버가 저장된 `choices` 와 다시 비교한다. */
export const inquirySchema = z.object({
  /** 보고 마음에 들어 한 작업. */
  workId: workId.nullable(),
  space: z.string().trim().min(1, '업종을 골라 주세요.').max(12),
  /** null 은 모른다는 답이다. */
  size: z.number('평수를 선택하거나 ‘모름’을 선택해 주세요.').int().min(1).max(999).nullable(),
  condition: z.string().trim().min(1, '현장 상태를 선택해 주세요.').max(12),
  timing: z.string().trim().min(1, '희망 공사 시기를 선택해 주세요.').max(12),
  area: z.string().trim().min(2, '현장 위치를 두 글자 이상 입력해 주세요.').max(60, '60자까지 쓸 수 있어요.'),
  note: z.string().trim().max(500, '500자까지 쓸 수 있어요.'),
  phone: z
    .string()
    .transform(formatPhone)
    .pipe(z.string().regex(/^0\d{1,2}-\d{3,4}-\d{4}$/, '연락받을 번호를 확인해 주세요.')),
  agreed: z.literal(true, '개인정보 수집·이용에 동의해 주세요.'),
})
export type InquiryInput = z.infer<typeof inquirySchema>

export const inquiryStatuses = { new: '새 문의', talking: '상담 중', done: '완료' } as const
export type InquiryStatus = keyof typeof inquiryStatuses
