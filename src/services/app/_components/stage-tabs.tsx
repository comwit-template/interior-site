'use client'

import { Button } from '@/lib/components/ui/button'
import type { WorkView } from '@/lib/site'
import styles from './stage-tabs.module.css'
import type { Sweep } from './use-sweep'

/** 한 단계만 가득 보는 단추. 도면, 공사 중, 완성 순서다. */
export function StageTabs({ stages, sweep }: { stages: WorkView['photos']; sweep: Sweep }) {
  return (
    <div className={styles.tabs} role="group" aria-label="단계 골라 보기">
      {stages.map(({ label, image }, index) => (
        <Button
          key={image.url}
          variant="plain"
          size="none"
          aria-pressed={sweep.stage === index}
          onClick={() => sweep.show(index)}
        >
          {label}
        </Button>
      ))}
      <p>선을 밀어 보세요</p>
    </div>
  )
}
