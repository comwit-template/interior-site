'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PhoneIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import styles from '@/services/app/_components/site.module.css'

/** 모바일에서 언제나 누를 수 있는 전화와 상담 단추. */
export function CallDock() {
  const pathname = usePathname()
  const { company } = useContent()
  const onContact = pathname === '/contact'
  return (
    <div className={styles.dock}>
      <a href={`tel:${company.phone}`} aria-label={`${company.phone}로 전화하기`}>
        <PhoneIcon />
        {onContact ? company.phone : '전화'}
      </a>
      {onContact ? null : <Link href="/contact">{siteCopy.label.contact}</Link>}
    </div>
  )
}
