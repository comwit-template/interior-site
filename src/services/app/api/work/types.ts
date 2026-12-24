import type { WorkFilter, WorkView } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'

export interface WorkAPI {
  /** 공개한 작업. 최근 순서. */
  findAll: (query: WorkQuery) => Promise<Pageable<WorkView>>
  /** 없거나 숨긴 작업은 null. */
  find: (id: string) => Promise<WorkView | null>
  /** 작업이 하나라도 있는 업종. */
  findSpaces: () => Promise<string[]>
}

export type WorkQuery = PageRequest & WorkFilter
