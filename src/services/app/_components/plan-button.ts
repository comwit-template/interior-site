import { cva } from 'class-variance-authority'

/** 링크와 버튼이 함께 쓰는 네모난 단추. 도면의 칸처럼 모서리가 곧다. */
export const planButton = cva(
  'inline-flex h-14 items-center justify-between gap-6 border-[1.5px] px-6 text-[17px] font-bold tracking-[-0.02em] transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-line-ink focus-visible:ring-offset-3 [&_svg]:size-5',
  {
    variants: {
      tone: {
        brick: 'border-primary bg-primary text-white hover:border-line-ink hover:bg-line-ink',
        line: 'border-line-ink text-line-ink hover:bg-line-ink hover:text-paper',
      },
    },
    defaultVariants: { tone: 'brick' },
  },
)
