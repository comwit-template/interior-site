import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import type { InquiryInput } from '@/lib/site'
import type { Database } from '@/server/db'
import { openLocalDb } from './local-db'

const context = vi.hoisted(() => ({ db: null as Database | null, admin: false }))
vi.mock('@/server/db', () => ({ getDb: async () => context.db! }))
vi.mock('@/server/auth/admin', () => ({
  requireAdmin: async () => {
    if (!context.admin) throw new Error('관리자 로그인이 필요합니다.')
  },
}))
const storage = vi.hoisted(() => ({
  createPresignedUploadUrl: vi.fn(),
  deleteObject: vi.fn(),
  publicObjectUrl: (key: string) => `https://assets.invalid/${key}`,
}))
vi.mock('@/server/storage', () => storage)

import { inquiryRepository, siteRepository, workRepository } from '@/server/repository'
import { inquiry } from '@/services/app/api/inquiry'
import { inquiry as adminInquiry } from '@/services/admin/api/inquiry'
import { media } from '@/services/admin/api/media'
import { site as adminSite } from '@/services/admin/api/site'
import { work as adminWork } from '@/services/admin/api/work'
import { sampleData } from '@/lib/sample-site'

/** 견본의 답과 작업은 업체에 맞게 바뀐다. 이름을 적지 않고 견본에서 골라 쓴다. */
const { choices } = sampleData.content
const input: InquiryInput = {
  workId: null,
  space: choices.spaces[0],
  size: 18,
  condition: choices.conditions[0],
  timing: choices.timings[0],
  area: '서울 마포구',
  note: '',
  phone: '010-0000-0000',
  agreed: true,
}
const page = { page: 1, limit: 20 }
let close: () => void
beforeEach(async () => {
  const local = await openLocalDb()
  context.db = local.db
  context.admin = true
  close = local.close
  await siteRepository.save(sampleData.content)
  storage.deleteObject.mockResolvedValue(undefined)
  storage.createPresignedUploadUrl.mockImplementation(
    async (name: string, _type: string, path: string) => ({
      key: `${path}/${crypto.randomUUID()}.${name.split('.')[1]}`,
      url: 'https://upload.invalid',
      method: 'PUT',
      headers: {},
      publicUrl: null,
    }),
  )
})
afterEach(() => close())

it('문의가 사진과 함께 관리자에 들어오고, 상태를 바꾸고, 지우면 사진까지 사라진다', async () => {
  const { id, tickets } = await inquiry.create(input, ['image/webp', 'image/jpeg'])
  expect(tickets).toHaveLength(2)
  await inquiry.attachPhotos(id, [{ key: tickets[0].key, width: 800, height: 600 }])

  const listed = await adminInquiry.findAll({ status: null }, page)
  expect(listed.counts).toEqual({ new: 1, talking: 0, done: 0 })
  expect(listed.items[0]).toMatchObject({
    id,
    phone: '010-0000-0000',
    sizeLabel: '18평',
    status: 'new',
    photos: [{ url: `https://assets.invalid/${tickets[0].key}`, width: 800, height: 600 }],
  })

  await adminInquiry.setStatus(id, 'talking')
  expect((await adminInquiry.findAll({ status: 'new' }, page)).total).toBe(0)
  expect((await adminInquiry.findAll({ status: 'talking' }, page)).total).toBe(1)

  await adminInquiry.remove(id)
  expect(storage.deleteObject).toHaveBeenCalledWith(tickets[0].key)
  expect(await inquiryRepository.findById(id)).toBeNull()
})

it('저장소가 멈춰도 문의는 남는다', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  storage.createPresignedUploadUrl.mockRejectedValue(new Error('down'))
  const { id, tickets } = await inquiry.create(input, ['image/webp'])
  expect(tickets).toEqual([])
  expect(await inquiryRepository.findById(id)).not.toBeNull()
})

it('동의가 없거나 빈칸이 있으면 받지 않는다', async () => {
  for (const wrong of [
    { agreed: false },
    { phone: '123' },
    { space: '' },
    { condition: '' },
    { timing: '' },
    { note: '가'.repeat(501) },
    { size: 0 },
    { area: '' },
  ])
    await expect(
      inquiry.create({ ...input, ...wrong } as InquiryInput, []),
    ).rejects.toThrow('다시 확인')
  await expect(inquiry.create(input, Array(6).fill('image/webp'))).rejects.toThrow('다시 확인')
  expect((await adminInquiry.findAll({ status: null }, page)).total).toBe(0)
})

it('관리자에서 답을 고치면 고친 답만 받고, 이미 받은 상담은 그대로 둔다', async () => {
  await inquiry.create(input, [])
  await adminSite.save({
    ...sampleData.content,
    choices: { ...choices, spaces: ['새 업종'], conditions: ['새 상태'], timings: ['새 시기'] },
  })
  const changed = { space: '새 업종', condition: '새 상태', timing: '새 시기' }
  for (const old of [
    { space: input.space },
    { condition: input.condition },
    { timing: input.timing },
  ])
    await expect(inquiry.create({ ...input, ...changed, ...old }, [])).rejects.toThrow('상담 항목이 바뀌었습니다')
  await inquiry.create({ ...input, ...changed, note: '창을 넓히고 싶어요.' }, [])
  const { items } = await adminInquiry.findAll({ status: null }, page)
  expect(items).toHaveLength(2)
  expect(items.find((item) => item.space === '새 업종')).toMatchObject({
    ...changed,
    note: '창을 넓히고 싶어요.',
  })
  expect(items.find((item) => item.space === input.space)).toMatchObject({
    condition: input.condition,
    timing: input.timing,
  })
})

it('보고 온 작업의 제목이 남고, 숨긴 작업은 붙지 않는다', async () => {
  const { id, ...first } = sampleData.works[0]
  await workRepository.create(first, id)
  await inquiry.create({ ...input, workId: id }, [])
  await workRepository.update(id, { ...first, title: '바뀐 제목', published: false })
  await inquiry.create({ ...input, workId: id, note: '숨긴 뒤' }, [])
  const { items } = await adminInquiry.findAll({ status: null }, page)
  expect(items.find((item) => item.note === '')!.workTitle).toBe(first.title)
  expect(items.find((item) => item.note === '숨긴 뒤')!.workTitle).toBeNull()
})

it('한 번호로 이어서 보내는 장난 문의를 막는다', async () => {
  for (let i = 0; i < 5; i++) await inquiry.create(input, [])
  await expect(inquiry.create(input, [])).rejects.toThrow('전화로')
  await inquiry.create({ ...input, phone: '010-0000-0001' }, [])
})

it('남의 문의에 사진을 붙이거나 두 번 붙일 수 없다', async () => {
  const mine = await inquiry.create(input, ['image/webp'])
  const other = await inquiry.create(input, ['image/webp'])
  const photo = (key: string) => [{ key, width: 10, height: 10 }]
  await expect(inquiry.attachPhotos(mine.id, photo(other.tickets[0].key))).rejects.toThrow()
  await expect(inquiry.attachPhotos(mine.id, photo('site/logo.webp'))).rejects.toThrow()
  await inquiry.attachPhotos(mine.id, photo(mine.tickets[0].key))
  await expect(inquiry.attachPhotos(mine.id, photo(mine.tickets[0].key))).rejects.toThrow()
})

it('로그인하지 않으면 관리자 API가 모두 막힌다', async () => {
  const { id } = await inquiry.create(input, [])
  context.admin = false
  const { id: _id, ...workInput } = sampleData.works[0]
  for (const call of [
    () => adminInquiry.findAll({ status: null }, page),
    () => adminInquiry.setStatus(id, 'done'),
    () => adminInquiry.remove(id),
    () => adminWork.findAll(page),
    () => adminWork.find('any'),
    () => adminWork.save(null, workInput),
    () => adminWork.remove('any'),
    () => adminSite.find(),
    () => adminSite.save(sampleData.content),
    () => media.prepare('image/webp'),
  ])
    await expect(call()).rejects.toThrow('관리자 로그인')
  expect((await inquiryRepository.findById(id))!.status).toBe('new')
})
