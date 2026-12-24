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
import { planButton, useContent } from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { Choices } from './choices'
import { ContactHeader } from './contact-header'
import { FieldGroup } from './field-group'
import { PhotoPicker, type PickedPhoto } from './photo-picker'
import { PickedWork } from './picked-work'
import { SizeField, type SizeAnswer } from './size-field'

const { form, consent } = siteCopy
/** 화면에 나오는 순서. 잘못 적은 첫 칸으로 옮겨 줄 때 쓴다. */
const ORDER = ['space', 'size', 'condition', 'timing', 'area', 'note', 'phone', 'agreed'] as const
type Field = (typeof ORDER)[number]

const inputLook = 'rounded-none border-[1.5px] border-line-ink bg-white px-4 text-[18px]'
/** 이름과 오류는 단추 묶음(FieldGroup)과 같은 크기로 맞춘다. */
const field =
  'gap-3! [&_label]:text-[19px] [&_label]:font-bold [&_p]:text-[15px] [&_p]:font-semibold'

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
    <>
      <ContactHeader size={size || null} />
      <form noValidate onSubmit={submit} className="grid gap-11">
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
            className={cn(inputLook, 'h-14')}
            value={area}
            placeholder={form.area.placeholder}
            autoComplete="address-level2"
            onChange={(event) => answer('area', setArea)(event.target.value)}
          />
        </TextField>
      </div>

      <FieldGroup name="photos" label={form.photos.label} hint={form.photos.hint}>
        <PhotoPicker photos={photos} onChange={setPhotos} />
      </FieldGroup>

      <div id="field-note">
        <TextField label={form.note.label} error={errors.note} className={field}>
          <Textarea
            className={cn(inputLook, 'min-h-28 py-3')}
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
            className={cn(inputLook, 'h-14')}
            value={phone}
            placeholder={form.phone.placeholder}
            autoComplete="tel"
            onChange={(event) => answer('phone', setPhone)(formatPhone(event.target.value))}
          />
        </TextField>
      </div>

      <div id="field-agreed" className="border-t-[1.5px] border-line-ink pt-5">
        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[18px] font-bold">
          <Checkbox
            checked={agreed}
            onCheckedChange={answer('agreed', setAgreed)}
            className="size-6 rounded-none border-line-ink bg-white"
          />
          {consent.label}
        </label>
        {errors.agreed ? (
          <p role="alert" className="mt-1 text-[15px] font-semibold text-primary">
            {errors.agreed}
          </p>
        ) : null}
        <dl className="mt-3 grid gap-1 text-[15px] leading-relaxed text-line-soft">
          {consent.rows.map(([label, value]) => (
            <div key={label} className="flex gap-3">
              <dt className="w-[5.6em] shrink-0 font-bold">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-[15px] text-line-soft">{consent.note}</p>
      </div>

      <div>
        {inquiry.error ? (
          <p role="alert" className="mb-3 text-[16px] font-bold text-primary">
            {inquiry.error}
          </p>
        ) : null}
        {sampleSite ? (
          <p className="mb-3 text-[16px] font-semibold">
            견본 홈페이지예요. 상담은 이 브라우저에만 남고 실제로 접수되지 않아요.
          </p>
        ) : null}
        <Button
          type="submit"
          variant="plain"
          size="none"
          disabled={inquiry.isSending}
          className={cn(planButton(), 'h-16 w-full rounded-none text-[19px] [&_svg]:size-5!')}
        >
          {inquiry.isSending ? '보내는 중…' : '상담 신청하기'}
          <ArrowRightIcon />
        </Button>
      </div>
      </form>
    </>
  )
}
