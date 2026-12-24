import { existsSync, readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { sampleData, sampleWork } from '@/lib/sample-site'
import {
  floorOf,
  formatPhone,
  inquirySchema,
  siteContentSchema,
  siteCopy,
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

it('작업의 업종은 상담에서 고를 수 있어 그대로 이어지고, 단계 이름이 어디서나 같다', () => {
  for (const { space, photos } of works) {
    expect(content.choices.spaces).toContain(space)
    expect(photos.map(({ label }) => label)).toEqual(siteCopy.stages)
  }
  expect(content.hero.stages.map(({ label }) => label)).toEqual(siteCopy.stages)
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

it('평수를 제곱미터와 한쪽 벽 길이로 바꾼다', () => {
  expect(floorOf(18)).toEqual({ area: 60, side: 7.7 })
  expect(floorOf(30)).toEqual({ area: 99, side: 10 })
})

it('관리자가 적은 답이 비거나 겹치거나 숫자가 아니면 저장하지 않는다', () => {
  const save = (change: Partial<typeof content.choices>) =>
    siteContentSchema.safeParse({ ...content, choices: { ...content.choices, ...change } }).success
  expect(save({})).toBe(true)
  expect(save({ spaces: [] })).toBe(false)
  expect(save({ spaces: ['카페', '카페'] })).toBe(false)
  expect(save({ sizes: [Number('스무')] })).toBe(false)
  expect(save({ sizeSteps: [30, 15] })).toBe(false)
})

it('업체 정보는 자리표시다', () => {
  expect(content.company.phone).toBe('010-0000-0000')
  expect(content.company.businessNumber).toBe('000-00-00000')
  expect(content.company.license).toContain('0000-00-00')
})

it('세팅 프롬프트가 어디서나 같은 문장이다', () => {
  // 문서에서는 줄을 나누고 인용 표시를 붙이므로 그것만 지우고 비교한다.
  const flat = (file: string) =>
    readFileSync(file, 'utf8').replaceAll(/\n\s*>?\s*/g, ' ').replaceAll(/ +/g, ' ')
  for (const file of ['README.md', 'AGENTS.md']) expect(flat(file), file).toContain(SETUP_PROMPT)
})

it('전화번호를 읽기 좋은 모양으로 바꾼다', () => {
  expect(formatPhone('01012345678')).toBe('010-1234-5678')
  expect(formatPhone('0212345678')).toBe('02-1234-5678')
  expect(formatPhone('021234567')).toBe('02-123-4567')
  expect(formatPhone('010-1234-56789')).toBe('010-1234-5678')
  expect(formatPhone('0101')).toBe('010-1')
  const parsed = inquirySchema.safeParse({
    workId: null, space: '카페', size: null, condition: '빈 점포', timing: '되도록 빨리', area: '서울 마포구', note: '', phone: '01000000000', agreed: true,
  })
  expect(parsed.data?.phone).toBe('010-0000-0000')
})
