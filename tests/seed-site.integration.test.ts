import { existsSync } from 'node:fs'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import type { ImageAsset } from '@/lib/image'
import { everyWork, sizeBands } from '@/lib/site'
import { sampleData, sampleSiteApi, sampleWork } from '@/lib/sample-site'
import type { Database } from '@/server/db'
import { openLocalDb } from './local-db'

const context = vi.hoisted(() => ({ db: null as Database | null }))
vi.mock('@/server/db', () => ({ getDb: async () => context.db! }))

import { samplePhotos, seedSite } from '../scripts/seed/site'
import { siteRepository, workRepository } from '@/server/repository'
import { site } from '@/services/app/api/site'
import { work } from '@/services/app/api/work'

let close: () => void
beforeEach(async () => {
  const local = await openLocalDb()
  context.db = local.db
  close = local.close
})
afterEach(() => close())

/** 견본에 적힌 사진 크기. */
const sizes = new Map(
  [
    ...sampleData.content.hero.stages,
    ...sampleData.content.steps,
    ...sampleData.works.flatMap((item) => item.photos),
  ].map(({ image: { url, width, height } }) => [url, { width, height }]),
)

/** 저장소에 올린 상태. 주소만 바뀌고 파일 이름은 그대로다. */
const photos = (): Record<string, ImageAsset> =>
  Object.fromEntries(
    Object.entries(samplePhotos()).map(([url, file]) => {
      expect(existsSync(file), file).toBe(true)
      const stored = `https://assets.invalid${url}`
      return [
        url,
        { url: stored, thumb: stored.replace('.webp', '-s.webp'), ...sizes.get(url)! },
      ]
    }),
  )
const local = <T>(value: T): T =>
  JSON.parse(JSON.stringify(value).replaceAll('https://assets.invalid', ''))
const [one, two] = sampleData.works.map((item) => item.id)
const first = { ...everyWork, page: 1, limit: 3 }
const all = { ...everyWork, page: 1, limit: 24 }

it('옮긴 뒤에도 고객 화면이 견본과 같다', async () => {
  expect(await seedSite(photos())).toEqual({ added: sampleData.works.length, siteKept: false })
  expect(local(await site.find())).toEqual(await sampleSiteApi.find())
  // 순서, 쪽 나누기, 상세 주소까지 같아야 한다.
  expect(local(await work.findAll(first))).toEqual(await sampleWork.findAll(first))
  expect(local(await work.findAll(all))).toEqual(await sampleWork.findAll(all))
  expect(await work.findSpaces()).toEqual(await sampleWork.findSpaces())
  // 업종과 평수로 거른 결과도 같다.
  for (const space of [null, ...sampleData.content.choices.spaces])
    for (const { min, max } of sizeBands(sampleData.content.choices.sizeSteps))
      expect(local(await work.findAll({ ...all, space, min, max }))).toEqual(
        await sampleWork.findAll({ ...all, space, min, max }),
      )
  for (const { id } of sampleData.works)
    expect(local(await work.find(id))).toEqual(await sampleWork.find(id))
})

it('다시 실행해도 주인이 고치고 지운 것을 그대로 둔다', async () => {
  await seedSite(photos())
  const content = (await siteRepository.find())!
  await siteRepository.save({ ...content, company: { ...content.company, name: '우리 업체' } })
  const { id, ...saved } = (await work.find(one))!
  await workRepository.update(id, { ...saved, title: '고친 제목' })
  await workRepository.remove(two)

  expect(await seedSite(photos())).toEqual({ added: 0, siteKept: true })
  expect((await site.find())!.company.name).toBe('우리 업체')
  expect((await work.find(one))!.title).toBe('고친 제목')
  expect(await work.find(two)).toBeNull()
})

it('중간에 멈춰도 다시 실행하면 빠진 것만 채운다', async () => {
  const create = workRepository.create
  let calls = 0
  const spy = vi.spyOn(workRepository, 'create').mockImplementation((...args) => {
    calls += 1
    return calls > 2 ? Promise.reject(new Error('offline')) : create(...args)
  })
  await expect(seedSite(photos())).rejects.toThrow('offline')
  spy.mockRestore()
  expect(await seedSite(photos())).toEqual({
    added: sampleData.works.length - 2,
    siteKept: false,
  })
  expect(local(await work.findAll(all))).toEqual(await sampleWork.findAll(all))
})

it('숨긴 작업은 고객 화면에 나오지 않는다', async () => {
  await seedSite(photos())
  const { id, ...saved } = (await work.find(one))!
  await workRepository.update(id, { ...saved, published: false })
  expect(await work.find(one)).toBeNull()
  const left = sampleData.works.slice(1).map((item) => item.space)
  expect(await work.findSpaces()).toEqual([...new Set(left)].sort())
  expect((await work.findAll(all)).items.map((item) => item.id)).not.toContain(one)
  expect((await workRepository.findAll({ publishedOnly: false }, all)).total).toBe(
    sampleData.works.length,
  )
})
