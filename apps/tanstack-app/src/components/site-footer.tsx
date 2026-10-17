import { Link } from '@tanstack/react-router'
import { Logo } from '@libs/react-shared/ui/logo'
import { useTranslation } from '@/hooks/use-translation'

/**
 * Site-wide footer for all (root) pages: brand, converter columns, legal links
 * and copyright.
 *
 * The converter links are duplicated here on purpose: the header tucks them into
 * dropdown panels that stay hidden until the user hovers, focuses or clicks the
 * group. A search engine may discount links it never renders as visible, so the
 * footer carries an always-visible copy. Keep the two in sync when a converter
 * page is added or renamed.
 */
export function SiteFooter() {
  const { t } = useTranslation()
  const linkClass = 'transition-colors hover:text-foreground'
  const columnTitleClass = 'text-sm font-semibold text-foreground'
  const columnListClass = 'mt-3 flex flex-col gap-2 text-sm text-muted-foreground'

  return (
    <footer className="border-t border-border py-10">
      <div className="container px-4 md:px-6">
        {/* On a phone the five link columns flow two-up, so the list does not run one
            long column down the screen; sm and lg keep the desktop arrangement. */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-8 lg:grid-cols-6">
          <div className="col-span-2 lg:col-span-1">
            <Logo size="md" />
          </div>

          <div>
            <p className={columnTitleClass}>{t.home.footer.qboTitle}</p>
            <ul className={columnListClass}>
              <li>
                <Link to="/" className={linkClass}>
                  {t.home.footer.qboToExcel}
                </Link>
              </li>
              <li>
                <Link to="/qbo-to-csv" className={linkClass}>
                  {t.home.footer.qboToCsv}
                </Link>
              </li>
              <li>
                <Link to="/qbo-to-xlsx" className={linkClass}>
                  {t.home.footer.qboToXlsx}
                </Link>
              </li>
              <li>
                <Link to="/qbo-to-pdf" className={linkClass}>
                  {t.home.footer.qboToPdf}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className={columnTitleClass}>{t.home.footer.ofxTitle}</p>
            <ul className={columnListClass}>
              <li>
                <Link to="/ofx-to-excel" className={linkClass}>
                  {t.home.footer.ofxToExcel}
                </Link>
              </li>
              <li>
                <Link to="/ofx-to-csv" className={linkClass}>
                  {t.home.footer.ofxToCsv}
                </Link>
              </li>
              <li>
                <Link to="/ofx-to-xlsx" className={linkClass}>
                  {t.home.footer.ofxToXlsx}
                </Link>
              </li>
              <li>
                <Link to="/qfx-to-excel" className={linkClass}>
                  {t.home.footer.qfxToExcel}
                </Link>
              </li>
              <li>
                <Link to="/qfx-to-pdf" className={linkClass}>
                  {t.home.footer.qfxToPdf}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className={columnTitleClass}>{t.home.footer.qifTitle}</p>
            <ul className={columnListClass}>
              <li>
                <Link to="/qif-to-excel" className={linkClass}>
                  {t.home.footer.qifToExcel}
                </Link>
              </li>
              <li>
                <Link to="/qif-to-csv" className={linkClass}>
                  {t.home.footer.qifToCsv}
                </Link>
              </li>
              <li>
                <Link to="/qif-to-pdf" className={linkClass}>
                  {t.home.footer.qifToPdf}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className={columnTitleClass}>{t.home.footer.csvTitle}</p>
            <ul className={columnListClass}>
              <li>
                <Link to="/csv-to-qif" className={linkClass}>
                  {t.home.footer.csvToQif}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className={columnTitleClass}>{t.home.footer.navTitle}</p>
            <ul className={columnListClass}>
              <li>
                <Link to="/about" className={linkClass}>
                  {t.home.footer.about}
                </Link>
              </li>
              <li>
                <a href="mailto:hello@qbotoexcel.com" className={linkClass}>
                  {t.home.footer.contact}
                </a>
              </li>
              <li>
                <Link to="/privacy" className={linkClass}>
                  {t.home.footer.privacy}
                </Link>
              </li>
              <li>
                <Link to="/terms" className={linkClass}>
                  {t.home.footer.terms}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6">
          <p className="text-sm text-muted-foreground">
            {t.home.footer.copyright.replace('{year}', new Date().getFullYear().toString())}
          </p>
        </div>
      </div>
    </footer>
  )
}
