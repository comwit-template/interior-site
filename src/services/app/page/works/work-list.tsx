'use client'

import { Button } from '@/lib/components/ui/button'
import { Pager } from '@/lib/components/ui/pager'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { everyWork } from '@/lib/site'
import { planButton, WorkCard } from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'
import { WorkFilters } from './work-filters'
import styles from './works.module.css'

const LIMIT = 12

export function WorkList() {
  const work = useWork((state) => ({
    list: state.list.suspend({ ...state.filter, page: state.page, limit: LIMIT }),
    filter: state.filter,
    actions: state.actions,
  }))
  const { items, total, page, totalPages } = work.list.data
  const filtered = work.filter.space !== null || work.filter.min !== null || work.filter.max !== null
  return (
    <>
      <WorkFilters />
      <p className="sr-only" role="status">
        작업 {total}곳
      </p>
      {items.length ? (
        <div className={styles.list} aria-busy={work.list.isFetching}>
          {items.map((item) => (
            <WorkCard key={item.id} work={item} />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <p className="type-heading">
            {filtered ? '여기에 맞는 작업은 아직 없어요.' : '곧 작업을 올릴게요.'}
          </p>
          {filtered ? (
            <Button
              variant="plain"
              size="none"
              className={planButton({ tone: 'line' })}
              onClick={() => work.actions.setFilter(everyWork)}
            >
              모든 작업 보기
            </Button>
          ) : null}
        </div>
      )}
      <Pager className="mb-20" page={page} totalPages={totalPages} onChange={work.actions.setPage} />
    </>
  )
}

export function WorkListSkeleton() {
  return (
    <>
      <div className={styles.filters} aria-hidden="true">
        <Skeleton className="h-14 w-full rounded-none" />
        <Skeleton className="h-14 w-full rounded-none" />
      </div>
      <div className={styles.list}>
        {[0, 1, 2, 3].map((key) => (
          <div key={key}>
            <Skeleton className="aspect-[4/3] w-full rounded-none" />
            <Skeleton className="mt-5 h-7 w-2/3" />
            <Skeleton className="mt-3 h-5 w-1/2" />
          </div>
        ))}
      </div>
    </>
  )
}
