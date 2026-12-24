'use client'

/** 안쪽 화면의 큰 영어 제목. */
export function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="type-display px-(--gutter) pt-[max(40px,5vw)] pb-[max(36px,5vw)]">{children}</h1>
  )
}
