'use client'

import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Textarea } from '@/lib/components/ui/textarea'
import { TextField } from '@/lib/components/ui/text-field'
import type { SiteContent } from '@/lib/site'
import { PhotoField } from '@/services/admin/_components'

type Step = SiteContent['steps'][number]
const MIN = 2
const MAX = 8

export function StepList({ steps, onChange }: { steps: Step[]; onChange(steps: Step[]): void }) {
  const replace = (index: number, change: Partial<Step>) =>
    onChange(steps.map((step, i) => (i === index ? { ...step, ...change } : step)))
  return (
    <>
      <div className="divide-y divide-border">
        {steps.map((step, index) => (
          <div key={index} className="grid gap-4 py-6 first:pt-0 sm:grid-cols-[180px_1fr]">
            <PhotoField
              label={step.title || `${index + 1}번째 순서`}
              image={step.image}
              onChange={(image) => replace(index, { image })}
            />
            <div className="space-y-4">
              <TextField label={`${index + 1}번째 순서`} required>
                <Input
                  value={step.title}
                  maxLength={16}
                  onChange={(event) => replace(index, { title: event.target.value })}
                />
              </TextField>
              <TextField label="설명" required>
                <Textarea
                  value={step.body}
                  maxLength={160}
                  onChange={(event) => replace(index, { body: event.target.value })}
                />
              </TextField>
              <TextField label="손님이 준비할 것" helperText="없으면 비워 두세요.">
                <Input
                  value={step.ready}
                  maxLength={60}
                  onChange={(event) => replace(index, { ready: event.target.value })}
                />
              </TextField>
              {steps.length > MIN ? (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive-strong"
                  onClick={() => onChange(steps.filter((_, i) => i !== index))}
                >
                  이 순서 빼기
                </Button>
              ) : null}
            </div>
          </div>
        ))}
      </div>
      {steps.length < MAX ? (
        <Button
          variant="outline"
          onClick={() =>
            onChange([...steps, { title: '', body: '', ready: '', image: steps[0].image }])
          }
        >
          순서 추가
        </Button>
      ) : null}
    </>
  )
}
