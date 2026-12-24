'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { everyWork, siteCopy } from '@/lib/site'
import { studioButton, WorkCard } from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'
import styles from './home.module.css'

export function WorksSection() {
  const work = useWork((state) => ({
    list: state.list.suspend({ ...everyWork, page: 1, limit: 5 }),
  }))
  const { items } = work.list.data
  if (!items.length) return null
  return (
    <section className={styles.works}>
      <header>
        <h2 className="type-display">{siteCopy.nav.works}</h2>
        <Link href="/works" className={studioButton({ tone: 'line' })}>
          작업 모두 보기
          <ArrowRightIcon />
        </Link>
      </header>
      {items.map((item) => (
        <WorkCard key={item.id} work={item} />
      ))}
    </section>
  )
}
