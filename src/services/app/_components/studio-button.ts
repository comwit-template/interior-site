import { cva } from 'class-variance-authority'

/** 링크와 버튼이 함께 쓰는 모양. 꼭 눌러야 하는 것만 채우고, 나머지는 밑줄로 둔다. */
export const studioButton = cva(
  'inline-flex items-center justify-between text-[16px] font-medium tracking-[-0.015em] outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-4 focus-visible:ring-offset-transparent [&_svg]:size-[18px]! [&_svg]:stroke-[1.4]',
  {
    variants: {
      tone: {
        solid: 'h-14 gap-10 bg-line-ink px-6 text-paper hover:bg-primary-strong',
        paper: 'h-14 gap-10 bg-paper px-6 text-line-ink hover:bg-white',
        line: 'min-h-11 gap-3 border-b border-current pb-px hover:opacity-60',
      },
    },
    defaultVariants: { tone: 'solid' },
  },
)
