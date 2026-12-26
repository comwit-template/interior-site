'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import type { CSSProperties } from 'react'
import { studioButton, StagePhoto, StageTabs, useContent, useSweep, titleRatio, WideTitle } from '@/services/app/_components'
import styles from './home.module.css'

/** 이름이 종이와 사진에 반씩 걸친다. 도면 위에서는 먹색, 불 켜진 가게 위에서는 종이색이다. */
export function Hero() {
  const { hero, company } = useContent()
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
      <div className={styles.intro}>
        <p>{company.area} {hero.body}</p>
        <Link href="/works" className={studioButton({ tone: 'line' })}>
          업종별 시공 사례 보기
          <ArrowRightIcon />
        </Link>
      </div>
    </>
  )
}
