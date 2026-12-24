'use client'

import { useState, type CSSProperties } from 'react'

/** 왼쪽부터 도면, 공사 중, 완성이다. draft 는 도면이 끝나는 자리, done 은 완성이 시작되는 자리(%). */
export type Edge = 'draft' | 'done'
export type Sweep = ReturnType<typeof useSweep>

const clamp = (value: number) => Math.min(100, Math.max(0, value))

/** 단계 사진을 가르는 두 선. 사진이 두 장이면 두 선이 붙어 하나처럼 움직인다. */
export function useSweep(count: number) {
  const single = count < 3
  const [edges, setEdges] = useState(single ? { draft: 50, done: 50 } : { draft: 30, done: 54 })
  const [dragging, setDragging] = useState(false)
  const [touched, setTouched] = useState(false)

  /** 한 선이 다른 선을 지나치면 함께 밀고 간다. */
  function move(edge: Edge, value: number) {
    const to = clamp(value)
    setTouched(true)
    setEdges(({ done, draft }) =>
      single
        ? { draft: to, done: to }
        : edge === 'draft'
          ? { draft: to, done: Math.max(done, to) }
          : { draft: Math.min(draft, to), done: to },
    )
  }
  /** 한 단계만 가득 보여 준다. */
  function show(stage: number) {
    setTouched(true)
    setEdges({ draft: stage === 0 ? 100 : 0, done: stage === count - 1 ? 0 : 100 })
  }
  const { done, draft } = edges
  const stage = done === 0 ? count - 1 : draft === 100 ? 0 : draft === 0 && done === 100 ? 1 : null

  return {
    ...edges,
    single,
    stage,
    move,
    show,
    setDragging,
    /** 사진과, 선을 함께 쓰는 바깥 상자에 붙인다. */
    frame: {
      style: { '--done': `${done}%`, '--draft': `${draft}%` } as CSSProperties,
      'data-dragging': dragging,
      'data-touched': touched,
    },
  }
}
