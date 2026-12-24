'use client'

import { useSearchParams } from 'next/navigation'
import { workId } from '@/lib/site'
import { useInquiry } from '@/services/app/state/inquiry'
import { useWork } from '@/services/app/state/work'
import { ContactForm } from './contact-form'
import { ContactHeader } from './contact-header'
import { ContactSent } from './contact-sent'
import styles from './contact.module.css'

export default function ContactPage() {
  const inquiry = useInquiry((state) => ({ sent: state.sent, actions: state.actions }))
  const from = workId.safeParse(useSearchParams().get('work')).data
  return (
    <div className={styles.page}>
      {inquiry.sent ? (
        <>
          <ContactHeader size={inquiry.sent.size} />
          <ContactSent sent={inquiry.sent} onReset={inquiry.actions.reset} />
        </>
      ) : from ? (
        <FormFromWork id={from} />
      ) : (
        <ContactForm from={null} />
      )}
    </div>
  )
}

/** 작업에서 넘어온 상담. 숨기거나 지운 작업이면 빈 상담으로 연다. */
function FormFromWork({ id }: { id: string }) {
  const work = useWork((state) => ({ detail: state.detail.suspend(id) }))
  return <ContactForm key={id} from={work.detail.data} />
}
