'use client'

import { Button } from '@/lib/components/ui/button'
import { sizeBands, siteCopy } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'
import styles from './works.module.css'

export function WorkFilters({ spaceOnly = false }: { spaceOnly?: boolean }) {
  const { choices } = useContent()
  const work = useWork((state) => ({
    spaces: state.spaces.load(),
    filter: state.filter,
    actions: state.actions,
  }))
  const { space, min, max } = work.filter
  // 상담에서 고르는 순서와 같게 보여 준다. 답에서 뺀 업종의 작업은 뒤에 둔다.
  const spaces = [...new Set([...choices.spaces, ...work.spaces.data])].filter((name) =>
    work.spaces.data.includes(name),
  )
  const bands = [{ label: '모든 평수', min: null, max: null }, ...sizeBands(choices.sizeSteps)]
  return (
    <div className={styles.filters} data-space-only={spaceOnly}>
      <div role="group" aria-label={siteCopy.form.space.name}>
        {[null, ...spaces].map((name) => (
          <Button
            key={name ?? ''}
            variant="plain"
            size="none"
            aria-pressed={space === name}
            onClick={() =>
              work.actions.setFilter(spaceOnly ? { space: name, min: null, max: null } : { space: name })
            }
          >
            {name ?? '모든 업종'}
          </Button>
        ))}
      </div>
      {spaceOnly ? null : (
        <div role="group" aria-label={siteCopy.work.size}>
          {bands.map((band) => (
            <Button
              key={band.label}
              variant="plain"
              size="none"
              aria-pressed={min === band.min && max === band.max}
              onClick={() => work.actions.setFilter({ min: band.min, max: band.max })}
            >
              {band.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  )
}
