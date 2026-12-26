'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { studioButton, useContent } from '@/services/app/_components'
import styles from './home.module.css'

export function ProcessSection() {
  const { steps } = useContent()
  return (
    <section className={styles.process}>
      <h2 className="type-display">{siteCopy.nav.process}</h2>
      <div>
        <ol>
          {steps.map(({ title, body }, index) => (
            <li key={title}>
              <span>{index + 1}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
        <Link href="/process" className={studioButton({ tone: 'line' })}>
          단계별 준비 사항 보기
          <ArrowRightIcon />
        </Link>
      </div>
    </section>
  )
}
