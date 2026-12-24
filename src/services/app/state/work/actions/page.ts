import { action } from '@comwit/state'
import type { WorkFilter } from '@/lib/site'
import { work } from '../model'
import type { WorkActions } from '../types'

export const pageActions = action<WorkActions>(({ state }) => {
  class PageActions {
    private model = state(work)
    setPage(page: number) {
      this.model.page = page
    }
    setFilter(change: Partial<WorkFilter>) {
      this.model.filter = { ...this.model.filter, ...change }
      this.model.page = 1
    }
  }
  return new PageActions()
})
