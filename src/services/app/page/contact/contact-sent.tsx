'use client'

import { useEffect, useRef } from 'react'
import { Button } from '@/lib/components/ui/button'
import { siteCopy } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { studioButton } from '@/services/app/_components'
import type { SentInquiry } from '@/services/app/state/inquiry'

const { form, work } = siteCopy

export function ContactSent({ sent, onReset }: { sent: SentInquiry; onReset(): void }) {
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    title.current?.focus({ preventScroll: true })
    title.current?.scrollIntoView({ block: 'center' })
  }, [])
  const rows = [
    ...(sent.workTitle ? [[form.work.label, sent.workTitle]] : []),
    [form.space.name, sent.space],
    [work.size, sent.size ? sent.size + work.sizeUnit : form.size.unknown],
    [form.condition.name, sent.condition],
    [form.timing.name, sent.timing],
    [form.area.label, sent.area],
    [form.photos.label, sent.photoCount ? `${sent.photoCount}장` : '없음'],
    ...(sent.note ? [[form.note.label, sent.note]] : []),
    [form.phone.label, sent.phone],
  ]
  return (
    <div>
      <h2 ref={title} tabIndex={-1} className="type-title outline-none">
        {sampleSite ? '신청 내용 미리보기' : '상담 신청을 접수했습니다.'}
      </h2>
      <p className="type-body mt-[0.8em]">
        {sampleSite
          ? '실제 상담 신청은 접수하지 않았습니다. 입력하신 내용과 사진은 전송하지 않았습니다.'
          : '입력하신 번호로 연락드립니다.'}
      </p>
      {sent.failedPhotos ? (
        <p role="alert" className="mt-3 text-[15px] font-medium text-destructive-strong">
          사진 {sent.failedPhotos}장을 첨부하지 못했습니다.
        </p>
      ) : null}
      <dl className="mt-10 border-t border-hair text-[16px]">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-6 border-b border-hair py-3.5">
            <dt className="shrink-0 text-line-soft">{label}</dt>
            <dd className="min-w-0 text-right font-medium [overflow-wrap:anywhere] whitespace-pre-wrap">{value}</dd>
          </div>
        ))}
      </dl>
      <Button
        variant="plain"
        size="none"
        className={`${studioButton({ tone: 'line' })} mt-9 rounded-none`}
        onClick={onReset}
      >
        신청서 다시 작성
      </Button>
    </div>
  )
}
