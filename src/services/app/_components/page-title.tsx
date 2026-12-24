'use client'

/** 안쪽 화면의 제목. 오른쪽에 짧은 말이나 단추를 둘 수 있다. */
export function PageTitle({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 px-(--gutter) pt-[max(36px,4.6vw)] pb-[max(24px,2.6vw)]">
      <h1 className="type-title">{title}</h1>
      {children}
    </header>
  )
}
