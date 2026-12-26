'use client'

import { Input } from '@/lib/components/ui/input'
import { Textarea } from '@/lib/components/ui/textarea'
import { TextField } from '@/lib/components/ui/text-field'
import { siteCopy, type SiteContent } from '@/lib/site'

type Choices = SiteContent['choices']
/** 적는 동안에는 글자 그대로 두고, 저장할 때 한 줄씩 나눈다. */
export type ChoiceDraft = Record<keyof Choices, string>

const { form, work } = siteCopy
const LISTS = [
  ['spaces', form.space.name],
  ['conditions', form.condition.name],
  ['timings', form.timing.name],
  ['sizes', work.size],
] as const
const lines = (text: string) => text.split('\n').map((line) => line.trim()).filter(Boolean)
const numbers = (list: string[]) => list.map((line) => Number(line.replace(/평$/, '')))

export const toDraft = (choices: Choices): ChoiceDraft => ({
  spaces: choices.spaces.join('\n'),
  conditions: choices.conditions.join('\n'),
  timings: choices.timings.join('\n'),
  sizes: choices.sizes.join('\n'),
  sizeSteps: choices.sizeSteps.join('\n'),
})
export const fromDraft = (draft: ChoiceDraft) => ({
  spaces: lines(draft.spaces),
  conditions: lines(draft.conditions),
  timings: lines(draft.timings),
  sizes: numbers(lines(draft.sizes)),
  sizeSteps: numbers(lines(draft.sizeSteps)),
})

export function ChoiceFields({
  draft,
  onChange,
}: {
  draft: ChoiceDraft
  onChange(draft: ChoiceDraft): void
}) {
  const steps = draft.sizeSteps.split('\n')
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {LISTS.map(([key, label]) => (
          <TextField key={key} label={label} required>
            <Textarea
              rows={5}
              value={draft[key]}
              onChange={(event) => onChange({ ...draft, [key]: event.target.value })}
            />
          </TextField>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {[0, 1].map((index) => (
          <TextField
            key={index}
            label={index ? '큰 가게는 몇 평부터' : '작은 가게는 몇 평 미만'}
            helperText="시공 사례의 평수 필터 기준입니다."
            required
          >
            <Input
              value={steps[index] ?? ''}
              inputMode="numeric"
              onChange={(event) => {
                const next = [steps[0] ?? '', steps[1] ?? '']
                next[index] = event.target.value.replace(/\D/g, '').slice(0, 3)
                onChange({ ...draft, sizeSteps: next.join('\n') })
              }}
            />
          </TextField>
        ))}
      </div>
    </>
  )
}
