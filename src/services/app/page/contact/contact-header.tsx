'use client'

import { PhoneIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import { Room } from './room'
import styles from './contact.module.css'

/** 넓은 화면에서는 왼쪽에 머물며, 고른 평수를 크게 그려 보여 준다. */
export function ContactHeader({ size }: { size: number | null }) {
  const { company } = useContent()
  return (
    <header>
      <h1 className="type-title">{siteCopy.nav.contact}</h1>
      <p className="type-body">
        가게 이야기를 먼저 들려주세요.
        <br />
        {siteCopy.price}
      </p>
      <a href={`tel:${company.phone}`}>
        <PhoneIcon />
        {company.phone}
      </a>
      <div className={styles.beside}>
        <Room size={size} />
      </div>
    </header>
  )
}
