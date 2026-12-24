import Link from "next/link";

import { studioButton } from "@/services/app/_components/studio-button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-start justify-center gap-6 bg-paper px-[8vw] text-line-ink">
      <h1 className="type-title">없는 페이지예요.</h1>
      <p className="type-body">주소가 바뀌었거나 지워진 페이지일 수 있어요.</p>
      <Link href="/" className={studioButton()}>
        홈으로 가기
      </Link>
    </main>
  );
}
