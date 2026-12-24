'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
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
  ['area', '공사하러 가는 지역'],
  ['email', '이메일'],
  ['owner', '대표'],
  ['businessNumber', '사업자등록번호'],
  ['license', '면허와 등록 번호'],
  ['address', '주소'],
] as const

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
        <div className="grid gap-4 sm:grid-cols-2">
          {([0, 1] as const).map((index) => (
            <TextField key={index} label={index ? '큰 글씨 둘째 줄' : '큰 글씨 첫째 줄'} required>
              <Input
                value={hero.headline[index]}
                maxLength={index ? 8 : 6}
                onChange={(event) => {
                  const headline: [string, string] = [...hero.headline]
                  headline[index] = event.target.value
                  patch('hero', { headline })
                }}
              />
            </TextField>
          ))}
        </div>
        <TextField label="사진 이름" required>
          <Input
            value={hero.caption}
            maxLength={24}
            onChange={(event) => patch('hero', { caption: event.target.value })}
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
              required={key !== 'email' && key !== 'license'}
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
        title="상담에서 고르는 답"
        description="한 줄에 하나씩 적어 주세요. 이미 받은 문의는 바뀌지 않아요."
      >
        <ChoiceFields draft={choices} onChange={setChoices} />
      </AdminSection>

      <AdminSection title={siteCopy.nav.process}>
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
