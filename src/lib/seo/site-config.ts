/**
 * Shared site SEO configuration (single source of truth).
 *
 * Changing these values updates global metadata, OG, Twitter, and JSON-LD.
 * Use buildMetadata({ ... }) for individual page overrides.
 */
export const siteConfig = {
  /** Site/service name used by the title template, siteName, and JSON-LD. */
  name: "HALFLIGHT",
  /** Default title. */
  title: "HALFLIGHT | 상가 인테리어 스튜디오",
  /** Default description for search results and OG. */
  description:
    "서울·경기·인천 상업 공간 설계·시공. 카페, 식당, 미용실, 사무실, 옷가게의 시공 사례를 업종과 평수로 찾고 도면부터 완공까지 비교할 수 있습니다.",
  /** OG image path: public/og.png (recommended: 1200×630). */
  ogImage: "/og.png",
  /** Content language/region (e.g. ko_KR, en_US). */
  locale: "ko_KR",
  /** <html lang> value (e.g. ko, en). */
  lang: "ko",
  /** Twitter handle, including @. Leave empty when unavailable. */
  twitterHandle: "",
} as const;

export type SiteConfig = typeof siteConfig;
