'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ArrowLeftIcon, ArrowRightIcon } from '@comwit/ui/icons'
import { siteCopy, type WorkView } from '@/lib/site'
import { keepPreviousKey } from '@/lib/state'
import {
  Measure,
  PageTitle,
  planButton,
  StagePhoto,
  StageTabs,
  useSweep,
} from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'
import styles from './work-detail.module.css'

/** 한 자리에서 밀어 보는 사진 수. 나머지는 아래에 크게 이어진다. */
const COMPARED = 3

export default function WorkDetail() {
  const { id } = useParams<{ id?: string }>()
  const work = useWork((state) => ({ detail: state.detail.suspend(id ?? keepPreviousKey) }))
  const item = work.detail.data
  if (!item) return id == null && !work.detail.isSuccess ? null : <WorkNotFound />
  return <Detail key={item.id} item={item} />
}

function Detail({ item }: { item: WorkView }) {
  const stages = item.photos.slice(0, COMPARED)
  const more = item.photos.slice(COMPARED)
  const sweep = useSweep(stages.length)
  return (
    <article>
      <Link href="/works" className={styles.back}>
        <ArrowLeftIcon />
        {siteCopy.nav.works}
      </Link>
      <div className={styles.top}>
        <div className={styles.sheet} {...sweep.frame}>
          <StagePhoto className={styles.photo} stages={stages} title={item.title} sweep={sweep} />
          <StageTabs stages={stages} sweep={sweep} />
        </div>
        <div className={styles.text}>
          <h1>{item.title}</h1>
          <Measure>
            {item.size}
            {siteCopy.work.sizeUnit}
          </Measure>
          <p className={styles.place}>
            {item.space} · {item.area}
          </p>
          <p className="type-body">{item.summary}</p>
          <h2>{siteCopy.work.tasks}</h2>
          <ul>
            {item.tasks.map((task) => (
              <li key={task}>{task}</li>
            ))}
          </ul>
          <Link href={`/contact?work=${item.id}`} className={planButton()}>
            이런 가게로 상담하기
            <ArrowRightIcon />
          </Link>
        </div>
      </div>
      {more.map(({ label, image }) => (
        <figure key={image.url} className={styles.more}>
          <img
            src={image.url}
            alt={`${item.title} ${label}`}
            width={image.width}
            height={image.height}
            loading="lazy"
          />
          <figcaption>{label}</figcaption>
        </figure>
      ))}
    </article>
  )
}

function WorkNotFound() {
  return (
    <>
      <PageTitle title="없는 작업이에요." />
      <div className="px-(--gutter) pb-[14vw]">
        <Link href="/works" className={planButton({ tone: 'line' })}>
          {siteCopy.nav.works} 보기
        </Link>
      </div>
    </>
  )
}

export function WorkDetailSkeleton() {
  return (
    <div aria-hidden="true">
      <div className={styles.back} />
      <div className={styles.top}>
        <div className={styles.sheet}>
          <div className={`${styles.photo} bg-line-ink/10`} />
        </div>
        <div className={styles.text}>
          <div className="h-12 w-4/5 bg-line-ink/10" />
          <div className="mt-6 h-6 w-1/2 bg-line-ink/10" />
          <div className="mt-6 h-28 w-full bg-line-ink/10" />
        </div>
      </div>
    </div>
  )
}
