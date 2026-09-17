import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { Logo } from '@libs/react-shared/ui/logo'
import { useTranslation } from '@/hooks/use-translation'

interface BadgeBase {
  href: string
  title?: string
  rel?: string
  anchorClassName?: string
}

/** An image badge hotlinked from the directory, or an inline-markup badge. */
type Badge = BadgeBase &
  (
    | { src: string; alt: string; width: number; height: number; className?: string }
    | { content: ReactNode }
  )

/**
 * Site-wide footer for all (root) pages: logo, legal navigation, copyright,
 * and a single-row, horizontally scrollable strip of directory badges.
 * Rendered by the (root) layout; admin uses its own layout and is unaffected.
 */
export function SiteFooter() {
  const { t } = useTranslation()

  // Newest badge first. Display dimensions assume a uniform 40px height (h-10).
  const badges: Badge[] = [
    {
      href: 'https://openhunts.com',
      src: 'https://cdn.openhunts.com/badges/club.webp',
      alt: t.home.footer.openHuntsClubMember,
      title: t.home.footer.openHuntsTitle,
      width: 185,
      height: 40,
    },
    {
      href: 'https://launched.tools/tools/qbotoexcel',
      anchorClassName: 'inline-flex shrink-0 items-center gap-2 rounded-[10px] border border-[#D4D7C9] bg-white px-3 py-2',
      content: (
        <>
          <span className="flex size-[22px] items-center justify-center rounded-md bg-[#C6F94E]">
            <svg width="13" height="13" viewBox="128 120 264 264" aria-hidden="true">
              <path d="M214 120 L392 120 L392 298 Z" fill="#15170F" />
              <path d="M156 356 L322 190" stroke="#15170F" strokeWidth="78" fill="none" />
            </svg>
          </span>
          <span className="flex flex-col leading-[1.2]">
            <span className="text-xs font-bold text-[#15170F]">{t.home.footer.featuredOnLaunchedTools}</span>
            <span className="text-[10px] text-[#878C79]">{t.home.footer.launchedToolsReviewed}</span>
          </span>
        </>
      ),
    },
    {
      href: 'https://uno.directory',
      src: 'https://uno.directory/uno-directory.svg',
      alt: t.home.footer.listedOnUnoDirectory,
      width: 133,
      height: 40,
    },
    {
      href: 'https://aiagentsdirectory.com/agent/qbotoexcel',
      src: 'https://aiagentsdirectory.com/featured-badge.svg?v=2024',
      alt: t.home.footer.featuredOnAiAgentsDirectory,
      title: t.home.footer.aiAgentsDirectoryTitle,
      width: 160,
      height: 40,
    },
    {
      href: 'https://dang.ai',
      src: 'https://assets.dang.ai/badges/dang-verified-light.png',
      alt: t.home.footer.verifiedOnDang,
      width: 111,
      height: 40,
    },
    {
      href: 'https://sellwithboost.com',
      src: 'https://sellwithboost.com/badge/listing.svg',
      alt: t.home.footer.listedOnSellWithBoost,
      rel: 'noopener noreferrer nofollow',
      width: 160,
      height: 40,
    },
    {
      href: 'https://submitaitools.org',
      src: 'https://submitaitools.org/static_submitaitools/images/submitaitools.png',
      alt: t.home.footer.featuredOnSubmitAiTools,
      width: 120,
      height: 40,
      className: 'rounded-md',
    },
    {
      href: 'https://fuun.fun',
      src: 'https://pic1.imgdb.cn/i/0341I88YnpkSEo9lQrPJew.svg',
      alt: t.home.footer.featuredOnFuun,
      rel: 'noopener noreferrer nofollow',
      width: 148,
      height: 40,
    },
    {
      href: 'https://xinquji.com',
      src: 'https://xinquji.com/badge?lang=en',
      alt: t.home.footer.featuredOnXinquji,
      rel: 'noopener noreferrer nofollow',
      width: 148,
      height: 40,
    },
    {
      href: 'https://www.aiheron.com/',
      src: 'https://frogdr.com/aiheron.com/badge-white.svg?badge=1&s=ui',
      alt: t.home.footer.featuredOnAiheron,
      title: t.home.footer.aiheronTitle,
      width: 185,
      height: 40,
    },
    {
      href: 'https://twelve.tools',
      src: 'https://twelve.tools/badge0-white.svg',
      alt: t.home.footer.featuredOnTwelveTools,
      width: 148,
      height: 40,
    },
    {
      href: 'https://www.toolpilot.ai/',
      src: 'https://www.toolpilot.ai/cdn/shop/files/f-w_690x151_crop_center.png',
      alt: t.home.footer.featuredOnToolpilot,
      width: 183,
      height: 40,
    },
    {
      href: 'https://toolhunter.ai/ai-tool/qbo-to-excel?ref=badge',
      src: 'https://toolhunter.ai/badge/qbo-to-excel.svg?theme=light',
      alt: t.home.footer.featuredOnToolhunter,
      width: 160,
      height: 40,
    },
  ]

  return (
    <footer className="border-t border-border py-10">
      <div className="container px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-5">
        <Logo size="md" />
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <Link to="/privacy" className="transition-colors hover:text-foreground">
            {t.home.footer.privacy}
          </Link>
          <Link to="/terms" className="transition-colors hover:text-foreground">
            {t.home.footer.terms}
          </Link>
          <a href={`mailto:hello@qbotoexcel.com`} className="transition-colors hover:text-foreground">
            {t.home.footer.contact}
          </a>
        </div>
        <p className="text-sm text-muted-foreground">
          {t.home.footer.copyright.replace('{year}', new Date().getFullYear().toString())}
        </p>
      </div>
      <div className="container px-4 md:px-6 mt-8">
        <div className="overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border">
          <div className="mx-auto flex w-max items-center gap-4">
            {badges.map((badge) => (
              <a
                key={badge.href}
                href={badge.href}
                title={badge.title}
                target="_blank"
                rel={badge.rel ?? 'noopener nofollow'}
                className={badge.anchorClassName ?? 'shrink-0'}
              >
                {'src' in badge ? (
                  <img
                    src={badge.src}
                    alt={badge.alt}
                    width={badge.width}
                    height={badge.height}
                    loading="lazy"
                    className={`h-10 w-auto${badge.className ? ` ${badge.className}` : ''}`}
                  />
                ) : (
                  badge.content
                )}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
