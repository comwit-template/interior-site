'use client'

import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'next/navigation'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Input } from '@/lib/components/ui/input'
import { Textarea } from '@/lib/components/ui/textarea'
import { TextField } from '@/lib/components/ui/text-field'
import { formatPhone, inquirySchema, siteCopy, type WorkView } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { studioButton, useContent } from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { Choices } from './choices'
import { FieldGroup } from './field-group'
import { PhotoPicker, type PickedPhoto } from './photo-picker'
import { PickedWork } from './picked-work'
import { SizeField, type SizeAnswer } from './size-field'

const { form, consent } = siteCopy
/** 화면에 나오는 순서. 잘못 적은 첫 칸으로 옮겨 줄 때 쓴다. */
const ORDER = ['space', 'size', 'condition', 'timing', 'area', 'note', 'phone', 'agreed'] as const
type Field = (typeof ORDER)[number]

const inputLook =
  'rounded-none border-0 border-b border-line-ink/40 bg-transparent px-0 text-[17px] shadow-none placeholder:text-line-soft/70 focus-visible:border-line-ink focus-visible:ring-0'
/** 이름과 오류는 단추 묶음(FieldGroup)과 같은 크기로 맞춘다. */
const field =
  'gap-1! [&_label]:text-[16px] [&_label]:font-medium [&_p]:text-[14px] [&_p]:font-medium'

/** 작업을 보고 왔으면 그 작업의 업종을 미리 골라 둔다. */
export function ContactForm({ from }: { from: WorkView | null }) {
  const { choices } = useContent()
  const wanted = useSearchParams().get('space') ?? from?.space
  const [work, setWork] = useState(from)
  const [space, setSpace] = useState(choices.spaces.find((name) => name === wanted) ?? '')
  const [size, setSize] = useState<SizeAnswer>('')
  const [condition, setCondition] = useState('')
  const [timing, setTiming] = useState('')
  const [area, setArea] = useState('')
  const [note, setNote] = useState('')
  const [phone, setPhone] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [photos, setPhotos] = useState<PickedPhoto[]>([])
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const inquiry = useInquiry((state) => ({
    isSending: state.isSending,
    error: state.error,
    actions: state.actions,
  }))
  /** 답을 바꾸면 그 칸의 오류를 지운다. */
  const answer =
    <T,>(name: Field, set: (value: T) => void) =>
    (value: T) => {
      set(value)
      setErrors((current) => ({ ...current, [name]: undefined }))
    }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = inquirySchema.safeParse({
      workId: work?.id ?? null,
      space,
      size: size === '' ? undefined : size,
      condition,
      timing,
      area,
      note,
      phone,
      agreed,
    })
    if (parsed.success) {
      setErrors({})
      await inquiry.actions.send(
        parsed.data,
        photos.map((photo) => photo.file),
        work?.title ?? null,
      )
      return
    }
    const next: typeof errors = {}
    for (const issue of parsed.error.issues) next[issue.path[0] as Field] ??= issue.message
    setErrors(next)
    const first = ORDER.find((name) => next[name])
    const target = document.getElementById(`field-${first}`)
    target?.scrollIntoView({ block: 'center' })
    target
      ?.querySelector<HTMLElement>('input, textarea, button')
      ?.focus({ preventScroll: true })
  }

  return (
    <form noValidate onSubmit={submit} className="grid gap-13">
      {work ? <PickedWork work={work} onRemove={() => setWork(null)} /> : null}

      <FieldGroup name="space" label={form.space.label} error={errors.space}>
        <Choices options={choices.spaces} value={space} onChange={answer('space', setSpace)} />
      </FieldGroup>

      <FieldGroup name="size" label={form.size.label} error={errors.size}>
        <SizeField
          sizes={choices.sizes}
          value={size}
          invalid={Boolean(errors.size)}
          onChange={answer('size', setSize)}
        />
      </FieldGroup>

      <FieldGroup name="condition" label={form.condition.label} error={errors.condition}>
        <Choices
          options={choices.conditions}
          value={condition}
          onChange={answer('condition', setCondition)}
        />
      </FieldGroup>

      <FieldGroup name="timing" label={form.timing.label} error={errors.timing}>
        <Choices options={choices.timings} value={timing} onChange={answer('timing', setTiming)} />
      </FieldGroup>

      <div id="field-area">
        <TextField label={form.area.label} error={errors.area} className={field}>
          <Input
            className={cn(inputLook, 'h-12')}
            value={area}
            placeholder={form.area.placeholder}
            autoComplete="address-level2"
            onChange={(event) => answer('area', setArea)(event.target.value)}
          />
        </TextField>
      </div>

      <FieldGroup name="photos" label={form.photos.label + ' (선택)'} hint={form.photos.hint}>
        <PhotoPicker photos={photos} onChange={setPhotos} />
      </FieldGroup>

      <div id="field-note">
        <TextField label={form.note.label + ' (선택)'} error={errors.note} className={field}>
          <Textarea
            className={cn(inputLook, 'min-h-24 py-2.5')}
            value={note}
            maxLength={500}
            placeholder={form.note.placeholder}
            onChange={(event) => answer('note', setNote)(event.target.value)}
          />
        </TextField>
      </div>

      <div id="field-phone">
        <TextField label={form.phone.label} error={errors.phone} className={field}>
          <Input
            type="tel"
            className={cn(inputLook, 'h-12')}
            value={phone}
            placeholder={form.phone.placeholder}
            autoComplete="tel"
            onChange={(event) => answer('phone', setPhone)(formatPhone(event.target.value))}
          />
        </TextField>
      </div>

      <div id="field-agreed" className="border-t border-hair pt-6">
        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[16px] font-medium">
          <Checkbox
            checked={agreed}
            onCheckedChange={answer('agreed', setAgreed)}
            className="size-5 rounded-none border-line-ink/50 bg-transparent"
          />
          {consent.label}
        </label>
        {errors.agreed ? (
          <p role="alert" className="mt-1 text-[14px] font-medium text-destructive-strong">
            {errors.agreed}
          </p>
        ) : null}
        <dl className="mt-3 grid gap-1 text-[14px] leading-relaxed text-line-soft">
          {consent.rows.map(([label, value]) => (
            <div key={label} className="flex gap-3">
              <dt className="w-[5.6em] shrink-0">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-[14px] text-line-soft">{consent.note}</p>
      </div>

      <div>
        {inquiry.error ? (
          <p role="alert" className="mb-3 text-[15px] font-medium text-destructive-strong">
            {inquiry.error}
          </p>
        ) : null}
        {sampleSite ? (
          <p className="mb-4 text-[14px] text-line-soft">
            입력 내용은 이 브라우저에만 남습니다. 실제 상담 신청은 접수하지 않습니다.
          </p>
        ) : null}
        <Button
          type="submit"
          variant="plain"
          size="none"
          disabled={inquiry.isSending}
          className={cn(studioButton(), 'w-full rounded-none')}
        >
          {sampleSite ? '신청 내용 미리보기' : inquiry.isSending ? '보내는 중…' : '상담 신청하기'}
          <ArrowRightIcon />
        </Button>
      </div>
    </form>
  )
}
