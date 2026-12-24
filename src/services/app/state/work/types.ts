import type { Query } from '@comwit/state'
import type { WorkFilter, WorkView } from '@/lib/site'
import type { WorkQuery } from '@/services/app/api/work'
import type { Pageable } from '@/server/repository/types'

export type WorkState = {
  list: Query<Pageable<WorkView>, WorkQuery>
  detail: Query<WorkView | null, string, WorkView>
  spaces: Query<string[]>
  filter: WorkFilter
  page: number
}
export type WorkActions = {
  setPage(page: number): void
  /** 바꾼 조건만 넘긴다. 첫 쪽부터 다시 본다. */
  setFilter(change: Partial<WorkFilter>): void
}
