'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { planButton, useContent } from '@/services/app/_components'
import styles from './home.module.css'

export function Process() {
  const { steps } = useContent()
  return (
    <section className={styles.process}>
      <header>
        <h2 className="type-title">{siteCopy.nav.process}</h2>
        <Link href="/process" className={planButton({ tone: 'line' })}>
          자세히 보기
          <ArrowRightIcon />
        </Link>
      </header>
      <ol>
        {steps.map(({ title, image }, index) => (
          <li key={title}>
            <img
              src={image.thumb ?? image.url}
              width={image.width}
              height={image.height}
              alt=""
              loading="lazy"
            />
            <h3 className="type-heading">
              <small>{index + 1}</small>
              {title}
            </h3>
          </li>
        ))}
      </ol>
    </section>
  )
}
