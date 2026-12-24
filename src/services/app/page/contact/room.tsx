'use client'

import { floorOf, siteCopy } from '@/lib/site'
import { Measure } from '@/services/app/_components'
import styles from './contact.module.css'

const { sizeUnit } = siteCopy.work
/** 도면지의 폭은 12m 로 본다. 더 넓은 가게는 꽉 채우고 칸을 촘촘하게 그린다. */
const SHEET = 12

/** 고른 평수를 네모난 방으로 그린다. 바닥 한 칸이 가로세로 1m 라서 크기를 눈으로 가늠할 수 있다. */
export function Room({ size }: { size: number | null }) {
  const { area, side } = floorOf(size ?? 10)
  return (
    <div className={styles.room} data-empty={size === null} aria-live="polite">
      <div className={styles.walls} style={{ width: `${(Math.min(side, SHEET) / SHEET) * 100}%` }}>
        <div style={{ backgroundSize: `${100 / side}% ${100 / side}%` }} />
        {size === null ? null : <Measure>약 {side}m</Measure>}
      </div>
      {size === null ? (
        <p>평수를 고르면 크기를 그려 드려요.</p>
      ) : (
        <p>
          {size}
          {sizeUnit}은 약 {area}㎡예요. 네모난 가게라면 한쪽 벽이 {side}m쯤이고, 바닥 한 칸이
          1m예요.
        </p>
      )}
    </div>
  )
}
