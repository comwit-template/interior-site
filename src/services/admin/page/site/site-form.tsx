'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Textarea } from '@/lib/components/ui/textarea'
import { toast } from '@/lib/components/ui/toast'
import { TextField } from '@/lib/components/ui/text-field'
import { siteContentSchema, siteCopy, type SiteContent } from '@/lib/site'
import { AdminPageHeader, AdminSection, PhotoSteps } from '@/services/admin/_components'
import { useAdminSite } from '@/services/admin/state/site'
import { ChoiceFields, fromDraft, toDraft } from './choice-fields'
import { StepList } from './step-list'

const COMPANY = [
  ['name', '업체 이름'],
  ['phone', '전화번호'],
  ['area', '시공 지역'],
  ['hours', '영업시간'],
  ['email', '이메일'],
  ['owner', '대표'],
  ['businessNumber', '사업자등록번호'],
  ['license', '면허와 등록 번호'],
  ['address', '주소'],
] as const

/** 비우면 화면에 나오지 않는 칸. */
const OPTIONAL: string[] = ['email', 'hours', 'license']

export function SiteForm({ content }: { content: SiteContent }) {
  const [draft, setDraft] = useState(content)
  const [choices, setChoices] = useState(() => toDraft(content.choices))
  const [error, setError] = useState<string | null>(null)
  const site = useAdminSite((state) => ({ isSaving: state.isSaving, actions: state.actions }))
  const { company, hero, contact } = draft

  /** 한 묶음에서 바뀐 칸만 갈아 끼운다. */
  function patch<K extends 'company' | 'hero' | 'contact'>(
    key: K,
    change: Partial<SiteContent[K]>,
  ) {
    setDraft((current) => ({ ...current, [key]: { ...current[key], ...change } }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = siteContentSchema.safeParse({ ...draft, choices: fromDraft(choices) })
    setError(parsed.success ? null : parsed.error.issues[0].message)
    if (!parsed.success) toast.error(parsed.error.issues[0].message)
    else await site.actions.save(parsed.data)
  }

  const saveButton = (
    <Button type="submit" size="lg" disabled={site.isSaving}>
      {site.isSaving ? '저장 중…' : '저장'}
    </Button>
  )
  return (
    <form noValidate onSubmit={submit} className="space-y-6">
      <AdminPageHeader title="업체 정보와 화면" action={saveButton} />

      <AdminSection title="첫 화면">
        <TextField label="첫 화면 제목" helperText="영어 이름이 가장 잘 어울려요." required>
          <Input
            value={hero.title}
            maxLength={16}
            onChange={(event) => patch('hero', { title: event.target.value })}
          />
        </TextField>
        <TextField label="시공 지역 뒤에 표시할 소개 문구" required>
          <Textarea
            value={hero.body}
            maxLength={90}
            onChange={(event) => patch('hero', { body: event.target.value })}
          />
        </TextField>
        <PhotoSteps
          steps={hero.stages}
          max={3}
          onChange={(stages) => patch('hero', { stages })}
        />
      </AdminSection>

      <AdminSection title="업체 정보">
        <div className="grid gap-4 sm:grid-cols-2">
          {COMPANY.map(([key, label]) => (
            <TextField
              key={key}
              label={label}
              required={!OPTIONAL.includes(key)}
              className={key === 'address' || key === 'license' ? 'sm:col-span-2' : undefined}
            >
              <Input
                value={company[key]}
                onChange={(event) => patch('company', { [key]: event.target.value })}
              />
            </TextField>
          ))}
        </div>
      </AdminSection>

      <AdminSection
        title="상담 신청서 선택 항목"
        description="선택지를 한 줄에 하나씩 입력해 주세요. 기존 문의에는 영향을 주지 않습니다."
      >
        <ChoiceFields draft={choices} onChange={setChoices} />
      </AdminSection>

      <AdminSection title={siteCopy.label.process}>
        <StepList
          steps={draft.steps}
          onChange={(steps) => setDraft((current) => ({ ...current, steps }))}
        />
      </AdminSection>

      <AdminSection title="맨 아래 상담 안내">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="큰 글씨" required>
            <Input
              value={contact.title}
              maxLength={24}
              onChange={(event) => patch('contact', { title: event.target.value })}
            />
          </TextField>
          <TextField label="작은 글씨" required>
            <Input
              value={contact.body}
              maxLength={60}
              onChange={(event) => patch('contact', { body: event.target.value })}
            />
          </TextField>
        </div>
      </AdminSection>

      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-end">{saveButton}</div>
    </form>
  )
}
