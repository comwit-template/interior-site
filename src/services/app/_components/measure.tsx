'use client'

import styles from './measure.module.css'

/** 치수선. 사진이나 칸의 폭을 재듯 양 끝에 빗금을 긋고 가운데에 크기를 적는다. */
export function Measure({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.measure}>
      <span>{children}</span>
    </div>
  )
}
