'use client'

import { useEffect, useRef } from 'react'
import { Button } from '@/lib/components/ui/button'
import { siteCopy } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { planButton } from '@/services/app/_components'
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
      <h2 ref={title} tabIndex={-1} className="type-title text-[clamp(32px,3.4vw,64px)]! outline-none">
        {sampleSite ? '이렇게 접수돼요.' : '상담을 신청했어요.'}
      </h2>
      <p className="type-body mt-[0.8em]">
        {sampleSite
          ? '견본 홈페이지라 실제로 접수되지 않았어요. 적은 내용은 이 브라우저에만 남아 있어요.'
          : '적어 주신 번호로 연락드릴게요.'}{' '}
        {siteCopy.price}
      </p>
      {sent.failedPhotos ? (
        <p role="alert" className="mt-3 text-[17px] font-bold text-primary">
          사진 {sent.failedPhotos}장은 올리지 못했어요. 통화할 때 알려 주세요.
        </p>
      ) : null}
      <dl className="mt-9 border-t-[1.5px] border-line-ink text-[17px]">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-6 border-b border-hair py-3.5">
            <dt className="shrink-0 text-line-soft">{label}</dt>
            <dd className="text-right font-bold break-words whitespace-pre-wrap">{value}</dd>
          </div>
        ))}
      </dl>
      <Button
        variant="plain"
        size="none"
        className={`${planButton({ tone: 'line' })} mt-9 rounded-none`}
        onClick={onReset}
      >
        다시 신청하기
      </Button>
    </div>
  )
}
