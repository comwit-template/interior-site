'use client'

import { Button } from '@/lib/components/ui/button'
import { Pager } from '@/lib/components/ui/pager'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { everyWork } from '@/lib/site'
import { studioButton, WorkCard } from '@/services/app/_components'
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
        시공 사례 {total}건
      </p>
      {items.length ? (
        <div className={styles.list} aria-busy={work.list.isFetching}>
          {items.map((item) => (
            <WorkCard key={item.id} work={item} />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <p className="type-title">
            {filtered ? '선택한 조건에 맞는 시공 사례가 없습니다.' : '등록한 시공 사례가 없습니다.'}
          </p>
          {filtered ? (
            <Button
              variant="plain"
              size="none"
              className={studioButton({ tone: 'line' })}
              onClick={() => work.actions.setFilter(everyWork)}
            >
              전체 시공 사례 보기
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
        <Skeleton className="h-11 w-80 max-w-full rounded-none" />
        <Skeleton className="h-11 w-64 max-w-full rounded-none" />
      </div>
      <div className={styles.list}>
        {[0, 1, 2, 3].map((key) => (
          <div key={key}>
            <Skeleton className="aspect-[4/3] w-full rounded-none" />
            <Skeleton className="mt-3 h-6 w-1/2" />
          </div>
        ))}
      </div>
    </>
  )
}
