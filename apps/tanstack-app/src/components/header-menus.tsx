import { Check } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@libs/react-shared/ui/dropdown-menu'
import { locales, type SupportedLocale } from '@libs/i18n'
import { useTranslation } from '@/hooks/use-translation'
import {
  LanguageTrigger,
  MobileLanguageTrigger,
  UserTrigger,
  type HeaderUser,
  type MenuIntentHandlers,
  type MenuOpenControl,
} from '@/components/header-menu-triggers'

/**
 * The header's dropdown panels — the only consumer of Radix's menu stack on the public
 * site, which is the reason they live in their own module.
 *
 * `@radix-ui/react-dropdown-menu` plus `@floating-ui` plus `react-remove-scroll` is the
 * heaviest thing the header pulls in, and Lighthouse's largest-contentful-paint graph
 * counts every request that lands before the observed paint. None of it is needed to draw
 * the header: a panel only exists after a click, and under `asChild` the trigger is the
 * same button either way. So `global-header.tsx` imports this module dynamically, renders
 * the bare triggers until it resolves, and starts the fetch on the intent events that
 * always precede activation. Measured when the move was made, in that build: the entry
 * chunk fell from 664,414 to 580,089 bytes of raw output (214,233 to 185,746 gzip).
 *
 * A signed-out visitor who never touches a menu therefore never downloads it at all.
 */
export function LanguageMenu({
  locale,
  onSelect,
  label,
  name,
  open,
  onOpenChange,
  ...intent
}: { locale: SupportedLocale; onSelect: (locale: SupportedLocale) => void; label: string; name: string } &
  MenuIntentHandlers &
  MenuOpenControl) {
  const { t } = useTranslation()
  return (
    <DropdownMenu open={open} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>
        <LanguageTrigger label={label} name={name} {...intent} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {locales.map((candidate) => (
          <DropdownMenuItem key={candidate} onClick={() => onSelect(candidate)}>
            <span>{t.header.language.english}</span>
            {locale === candidate && <Check className="ml-auto h-4 w-4" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function MobileLanguageMenu({
  locale,
  onSelect,
  label,
  name,
  open,
  onOpenChange,
  ...intent
}: { locale: SupportedLocale; onSelect: (locale: SupportedLocale) => void; label: string; name: string } &
  MenuIntentHandlers &
  MenuOpenControl) {
  const { t } = useTranslation()
  return (
    <DropdownMenu open={open} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>
        <MobileLanguageTrigger label={label} name={name} {...intent} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {locales.map((candidate) => (
          <DropdownMenuItem key={candidate} onClick={() => onSelect(candidate)}>
            <span>{t.header.language.english}</span>
            {locale === candidate && <Check className="ml-auto h-4 w-4" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function UserMenu({
  user,
  onSignOut,
  name,
  open,
  onOpenChange,
  ...intent
}: { user: HeaderUser; onSignOut: () => void; name: string } & MenuIntentHandlers & MenuOpenControl) {
  const { t } = useTranslation()
  return (
    <DropdownMenu open={open} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>
        <UserTrigger user={user} name={name} {...intent} />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end">
        <DropdownMenuLabel>
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium text-foreground">{user.name || 'User'}</p>
            <p className="text-xs text-muted-foreground">{user.email}</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <a href={`/dashboard`} className="flex items-center">
              <svg className="mr-2 h-4 w-4 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
              {t.header.userMenu.personalSettings}
            </a>
          </DropdownMenuItem>
          {user.role === 'admin' && (
            <DropdownMenuItem asChild>
              <a href={`/admin`} className="flex items-center">
                <svg className="mr-2 h-4 w-4 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 3v18h18V3H3zm16 16H5V5h14v14z"/>
                  <path d="M8 8h8m-8 4h8m-8 4h5"/>
                </svg>
                {t.header.userMenu.adminPanel}
              </a>
            </DropdownMenuItem>
          )}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-destructive" onClick={onSignOut}>
          <svg className="mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
            <polyline points="16 17 21 12 16 7"></polyline>
            <line x1="21" y1="12" x2="9" y2="12"></line>
          </svg>
          {t.header.auth.signOut}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
