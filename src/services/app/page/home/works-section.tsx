'use client'

import { everyWork, siteCopy } from '@/lib/site'
import { WorkCard } from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'
import { WorkFilters } from '@/services/app/page/works'
import styles from './home.module.css'

export function WorksSection() {
  const work = useWork((state) => ({
    list: state.list.suspend({ ...everyWork, space: state.filter.space, page: 1, limit: 5 }),
  }))
  const { items } = work.list.data
  if (!items.length) return null
  return (
    <section className={styles.works}>
      <header>
        <h2 className="type-display">{siteCopy.nav.works}</h2>
        <WorkFilters spaceOnly />
      </header>
      {items.map((item) => (
        <WorkCard key={item.id} work={item} />
      ))}
    </section>
  )
}
