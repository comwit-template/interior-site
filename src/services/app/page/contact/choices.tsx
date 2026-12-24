'use client'

import { Button } from '@/lib/components/ui/button'
import styles from './contact.module.css'

/** 하나만 고르는 칸들. 도면의 표처럼 칸이 맞붙어 있다. */
export function Choices({
  options,
  value,
  onChange,
}: {
  options: readonly string[]
  value: string
  onChange(value: string): void
}) {
  return (
    <div className={styles.choices}>
      {options.map((option) => (
        <Button
          key={option}
          variant="plain"
          size="none"
          aria-pressed={option === value}
          onClick={() => onChange(option)}
        >
          {option}
        </Button>
      ))}
    </div>
  )
}
