'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ArrowLeftIcon, ArrowRightIcon } from '@comwit/ui/icons'
import { COMPARED, siteCopy, squareMeters, type WorkView } from '@/lib/site'
import { keepPreviousKey } from '@/lib/state'
import { StagePhoto, StageTabs, studioButton, useSweep } from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'
import styles from './work-detail.module.css'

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
      <header className={styles.head}>
        <Link href="/works">
          <ArrowLeftIcon />
          {siteCopy.label.works}
        </Link>
        <h1 className="type-display">{item.title}</h1>
        <p>
          <span>{item.space}</span>
          <span>{item.area}</span>
          <span>
            {item.size}
            {siteCopy.work.sizeUnit} ({squareMeters(item.size)}㎡)
          </span>
        </p>
      </header>
      <div className={styles.sheet} {...sweep.frame}>
        <StagePhoto className={styles.photo} stages={stages} title={item.title} sweep={sweep} />
        <StageTabs stages={stages} sweep={sweep} />
      </div>
      <div className={styles.body} data-photo={more.length > 0}>
        <div>
          <p className="type-title">{item.summary}</p>
          <h2>{siteCopy.work.tasks}</h2>
          <ul>
            {item.tasks.map((task) => (
              <li key={task}>{task}</li>
            ))}
          </ul>
          <Link href={`/contact?work=${item.id}`} className={studioButton()}>
            이 사례로 상담 신청서 작성
            <ArrowRightIcon />
          </Link>
        </div>
        {more.map(({ label, image }) => (
          <img
            key={image.url}
            src={image.url}
            alt={`${item.title} ${label}`}
            width={image.width}
            height={image.height}
            loading="lazy"
          />
        ))}
      </div>
    </article>
  )
}

function WorkNotFound() {
  return (
    <div className={styles.head}>
      <h1 className="type-title">시공 사례를 찾을 수 없습니다.</h1>
      <Link href="/works">
        전체 시공 사례 보기
        <ArrowRightIcon />
      </Link>
    </div>
  )
}

export function WorkDetailSkeleton() {
  return (
    <div aria-hidden="true">
      <div className={styles.head}>
        <div className="mt-11 h-[clamp(60px,10.4vw,190px)] w-3/5 bg-line-ink/8" />
        <div className="mt-4 h-5 w-52 bg-line-ink/8" />
      </div>
      <div className={styles.sheet}>
        <div className={`${styles.photo} bg-line-ink/8`} />
      </div>
    </div>
  )
}
