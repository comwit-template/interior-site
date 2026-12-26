import { existsSync, readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { sampleData, sampleWork } from '@/lib/sample-site'
import {
  formatPhone,
  inquirySchema,
  siteContentSchema,
  sizeBands,
  workId,
  workSchema,
} from '@/lib/site'
import { SETUP_PROMPT } from '@/lib/setup-prompt'

const { content, works } = sampleData

it('견본은 관리자 입력 한도를 지키고 사진 파일이 모두 있다', () => {
  expect(siteContentSchema.parse(content)).toEqual(content)
  const images = [
    ...content.hero.stages.map((stage) => stage.image),
    ...content.steps.map((step) => step.image),
  ]
  for (const { id, ...work } of works) {
    expect(workId.safeParse(id).success, id).toBe(true)
    expect(workSchema.parse(work)).toEqual(work)
    images.push(...work.photos.map((photo) => photo.image))
  }
  for (const { url, thumb } of images)
    for (const file of [url, thumb!]) expect(existsSync(`public${file}`), file).toBe(true)
  expect(new Set(works.map((work) => work.id)).size).toBe(works.length)
})

it('작업의 업종은 상담에서 고를 수 있어 그대로 이어진다', () => {
  for (const { space } of works) expect(content.choices.spaces).toContain(space)
})

it('평수 필터 이름에서 다음 구간의 시작 평수를 제외한다', () => {
  expect(sizeBands([15, 25]).map(({ label }) => label)).toEqual(['15평 미만', '15~24평', '25평 이상'])
  expect(sizeBands([15, 16])[1].label).toBe('15평')
})

it('평수로 나눈 세 묶음에 모든 작업이 한 번씩만 들어간다', async () => {
  const bands = await Promise.all(
    sizeBands(content.choices.sizeSteps).map(({ min, max }) =>
      sampleWork.findAll({ space: null, min, max, page: 1, limit: 24 }),
    ),
  )
  expect(bands.flatMap(({ items }) => items.map(({ id }) => id)).sort()).toEqual(
    works.map(({ id }) => id).sort(),
  )
})

it('관리자가 적은 답이 비거나 겹치거나 숫자가 아니면 저장하지 않는다', () => {
  const save = (change: Partial<typeof content.choices>) =>
    siteContentSchema.safeParse({ ...content, choices: { ...content.choices, ...change } }).success
  expect(save({})).toBe(true)
  expect(save({ spaces: [] })).toBe(false)
  expect(save({ spaces: ['같은 답', '같은 답'] })).toBe(false)
  expect(save({ sizes: [Number('스무')] })).toBe(false)
  expect(save({ sizeSteps: [30, 15] })).toBe(false)
})

it('세팅 프롬프트가 어디서나 줄까지 같고, 빈칸이 줄마다 하나씩 있다', () => {
  // AGENTS.md 에서는 인용 표시와 들여쓰기만 지우고 비교한다.
  const read = (file: string) => readFileSync(file, 'utf8').replaceAll(/^ *> ?/gm, '')
  for (const file of ['README.md', 'AGENTS.md']) expect(read(file), file).toContain(SETUP_PROMPT)
  expect(SETUP_PROMPT.length).toBeLessThanOrEqual(1000)
  const blanks = SETUP_PROMPT.split('\n').filter((line) => line.endsWith(':'))
  expect(blanks.length).toBeGreaterThanOrEqual(5)
  expect(blanks.length).toBeLessThanOrEqual(8)
})

it('전화번호를 읽기 좋은 모양으로 바꾼다', () => {
  expect(formatPhone('01012345678')).toBe('010-1234-5678')
  expect(formatPhone('0212345678')).toBe('02-1234-5678')
  expect(formatPhone('021234567')).toBe('02-123-4567')
  expect(formatPhone('010-1234-56789')).toBe('010-1234-5678')
  expect(formatPhone('0101')).toBe('010-1')
  const parsed = inquirySchema.safeParse({
    workId: null, space: '가', size: null, condition: '나', timing: '다', area: '서울', note: '', phone: '01000000000', agreed: true,
  })
  expect(parsed.data?.phone).toBe('010-0000-0000')
})
