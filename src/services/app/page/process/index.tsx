'use client'

import { siteCopy } from '@/lib/site'
import { PageTitle, useContent } from '@/services/app/_components'
import styles from './process.module.css'

export default function ProcessPage() {
  const { steps } = useContent()
  return (
    <>
      <PageTitle title={siteCopy.nav.process} />
      <ol className={styles.steps}>
        {steps.map(({ title, body, ready, image }, index) => (
          <li key={title}>
            <img
              src={image.url}
              width={image.width}
              height={image.height}
              alt={title}
              loading={index ? 'lazy' : 'eager'}
            />
            <div>
              <span aria-hidden="true">{index + 1}</span>
              <h2>{title}</h2>
              <p className="type-body">{body}</p>
              {ready ? (
                <p className={styles.ready}>
                  <b>준비해 주세요</b>
                  {ready}
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </>
  )
}
