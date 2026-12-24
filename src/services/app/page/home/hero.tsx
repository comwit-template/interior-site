'use client'

import type { CSSProperties } from 'react'
import { StagePhoto, StageTabs, useContent, useSweep, titleRatio, WideTitle } from '@/services/app/_components'
import styles from './home.module.css'

/** 이름이 종이와 사진에 반씩 걸친다. 도면 위에서는 먹색, 불 켜진 가게 위에서는 종이색이다. */
export function Hero() {
  const { hero } = useContent()
  const sweep = useSweep(hero.stages.length)
  return (
    <>
      <section className={styles.hero} {...sweep.frame}>
        <h1 style={{ '--half': `${titleRatio(hero.title) * 50}%` } as CSSProperties}>
          <span className="sr-only">{hero.title}</span>
          <WideTitle>{hero.title}</WideTitle>
        </h1>
        <StagePhoto className={styles.front} stages={hero.stages} title={hero.title} sweep={sweep}>
          <WideTitle>{hero.title}</WideTitle>
        </StagePhoto>
        <StageTabs stages={hero.stages} sweep={sweep} />
      </section>
      <p className={`type-title ${styles.intro}`}>{hero.body}</p>
    </>
  )
}
