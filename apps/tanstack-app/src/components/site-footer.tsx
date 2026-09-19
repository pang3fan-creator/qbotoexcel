import { Link } from '@tanstack/react-router'
import { Logo } from '@libs/react-shared/ui/logo'
import { useTranslation } from '@/hooks/use-translation'
import { FooterBadges } from '@/components/footer-badges'

/**
 * Site-wide footer for all (root) pages: logo, legal navigation and copyright.
 * The directory badge strip is homepage-only and appears only when `showBadges`
 * is set by the (root) layout. Admin uses its own layout and is unaffected.
 */
export function SiteFooter({ showBadges = false }: { showBadges?: boolean }) {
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
      {showBadges && <FooterBadges />}
    </footer>
  )
}
