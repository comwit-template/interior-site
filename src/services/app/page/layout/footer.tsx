'use client'

import { usePathname } from 'next/navigation'
import { ArrowUpIcon } from '@comwit/ui/icons'
import { sampleSite } from '@/lib/site-mode'
import { Brand, useContent } from '@/services/app/_components'
import styles from '@/services/app/_components/site.module.css'
import { Ask } from './ask'

export function Footer() {
  const pathname = usePathname()
  const { company } = useContent()
  return (
    <footer className={styles.end}>
      {pathname === '/contact' ? null : <Ask />}
      <div className={styles.footer}>
        <div>
          <Brand />
          <address>
            <a href={`tel:${company.phone}`}>{company.phone}</a>
            {company.email ? <a href={`mailto:${company.email}`}>{company.email}</a> : null}
            {sampleSite ? null : <span>{company.address}</span>}
            {company.hours ? <span>{company.hours}</span> : null}
            <span>{company.area}</span>
          </address>
          {sampleSite ? null : (
            <address>
              <span>대표 {company.owner}</span>
              <span>사업자등록번호 {company.businessNumber}</span>
              {company.license ? <span>{company.license}</span> : null}
            </address>
          )}
        </div>
        <a href="#top" className={styles.top} aria-label="맨 위로">
          <ArrowUpIcon className="size-5 stroke-[1.4]" />
        </a>
      </div>
    </footer>
  )
}
