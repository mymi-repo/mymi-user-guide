import React from 'react';
import OriginalSiteMetadata from '@theme-original/SiteMetadata';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {Context} from '@docusaurus/core/lib/client/docusaurusContext';
import {useLocation} from '@docusaurus/router';

// Docusaurus 3.10은 없는 번역에도 hreflang을 만든다. 블로그에서 실제 번역이 있는 글만 서로 연결한다.
// 이 provider는 메타데이터 안에만 적용해서 사이트의 언어·라우팅과 가이드에는 영향을 주지 않는다.
export default function SiteMetadata() {
  const context = useDocusaurusContext();
  const {pathname} = useLocation();
  const translated = context.siteConfig.customFields?.blogTranslatedPosts;
  if (!translated) return <OriginalSiteMetadata />;
  // translated: {언어: [그 언어로 낸 글 슬러그]}. 첫 화면은 모든 언어에 있고, 글은 그 글을 낸 언어에만 있다(2026-11-13 일본어·영어는 1편).
  const slug = pathname.replace(new RegExp(`^/blog(?:/(?:${Object.keys(translated).join('|')})(?=/|$))?/?`), '').replace(/\/$/, '');
  // 그 언어로 새로 쓴 글(2026-11-28 번체 대만용 글)은 한국어판이 없다. 한국어 · 다른 언어 주소를 빼고, x-default 도 자기 주소로 둔다
  // (Docusaurus 3.10 은 언어마다 localeConfig.baseUrl 로 주소를 만들고 x-default 만 defaultLocale 을 쓴다)
  // 한국어 글도 짝으로 정한 글만 다른 언어와 잇는다 — 슬러그가 우연히 같은 다른 언어 글을 번역으로 내세우지 않게
  const current = context.i18n.currentLocale;
  const paired = slug === '' || context.siteConfig.customFields?.blogPairedWithKorean?.includes(slug);
  const hasKorean = current === 'ko' || paired;
  const localeConfigs = Object.fromEntries(
    Object.entries(context.i18n.localeConfigs).filter(([locale]) => locale === current || (hasKorean && (locale === 'ko' || (paired && (slug === '' || translated[locale]?.includes(slug)))))),
  );
  const defaultLocale = hasKorean ? context.i18n.defaultLocale : current;
  return (
    <Context.Provider value={{...context, i18n: {...context.i18n, defaultLocale, localeConfigs}}}>
      <OriginalSiteMetadata />
    </Context.Provider>
  );
}
