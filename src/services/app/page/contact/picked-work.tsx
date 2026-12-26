'use client'

import { XIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { finished, siteCopy, workLine, type WorkView } from '@/lib/site'
import styles from './contact.module.css'

/** 작업을 보고 온 손님에게 무엇을 보고 왔는지 보여 준다. 뺄 수 있다. */
export function PickedWork({ work, onRemove }: { work: WorkView; onRemove(): void }) {
  const { image, label } = finished(work)
  return (
    <div className={styles.picked}>
      <img
        src={image.thumb ?? image.url}
        width={image.width}
        height={image.height}
        alt={`${work.title} ${label}`}
      />
      <div>
        <p>{siteCopy.form.work.label}</p>
        <strong>{work.title}</strong>
        <span>{workLine(work)}</span>
      </div>
      <Button variant="plain" size="none" aria-label="참고할 시공 사례 빼기" onClick={onRemove}>
        <XIcon />
      </Button>
    </div>
  )
}
