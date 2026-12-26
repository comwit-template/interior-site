'use client'

import { useSearchParams } from 'next/navigation'
import { sampleSite } from '@/lib/site-mode'
import { siteCopy, workId } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { useWork } from '@/services/app/state/work'
import { ContactForm } from './contact-form'
import { ContactSent } from './contact-sent'
import styles from './contact.module.css'

export default function ContactPage() {
  const { company } = useContent()
  const inquiry = useInquiry((state) => ({ sent: state.sent, actions: state.actions }))
  const from = workId.safeParse(useSearchParams().get('work')).data
  return (
    <div className={styles.page}>
      <header>
        <h1 className="type-display">{siteCopy.nav.contact}</h1>
        <p className="type-body">
          {siteCopy.price}
          <br />
          {sampleSite ? '신청서 미리보기만 가능합니다.' : '전화 상담도 가능합니다.'}
        </p>
        <a href={`tel:${company.phone}`}>{company.phone}</a>
      </header>
      <div>
        {inquiry.sent ? (
          <ContactSent sent={inquiry.sent} onReset={inquiry.actions.reset} />
        ) : from ? (
          <FormFromWork id={from} />
        ) : (
          <ContactForm from={null} />
        )}
      </div>
    </div>
  )
}

/** 작업에서 넘어온 상담. 숨기거나 지운 작업이면 빈 상담으로 연다. */
function FormFromWork({ id }: { id: string }) {
  const work = useWork((state) => ({ detail: state.detail.suspend(id) }))
  return <ContactForm key={id} from={work.detail.data} />
}
