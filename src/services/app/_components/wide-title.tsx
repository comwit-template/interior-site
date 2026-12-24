'use client'

/** 글꼴에서 잰 글자 폭(글자 크기에 대한 비율). 조금 틀려도 아래 textLength 가 폭을 맞춘다. */
const WIDTHS: [RegExp, number][] = [
  [/[가-힣]/, 0.9],
  [/[W]/, 0.95],
  [/[MOQ]/, 0.8],
  [/[GNm]/, 0.75],
  [/[CH&]/, 0.7],
  [/[ADVUw0]/, 0.64],
  [/[BEXYZbdgopq2-9]/, 0.55],
  [/[FKPRSacehnu]/, 0.49],
  [/[LTvyz1ksx]/, 0.44],
  [/[IJijltfr .,'-]/, 0.25],
]
const widthOf = (letter: string) => WIDTHS.find(([letters]) => letters.test(letter))?.[1] ?? 0.6

/** 첫 글자의 왼쪽과 끝 글자의 오른쪽에 글꼴이 비워 둔 폭. 이만큼 당겨야 사진과 끝이 맞는다. */
const gapOf = (letter: string, straight: RegExp) =>
  straight.test(letter) ? 0.084 : /[ATVWXYZvwxyz]/.test(letter) ? 0.015 : 0.05

/** 글자 크기의 이 배보다 짧은 이름은 폭을 채우지 않고 왼쪽에 둔다. */
const SHORTEST = 3.6

/** 폭 1000 에 꽉 차는 글자 크기와, 대문자(한글)의 위 끝에서 아래 끝까지의 높이. */
function measure(title: string) {
  const width = [...title].reduce((sum, letter) => sum + widthOf(letter), 0)
  // 아주 짧은 이름까지 폭을 채우면 글자가 사진을 다 덮는다.
  const fills = width >= SHORTEST
  const size = 1000 / Math.max(width, SHORTEST)
  return { fills, size, height: size * (/[가-힣]/.test(title) ? 0.86 : 0.7) }
}
/** 폭에 대한 높이의 비율. 글씨의 절반만큼 자리를 비울 때 쓴다. */
export const titleRatio = (title: string) => measure(title).height / 1000

/** 놓인 자리의 폭을 꽉 채우는 글씨. 상자의 높이는 글자의 높이와 같다. */
export function WideTitle({ children }: { children: string }) {
  const { fills, size, height } = measure(children)
  const left = size * gapOf(children[0], /[BDEFHIKLMNPRbhiklmnpr]/)
  const right = size * gapOf(children.at(-1)!, /[HIJMNUadhilmnqu]/)
  return (
    <svg data-wide-title="" viewBox={`0 0 1000 ${height}`} aria-hidden="true">
      <text
        x={-left}
        y={size * (height / size === 0.7 ? 0.7 : 0.78)}
        textLength={fills ? 1000 + left + right : undefined}
        fontSize={size}
        fontWeight="300"
        fill="currentColor"
        style={{ fontFamily: 'var(--font-studio)' }}
      >
        {children}
      </text>
    </svg>
  )
}
