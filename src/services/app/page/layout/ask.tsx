'use client'

import Link from 'next/link'
import { siteCopy } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import styles from '@/services/app/_components/site.module.css'

/** 업종을 누르면 그 답이 골라진 상담이 열린다. */
export function Ask() {
  const { contact, choices } = useContent()
  return (
    <section className={styles.ask}>
      <h2 className="type-title">{contact.title}</h2>
      <p className="type-body">
        {contact.body} {siteCopy.price}
      </p>
      <nav className={styles.spaces} aria-label="업종 고르고 상담하기">
        {choices.spaces.map((space) => (
          <Link key={space} href={`/contact?space=${encodeURIComponent(space)}`}>
            {space}
          </Link>
        ))}
      </nav>
    </section>
  )
}
