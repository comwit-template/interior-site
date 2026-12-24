/** 반은 선이고 반은 찬 동그라미. 색은 글자색을 따른다. 탭 아이콘과 관리자에 쓴다. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <circle cx="16" cy="16" r="15" fill="none" stroke="currentColor" strokeWidth="2" />
      <path fill="currentColor" d="M16 1a15 15 0 0 1 0 30z" />
    </svg>
  )
}
