'use server'

import { createAction } from '@/lib/utils'
import { workRepository } from '@/server/repository'

async function _findSpaces(): Promise<string[]> {
  return workRepository.findSpaces()
}

export const findSpaces = createAction(_findSpaces)
