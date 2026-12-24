/** 반은 도면이고 반은 다 지은 네모. 색은 글자색을 따른다. 탭 아이콘과 공유 이미지도 이 모양을 쓴다. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path fill="currentColor" d="M0 0h32v32H0zm3 3v26h11.5V3z" fillRule="evenodd" />
    </svg>
  )
}
