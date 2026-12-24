'use client'

import { useRef, type KeyboardEvent, type PointerEvent } from 'react'
import type { WorkView } from '@/lib/site'
import { cn } from '@/lib/utils'
import styles from './stage-photo.module.css'
import type { Edge, Sweep } from './use-sweep'

/** 이만큼 옆으로 움직여야 밀기로 본다. 위아래로 넘길 때 선이 따라오지 않는다. */
const START = 6
const STEP: Record<string, number> = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }

/** 같은 자리의 도면, 공사 중, 완성을 두 선으로 밀어 비교한다. 사진이 두 장이면 선도 하나다. */
export function StagePhoto({
  stages,
  title,
  sweep,
  className,
  children,
}: {
  stages: WorkView['photos']
  title: string
  sweep: Sweep
  className?: string
  /** 단계마다 사진 위에 똑같이 겹쳐 놓는 것. 색은 단계가 정한다. */
  children?: React.ReactNode
}) {
  const start = useRef<{ x: number; edge: Edge | null } | null>(null)
  const { done, draft, single } = sweep

  const at = (event: PointerEvent<HTMLDivElement>) => {
    const { left, width } = event.currentTarget.getBoundingClientRect()
    return ((event.clientX - left) / width) * 100
  }
  /** 가까운 선을 잡는다. 두 선이 붙어 있으면 움직이는 쪽의 선을 잡는다. */
  function nearest(from: number, to: number): Edge {
    if (single) return 'done'
    if (done === draft) return to < done ? 'draft' : 'done'
    return Math.abs(from - draft) <= Math.abs(from - done) ? 'draft' : 'done'
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const from = start.current
    if (!from) return
    if (!from.edge) {
      if (Math.abs(event.clientX - from.x) < START) return
      const { left, width } = event.currentTarget.getBoundingClientRect()
      from.edge = nearest(((from.x - left) / width) * 100, at(event))
      event.currentTarget.setPointerCapture(event.pointerId)
      sweep.setDragging(true)
    }
    sweep.move(from.edge, at(event))
  }
  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    // 밀지 않고 누르기만 했으면 가까운 선이 그 자리로 온다.
    if (start.current && !start.current.edge) sweep.move(nearest(at(event), at(event)), at(event))
    release()
  }
  function release() {
    start.current = null
    sweep.setDragging(false)
  }
  const press = (edge: Edge) => (event: KeyboardEvent) => {
    const to = event.key === 'Home' ? 0 : event.key === 'End' ? 100 : null
    if (to === null && !STEP[event.key]) return
    event.preventDefault()
    sweep.move(edge, to ?? sweep[edge] + STEP[event.key])
  }

  const last = stages.length - 1
  const knobs = single
    ? [{ edge: 'done' as const, before: stages[0], after: stages[last] }]
    : [
        { edge: 'draft' as const, before: stages[0], after: stages[1] },
        { edge: 'done' as const, before: stages[1], after: stages[last] },
      ]
  return (
    <div
      className={cn(styles.photo, className)}
      onPointerDown={(event) => {
        if (event.isPrimary && event.button === 0) start.current = { x: event.clientX, edge: null }
      }}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={release}
      onPointerLeave={() => {
        if (!start.current?.edge) start.current = null
      }}
    >
      {stages.map(({ label, image }, index) => (
        <div key={image.url} className={styles.layer} data-stage={index === last ? 'done' : index ? 'draft' : 'plan'}>
          <img
            src={image.url}
            width={image.width}
            height={image.height}
            alt={`${title} ${label}`}
            fetchPriority="high"
            draggable="false"
          />
          {children}
        </div>
      ))}
      {knobs.map(({ edge, before, after }) => (
        <div
          key={edge}
          role="slider"
          tabIndex={0}
          aria-label={`${before.label}과 ${after.label} 경계`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(sweep[edge])}
          aria-valuetext={`왼쪽 ${Math.round(sweep[edge])}%까지 ${before.label}`}
          className={styles.edge}
          data-edge={edge}
          onKeyDown={press(edge)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
            <path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4" />
          </svg>
        </div>
      ))}
    </div>
  )
}
