'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { studioButton, useContent } from '@/services/app/_components'
import styles from '@/services/app/_components/site.module.css'

/** 업종을 누르면 그 답이 골라진 상담이 열린다. */
export function Ask() {
  const { contact, choices } = useContent()
  return (
    <section className={styles.ask}>
      <h2 className="type-display">{siteCopy.nav.contact}</h2>
      <div>
        <h3 className="type-title">{contact.title}</h3>
        <p className="type-body">{contact.body}</p>
        <nav className={styles.spaces} aria-label="업종 고르고 상담하기">
          {choices.spaces.map((space) => (
            <Link key={space} href={`/contact?space=${encodeURIComponent(space)}`}>
              {space}
              <ArrowRightIcon />
            </Link>
          ))}
        </nav>
        <Link href="/contact" className={studioButton({ tone: 'paper' })}>
          {siteCopy.label.contact}
          <ArrowRightIcon />
        </Link>
      </div>
    </section>
  )
}
