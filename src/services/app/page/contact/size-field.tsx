'use client'

import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { siteCopy } from '@/lib/site'
import styles from './contact.module.css'
import { Room } from './room'

const { form, work } = siteCopy
/** 평수. 빈 글자는 아직 안 고른 것, null 은 모른다는 답이다. */
export type SizeAnswer = number | null | ''

export function SizeField({
  sizes,
  value,
  invalid,
  onChange,
}: {
  sizes: number[]
  value: SizeAnswer
  invalid: boolean
  onChange(value: SizeAnswer): void
}) {
  return (
    <div className={styles.size}>
      <div>
        <div className={styles.choices}>
          {sizes.map((size) => (
            <Button
              key={size}
              variant="plain"
              size="none"
              aria-pressed={value === size}
              onClick={() => onChange(size)}
            >
              {size}
              {work.sizeUnit}
            </Button>
          ))}
          <Button
            variant="plain"
            size="none"
            aria-pressed={value === null}
            onClick={() => onChange(null)}
          >
            {form.size.unknown}
          </Button>
        </div>
        <label className={styles.custom}>
          {form.size.custom}
          <Input
            aria-invalid={invalid || undefined}
            value={value ?? ''}
            inputMode="numeric"
            onChange={(event) => {
              const digits = event.target.value.replace(/\D/g, '').slice(0, 3)
              onChange(digits ? Number(digits) : '')
            }}
          />
          {work.sizeUnit}
        </label>
      </div>
      <div className={styles.inline}>
        <Room size={value || null} />
      </div>
    </div>
  )
}
