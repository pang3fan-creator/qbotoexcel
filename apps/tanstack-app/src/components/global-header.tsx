/**
 * Known Issue: Radix UI Hydration Mismatch
 * 
 * DropdownMenu components may cause hydration warnings due to Radix UI
 * generating different IDs on server vs client with React 19.2's useId hook.
 * This is a known upstream issue and does not affect functionality.
 * 
 * @see https://github.com/radix-ui/primitives/issues/3700
 */

import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@libs/react-shared/ui/button";
import { Logo } from "@libs/react-shared/ui/logo";
import { authClientReact } from "@libs/auth/authClient";
import { config } from "@config";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@libs/react-shared/ui/dropdown-menu";
import { Check, ChevronDownIcon, Globe } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@libs/react-shared/ui/avatar";
import { type SupportedLocale, locales } from "@libs/i18n";
import { useTranslation } from "@/hooks/use-translation";
import { ThemeToggle } from "@/components/theme-toggle";

interface HeaderProps {
  className?: string;
}

/** Shared shell for the two desktop dropdown panels. */
const navPanelClass = "absolute left-0 top-full z-50 pt-2";
/** Hidden state: revealed by hover (mouse only — `hover:` is gated behind `@media(hover:hover)`) or focus. */
const navPanelClosedClass = `${navPanelClass} invisible opacity-0 transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100`;
/** Pinned-open state, used on touch devices where neither hover nor focus fires. */
const navPanelOpenClass = `${navPanelClass} visible opacity-100`;

export default function Header({ className }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openNavGroup, setOpenNavGroup] = useState<string | null>(null);
  const navigate = useNavigate();
  const { t, locale: currentLocale } = useTranslation();
  
  const { 
    data: session, 
    isPending
  } = authClientReact.useSession();
  const user = session?.user;

  // Closes a pinned-open dropdown on any outside click or Escape.
  //
  // The panels open three ways: hover (pure CSS), :focus-within (keyboard), and the
  // click toggle on the triggers. The toggle is what makes them reachable on a touch
  // device at >=1024px — an iPad in landscape cannot hover, and a tapped <button>
  // never receives :focus-within. `onMouseLeave` on the nav clears the same state,
  // so a stray click on a mouse device cannot leave the panel stuck open.
  useEffect(() => {
    if (!openNavGroup) return;
    const close = (event: MouseEvent) => {
      // Ignore clicks that land on a trigger — that button toggles its own group, and
      // this listener runs *after* React's because TanStack Start hydrates at
      // `document`, so closing here would undo the toggle the user just made.
      if (event.target instanceof Element && event.target.closest("[data-nav-trigger]")) return;
      setOpenNavGroup(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenNavGroup(null);
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openNavGroup]);

  const handleSignOut = async () => {
    await authClientReact.signOut();
    navigate({ to: '/' });
  };

  const handleLanguageChange = (locale: SupportedLocale) => {
    if (locale === currentLocale) return;
    
    document.cookie = `${config.app.i18n.cookieKey}=${locale}; path=/; max-age=31536000`;
    window.location.reload();
  };

  return (
    <header className={`w-full bg-background/90 backdrop-blur-sm border-b border-border sticky top-0 z-40 ${className}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo and brand */}
          <div className="flex items-center">
            <Link to="/" >
              <Logo size="md" />
            </Link>
          </div>

          {/*
            Primary navigation. Hover is pure CSS; the click toggle on the triggers
            is a touch fallback (see the effect in the component body).

            Both dropdown panels are emitted in the server HTML and merely hidden
            until hover / focus / click reveals them. A JS-mounted menu (Radix
            NavigationMenu, dropdown-menu, …) is absent from the HTML until the user
            interacts, which is strictly worse for any consumer that never interacts.

            Caveat: the hidden panels still use `visibility`, which a search engine
            may discount. The footer carries an always-visible copy of every
            converter link, so it — not this nav — is the reliable crawl path.
          */}
          <nav className="hidden lg:flex items-center gap-6" onMouseLeave={() => setOpenNavGroup(null)}>
            <div className="group relative">
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={openNavGroup === "qbo"}
                data-nav-trigger="true"
                onClick={() => setOpenNavGroup(openNavGroup === "qbo" ? null : "qbo")}
                className="inline-flex items-center gap-1 rounded-sm text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground group-focus-within:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                {t.header.navigation.qboGroup}
                <ChevronDownIcon className={`size-3 transition-transform group-hover:rotate-180 group-focus-within:rotate-180 ${openNavGroup === "qbo" ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              <div className={openNavGroup === "qbo" ? navPanelOpenClass : navPanelClosedClass}>
                <ul className="grid w-56 gap-1 rounded-md border border-border bg-popover p-2 text-sm text-popover-foreground shadow">
                  <li>
                    <Link to="/" className="block rounded-sm px-2 py-1.5 transition-colors hover:bg-accent hover:text-accent-foreground">
                      {t.header.navigation.qboToExcel}
                    </Link>
                  </li>
                  <li>
                    <Link to="/qbo-to-csv" className="block rounded-sm px-2 py-1.5 transition-colors hover:bg-accent hover:text-accent-foreground">
                      {t.header.navigation.csv}
                    </Link>
                  </li>
                  <li>
                    <Link to="/qbo-to-xlsx" className="block rounded-sm px-2 py-1.5 transition-colors hover:bg-accent hover:text-accent-foreground">
                      {t.header.navigation.xlsx}
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="group relative">
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={openNavGroup === "ofx"}
                data-nav-trigger="true"
                onClick={() => setOpenNavGroup(openNavGroup === "ofx" ? null : "ofx")}
                className="inline-flex items-center gap-1 rounded-sm text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground group-focus-within:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                {t.header.navigation.ofxGroup}
                <ChevronDownIcon className={`size-3 transition-transform group-hover:rotate-180 group-focus-within:rotate-180 ${openNavGroup === "ofx" ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              <div className={openNavGroup === "ofx" ? navPanelOpenClass : navPanelClosedClass}>
                <ul className="grid w-56 gap-1 rounded-md border border-border bg-popover p-2 text-sm text-popover-foreground shadow">
                  <li>
                    <Link to="/ofx-to-excel" className="block rounded-sm px-2 py-1.5 transition-colors hover:bg-accent hover:text-accent-foreground">
                      {t.header.navigation.ofx}
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <Link to="/pricing" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              {t.header.navigation.pricing}
            </Link>
          </nav>

          {/* User menu or Auth buttons */}
          {/*
            `min-w` is load-bearing, not cosmetic. The session-dependent part of this row is
            a 32px placeholder until `useSession()` resolves and an avatar or a pair of
            buttons after, so without a floor the row resized from 199px to 368px shortly
            after load and shoved the nav 85px sideways — on every page, for every
            signed-out visitor, with `layout-shift` reporting exactly that. 368px is the
            measured width of the signed-out row.

            The signed-in row is kept inside it by arithmetic rather than by luck: 368 − 36
            (theme toggle) − 99 (language) − 2×16 (gaps) leaves 201px for the session slot,
            and the signed-in slot is 34 (a bordered avatar) + 8 (its own gap) + the name —
            so the name is capped at 144px (9rem), for 186px total and 15px of slack. A
            longer name truncates instead of moving the nav.
          */}
          <div className="hidden lg:flex min-w-[368px] items-center space-x-4">
            {/* Dark Mode Toggle */}
            <ThemeToggle />

            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-9 px-3">
                  <Globe className="mr-2 h-4 w-4" />
                  <span className="hidden sm:inline">
                    {t.header.language.english}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {locales.map((locale) => (
                  <DropdownMenuItem
                    key={locale}
                    onClick={() => handleLanguageChange(locale)}
                  >
                    <span>{t.header.language.english}</span>
                    {currentLocale === locale && <Check className="ml-auto h-4 w-4" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Static, not `animate-pulse`: with the row's width fixed above, a pulsing element was the last thing still moving on a cold load. */}
            {isPending ? (
              <div className="h-8 w-8 rounded-full bg-muted"></div>
            ) : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button 
                    type="button"
                    className="flex items-center space-x-2 focus:outline-none"
                  >
                    <Avatar className="h-8 w-8 border border-border">
                      <AvatarImage src={user.image || ""} alt={user.name || user.email || "User"} />
                      <AvatarFallback className="bg-muted text-muted-foreground text-xs">
                        {user.name?.charAt(0) || user.email?.charAt(0) || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <span className="max-w-[9rem] truncate text-sm font-medium text-foreground">{user.name || user.email}</span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium text-foreground">{user.name || "User"}</p>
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
                  <DropdownMenuItem className="text-destructive" onClick={handleSignOut}>
                    <svg className="mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                      <polyline points="16 17 21 12 16 7"></polyline>
                      <line x1="21" y1="12" x2="9" y2="12"></line>
                    </svg>
                    {t.header.auth.signOut}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Link to="/signin" >
                  <Button variant="ghost" className="text-sm font-medium">
                    {t.header.auth.signIn}
                  </Button>
                </Link>
                <Link to="/signup" >
                  <Button variant="default" className="text-sm font-medium rounded-full">
                    {t.header.auth.getStarted}
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted focus:outline-none transition-colors"
            >
              <span className="sr-only">Open main menu</span>
              {!isMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-background border-t border-border">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {/* Primary navigation */}
            <div className="px-3 py-2">
              <p className="px-1 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t.header.navigation.qboGroup}</p>
              <Link to="/" className="block py-2 pl-3 text-base font-medium text-foreground hover:text-foreground hover:bg-muted">{t.header.navigation.qboToExcel}</Link>
              <Link to="/qbo-to-csv" className="block py-2 pl-3 text-base font-medium text-foreground hover:text-foreground hover:bg-muted">{t.header.navigation.csv}</Link>
              <Link to="/qbo-to-xlsx" className="block py-2 pl-3 text-base font-medium text-foreground hover:text-foreground hover:bg-muted">{t.header.navigation.xlsx}</Link>
              <p className="px-1 pt-4 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t.header.navigation.ofxGroup}</p>
              <Link to="/ofx-to-excel" className="block py-2 pl-3 text-base font-medium text-foreground hover:text-foreground hover:bg-muted">{t.header.navigation.ofx}</Link>
              <Link to="/pricing" className="block py-2 text-base font-medium text-foreground hover:text-foreground hover:bg-muted">{t.header.navigation.pricing}</Link>
            </div>
            {/* Mobile Theme and Language Controls */}
            <div className="border-t border-border pt-3 mt-3 space-y-2">
              <div className="flex items-center justify-between px-3 py-2">
                <span className="text-sm font-medium text-foreground">{t.header.mobile.themeSettings}</span>
                <div className="flex items-center space-x-2">
                  <ThemeToggle />
                </div>
              </div>
              <div className="px-3 py-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">{t.header.mobile.languageSelection}</span>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <Globe className="mr-2 h-4 w-4" />
                        {t.header.language.english}
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {locales.map((locale) => (
                        <DropdownMenuItem
                          key={locale}
                          onClick={() => handleLanguageChange(locale)}
                        >
                          <span>{t.header.language.english}</span>
                          {currentLocale === locale && <Check className="ml-auto h-4 w-4" />}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </div>
          </div>
          <div className="pt-4 pb-3 border-t border-border">
            {user ? (
              <div className="px-4 space-y-1">
                <div className="flex items-center px-3">
                  <div className="shrink-0">
                    <Avatar className="h-10 w-10 border border-border">
                      <AvatarImage src={user.image || ""} alt={user.name || user.email || "User"} />
                      <AvatarFallback className="bg-muted text-muted-foreground text-sm">
                        {user.name?.charAt(0) || user.email?.charAt(0) || "U"}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="ml-3">
                    <div className="text-base font-medium text-foreground">{user.name || "User"}</div>
                    <div className="text-sm font-medium text-muted-foreground">{user.email}</div>
                  </div>
                </div>
                <a href={`/settings`} className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:text-foreground hover:bg-muted">
                  {t.header.userMenu.personalSettings}
                </a>
                {user.role === 'admin' && (
                  <a href={`/admin`} className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:text-foreground hover:bg-muted">
                    {t.header.userMenu.adminPanel || 'Admin Panel'}
                  </a>
                )}
                <button
                  onClick={handleSignOut}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-destructive hover:bg-destructive/10"
                >
                  {t.header.auth.signOut}
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-center space-x-4 px-4 py-2">
                <Link to="/signin"  className="w-1/2">
                  <Button variant="outline" className="w-full text-sm font-medium">
                    {t.header.auth.signIn}
                  </Button>
                </Link>
                <Link to="/signup"  className="w-1/2">
                  <Button variant="default" className="w-full text-sm font-medium rounded-full">
                    {t.header.auth.getStarted}
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
