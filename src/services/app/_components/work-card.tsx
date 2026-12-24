'use client'

import Link from 'next/link'
import { siteCopy, type WorkView } from '@/lib/site'
import { Measure } from './measure'
import styles from './work-card.module.css'

/** 완성 사진과 그 폭을 잰 듯한 평수. 가리키면 도면이 스치고 지나간다. */
export function WorkCard({ work }: { work: WorkView }) {
  const plan = work.photos[0]
  const done = work.photos.at(-1)!
  return (
    <Link href={`/works/${work.id}`} className={styles.card}>
      <div className={styles.photo}>
        <img
          src={done.image.url}
          srcSet={done.image.thumb ? `${done.image.thumb} 720w, ${done.image.url} 1448w` : undefined}
          sizes="(max-width: 800px) 100vw, 60vw"
          width={done.image.width}
          height={done.image.height}
          alt={`${work.title} ${done.label}`}
          loading="lazy"
        />
        <img
          className={styles.plan}
          src={plan.image.thumb ?? plan.image.url}
          width={plan.image.width}
          height={plan.image.height}
          alt=""
          loading="lazy"
        />
      </div>
      <Measure>
        {work.size}
        {siteCopy.work.sizeUnit}
      </Measure>
      <h3 className="type-heading">{work.title}</h3>
      <p>
        {work.space} · {work.area}
      </p>
    </Link>
  )
}
