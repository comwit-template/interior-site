'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { StagePhoto, StageTabs, useContent, useSweep } from '@/services/app/_components'
import styles from './home.module.css'

/** 정면 도면 한 장이 가게가 된다. 큰 글씨도 같은 선을 따라 외곽선, 빗금, 꽉 찬 글자로 바뀐다. */
export function Hero() {
  const { hero } = useContent()
  const sweep = useSweep(hero.stages.length)
  const words = hero.headline.map((line) => <span key={line}>{line}</span>)
  return (
    <section className={styles.hero} {...sweep.frame}>
      <div className={styles.headline}>
        <h1>{words}</h1>
        <div className={styles.draft} aria-hidden="true">
          {words}
        </div>
        <div className={styles.done} aria-hidden="true">
          {words}
        </div>
      </div>
      <StagePhoto
        className={styles.front}
        stages={hero.stages}
        title={hero.caption}
        sweep={sweep}
      />
      <div className={styles.block}>
        <StageTabs stages={hero.stages} sweep={sweep} />
        <p>{hero.caption}</p>
        <Link href="/works">
          {siteCopy.nav.works} 보기
          <ArrowRightIcon />
        </Link>
      </div>
    </section>
  )
}
