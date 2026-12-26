'use client'

import { useSite } from '@/services/app/state/site'
import styles from '@/services/app/_components/site.module.css'
import { CallDock } from './call-dock'
import { Footer } from './footer'
import { Header } from './header'

export function AppLayoutClient({ children }: { children: React.ReactNode }) {
  const site = useSite((state) => ({ content: state.content.suspend() }))
  // 실제 모드로 바꿨는데 견본을 옮기지 않은 경우뿐이다. open-site 스킬의 순서를 지키면 나오지 않는다.
  if (!site.content.data)
    return (
      <main className="grid min-h-dvh place-items-center bg-paper px-6 text-center text-line-ink">
        <h1 className="text-title-lg">현재 사이트를 이용할 수 없습니다.</h1>
      </main>
    )
  return (
    <div className={styles.site} id="top">
      <Header />
      <main>{children}</main>
      <Footer />
      <CallDock />
    </div>
  )
}
