'use server'

import { z } from 'zod'
import type { WorkView } from '@/lib/site'
import { ActionError, createAction } from '@/lib/utils'
import { workRepository, type Pageable } from '@/server/repository'
import { presentWork } from '@/server/site'
import type { WorkQuery } from '../types'

const size = z.number().int().min(1).max(9999).nullable()
const query = z.object({
  space: z.string().max(12).nullable(),
  min: size,
  max: size,
  page: z.number().int().min(1).max(10000),
  limit: z.number().int().min(1).max(24),
})

async function _findAll(input: WorkQuery): Promise<Pageable<WorkView>> {
  const parsed = query.safeParse(input)
  if (!parsed.success) throw new ActionError('시공 사례를 찾을 수 없습니다.')
  const { page, limit, ...filter } = parsed.data
  const found = await workRepository.findAll({ publishedOnly: true, ...filter }, { page, limit })
  return { ...found, items: found.items.map(presentWork) }
}

export const findAll = createAction(_findAll)
