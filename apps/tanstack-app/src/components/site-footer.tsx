import { Link } from '@tanstack/react-router'
import { Logo } from '@libs/react-shared/ui/logo'
import { useTranslation } from '@/hooks/use-translation'

/**
 * Site-wide footer for all (root) pages: logo, legal navigation, copyright.
 * Rendered by the (root) layout; admin uses its own layout and is unaffected.
 */
export function SiteFooter() {
  const { t } = useTranslation()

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
      <div className="container px-4 md:px-6 mt-8 flex flex-wrap items-center justify-center gap-6">
        <a
          href="https://xinquji.com"
          target="_blank"
          rel="noopener noreferrer nofollow"
        >
          <img
            src="https://xinquji.com/badge?lang=en"
            alt={t.home.footer.featuredOnXinquji}
            width={200}
            height={54}
            loading="lazy"
          />
        </a>
        <a
          href="https://www.aiheron.com/"
          title={t.home.footer.aiheronTitle}
          target="_blank"
          rel="noopener nofollow"
        >
          <img
            src={'https://frogdr.com/aiheron.com/badge-white.svg?badge=1&s=ui'}
            alt={t.home.footer.featuredOnAiheron}
            width={232}
            height={50}
            loading="lazy"
          />
        </a>
        <a
          href="https://twelve.tools"
          target="_blank"
          rel="noopener nofollow"
        >
          <img
            src="https://twelve.tools/badge0-white.svg"
            alt={t.home.footer.featuredOnTwelveTools}
            width={148}
            height={40}
            loading="lazy"
          />
        </a>
        <a
          href="https://www.toolpilot.ai/"
          target="_blank"
          rel="noopener nofollow"
        >
          <img
            src="https://www.toolpilot.ai/cdn/shop/files/f-w_690x151_crop_center.png"
            alt={t.home.footer.featuredOnToolpilot}
            width={228}
            height={50}
            loading="lazy"
          />
        </a>
        <a
          href="https://toolhunter.ai/ai-tool/qbo-to-excel?ref=badge"
          target="_blank"
          rel="noopener nofollow"
        >
          <img
            src="https://toolhunter.ai/badge/qbo-to-excel.svg?theme=light"
            alt={t.home.footer.featuredOnToolhunter}
            width={200}
            height={50}
            loading="lazy"
          />
        </a>
      </div>
    </footer>
  )
}
