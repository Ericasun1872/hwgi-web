import Image from "next/image";
import Link from "next/link";
import { ContestHomePopup } from "@/components/ContestHomePopup";
import { JanuaryGreetingPopup } from "@/components/JanuaryGreetingPopup";
import { CtaLink } from "@/components/CtaLink";
import { HeroSalonBackdrop } from "@/components/HeroSalonBackdrop";
import { JsonLd } from "@/components/JsonLd";
import { NoticesSection } from "@/components/NoticesSection";
import { SponsorsHomeSection } from "@/components/SponsorsHomeSection";
import { organizationJsonLd } from "@/lib/seo";
import {
  HERO_TITLE_EN,
  HERO_TITLE_KO,
  SITE_NAME_EN,
  SITE_NAME_KO,
  SITE_TAGLINE_EN,
  SITE_TAGLINE_KO_LINES,
} from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <ContestHomePopup />
      <JanuaryGreetingPopup />

      <section className="hero" aria-label="소개">
        <HeroSalonBackdrop />
        <div className="hero__vignette" aria-hidden />
        <div className="hero__content">
          <p className="hero__eyebrow">{SITE_NAME_EN}</p>
          <div className="hero__logo">
            <Image
              src="/logo.png"
              alt="한국작가회의"
              width={220}
              height={220}
              priority
              className="hero__logo-img"
            />
          </div>
          <h1 className="hero__brand">{SITE_NAME_KO}</h1>
          <p className="hero__headline">{HERO_TITLE_KO}</p>
          <p className="hero__en">{HERO_TITLE_EN}</p>
          <p className="hero__tagline">
            {SITE_TAGLINE_KO_LINES.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
          <p className="hero__tagline-en">{SITE_TAGLINE_EN}</p>
          <div className="hero__ctas">
            <CtaLink href="/about" variant="primary">
              지회 소개 보기
            </CtaLink>
            <CtaLink href="/boards" variant="ghost">
              회원 작품 읽기
            </CtaLink>
          </div>
        </div>
      </section>

      <section className="home-notices-wrap">
        <NoticesSection />
      </section>

      <section className="home-salon" aria-label="바로가기">
        <header className="home-salon__header">
          <p>따뜻한 불빛 아래, 글이 모이는 자리</p>
          <h2>문학의 방</h2>
        </header>
        <div className="home-spotlight">
          <Link className="spotlight-link" href="/contest">
            <span className="spotlight-link__mark" aria-hidden>
              I
            </span>
            <h2>
              문학 공모전
              <small>Literary Contest</small>
            </h2>
            <p>수상자 발표를 확인하세요.</p>
          </Link>
          <Link className="spotlight-link" href="/events">
            <span className="spotlight-link__mark" aria-hidden>
              II
            </span>
            <h2>
              정기 모임 · 행사
              <small>Gatherings &amp; Events</small>
            </h2>
            <p>줌 모임과 워크숍 소식을 전합니다.</p>
          </Link>
          <Link className="spotlight-link" href="/boards">
            <span className="spotlight-link__mark" aria-hidden>
              III
            </span>
            <h2>
              회원 작품
              <small>Member Boards</small>
            </h2>
            <p>시·디카시·수필·시조를 읽어 보세요.</p>
          </Link>
        </div>
      </section>

      <SponsorsHomeSection />
    </>
  );
}
