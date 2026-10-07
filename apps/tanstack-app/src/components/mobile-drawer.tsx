import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { XIcon } from "lucide-react";
import { Button } from "@libs/react-shared/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@libs/react-shared/ui/avatar";
import { Sheet, SheetClose, SheetContent, SheetTitle } from "@libs/react-shared/ui/sheet";
import { authClientReact } from "@libs/auth/authClient";
import { config } from "@config";
import { type SupportedLocale } from "@libs/i18n";
import { useTranslation } from "@/hooks/use-translation";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileLanguageTrigger } from "@/components/header-menu-triggers";

interface MenuIntentFn {
  (name: "language" | "user" | "mobileLanguage"): {
    name: string
    onPointerEnter: () => void
    onTouchStart: () => void
    onFocus: () => void
  }
}

interface MobileDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The lazily loaded Radix menu modules; `null` while their fetch is in flight. */
  menus: typeof import("@/components/header-menus") | null;
  /** Which menu is open — owned by the header, shared with the placeholder swap. */
  openMenu: "language" | "user" | "mobileLanguage" | null;
  setOpenMenu: (menu: "language" | "user" | "mobileLanguage" | null) => void;
  /**
   * The header's intent factory, reused verbatim: its onFocus records the trigger for
   * the post-swap focus restore (which is a DOM query by name, so it reaches into this
   * portal), and a locally-made copy that skipped that would strand keyboard focus when
   * the placeholder swaps for the real menu.
   */
  menuIntent: MenuIntentFn;
}

/**
 * The mobile navigation drawer, its own dynamic module.
 *
 * Statically importing the Sheet would put Radix Dialog in the eager header — ~11.5 kB of
 * gzip on every page's first load for a control only mobile visitors open. This module is
 * fetched the way the header menus are: on the first intent (touchstart/pointerdown fires
 * before the click), and a click that beats the fetch still opens the sheet once the
 * module lands, because `open` is held by the header rather than by a Radix trigger.
 *
 * A right-side sheet, not an inline expanding block: the old markup grew the sticky header
 * itself, so a tall menu covered the whole viewport, pushed the page away and could not
 * scroll — the bottom rows were unreachable. The sheet floats over the page (85% wide, the
 * left strip shows the dimmed page through the built-in overlay), locks page scroll, traps
 * focus, and closes on Escape, overlay tap or navigation. The nav list scrolls; the
 * account/auth row is pinned so it is always in thumb reach.
 */
export function MobileDrawer({ open, onOpenChange, menus, openMenu, setOpenMenu, menuIntent }: MobileDrawerProps) {
  const { t, locale: currentLocale } = useTranslation();
  const navigate = useNavigate();
  const { data: session } = authClientReact.useSession();
  const user = session?.user;

  // Any navigation — link click, back/forward — closes the drawer. The header lives in
  // the layout, so without this the visitor would land on the new page still looking at
  // the menu. The first run is skipped: a click that beat the module fetch left `open`
  // true on purpose, and closing it here would eat exactly that tap.
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    onOpenChange(false);
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps -- onOpenChange is stable in practice; the trigger is the path

  const handleSignOut = async () => {
    await authClientReact.signOut();
    navigate({ to: "/" });
  };

  const handleLanguageChange = (locale: SupportedLocale) => {
    if (locale === currentLocale) return;
    document.cookie = `${config.app.i18n.cookieKey}=${locale}; path=/; max-age=31536000`;
    window.location.reload();
  };

  /** The header's intent machinery, scoped to this drawer's only menu. */
  const intent = menuIntent("mobileLanguage");

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        showCloseButton={false}
        aria-describedby={undefined}
        // The sheet base carries gap-4, which floated the pinned block's border 16px below
        // the scroller. cn is tailwind-merge, so a later same-group class removes the base
        // one from the list outright — plain gap-0, no cascade fight, and the scroller's
        // own pb-3 plus the pinned pt-4 supply the spacing. (An !-suffixed variant defeats
        // that recognition, keeps both classes, and starts the cascade fight it then wins
        // — verified on the built output by computed style, which is the rule that holds
        // no matter the mechanism.)
        className="w-[85%] max-w-xs gap-0"
      >
        <SheetTitle className="sr-only">{t.header.mobile.menu}</SheetTitle>
        <SheetClose className="absolute top-3.5 right-3 z-10 inline-flex size-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/50">
          <XIcon className="size-5" />
          <span className="sr-only">{t.header.mobile.closeMenu}</span>
        </SheetClose>
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {/* Primary navigation */}
            <div className="px-3 py-2">
              <p className="px-1 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t.header.navigation.qboGroup}</p>
              <Link to="/" className="block py-2 pl-3 text-base font-medium text-foreground hover:text-foreground hover:bg-muted">{t.header.navigation.qboToExcel}</Link>
              <Link to="/qbo-to-csv" className="block py-2 pl-3 text-base font-medium text-foreground hover:text-foreground hover:bg-muted">{t.header.navigation.csv}</Link>
              <Link to="/qbo-to-xlsx" className="block py-2 pl-3 text-base font-medium text-foreground hover:text-foreground hover:bg-muted">{t.header.navigation.xlsx}</Link>
              <Link to="/qbo-to-pdf" className="block py-2 pl-3 text-base font-medium text-foreground hover:text-foreground hover:bg-muted">{t.header.navigation.pdf}</Link>
              <p className="px-1 pt-4 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t.header.navigation.ofxGroup}</p>
              <Link to="/ofx-to-excel" className="block py-2 pl-3 text-base font-medium text-foreground hover:text-foreground hover:bg-muted">{t.header.navigation.ofx}</Link>
              <Link to="/ofx-to-csv" className="block py-2 pl-3 text-base font-medium text-foreground hover:text-foreground hover:bg-muted">{t.header.navigation.ofxCsv}</Link>
              <Link to="/ofx-to-xlsx" className="block py-2 pl-3 text-base font-medium text-foreground hover:text-foreground hover:bg-muted">{t.header.navigation.ofxXlsx}</Link>
              <Link to="/qfx-to-excel" className="block py-2 pl-3 text-base font-medium text-foreground hover:text-foreground hover:bg-muted">{t.header.navigation.qfxToExcel}</Link>
              <Link to="/qfx-to-pdf" className="block py-2 pl-3 text-base font-medium text-foreground hover:text-foreground hover:bg-muted">{t.header.navigation.qfxPdf}</Link>
              <p className="px-1 pt-4 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t.header.navigation.qifGroup}</p>
              <Link to="/qif-to-excel" className="block py-2 pl-3 text-base font-medium text-foreground hover:text-foreground hover:bg-muted">{t.header.navigation.qifToExcel}</Link>
              <Link to="/qif-to-csv" className="block py-2 pl-3 text-base font-medium text-foreground hover:text-foreground hover:bg-muted">{t.header.navigation.qifToCsv}</Link>
              <Link to="/qif-to-pdf" className="block py-2 pl-3 text-base font-medium text-foreground hover:text-foreground hover:bg-muted">{t.header.navigation.qifPdf}</Link>
              <p className="px-1 pt-4 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t.header.navigation.csvGroup}</p>
              <Link to="/csv-to-qif" className="block py-2 pl-3 text-base font-medium text-foreground hover:text-foreground hover:bg-muted">{t.header.navigation.csvToQif}</Link>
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
                  {menus ? (
                    <menus.MobileLanguageMenu
                      locale={currentLocale}
                      onSelect={handleLanguageChange}
                      label={t.header.language.english}
                      open={openMenu === "mobileLanguage"}
                      onOpenChange={(o) => setOpenMenu(o ? "mobileLanguage" : null)}
                      {...intent}
                    />
                  ) : (
                    <MobileLanguageTrigger
                      label={t.header.language.english}
                      {...intent}
                      onClick={() => setOpenMenu("mobileLanguage")}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Pinned bottom: the account/auth row never scrolls away, so it is reachable
            on any screen height — the whole point of the sheet conversion. pt-4 pb-3 is
            the inline block's original padding; the signed-in body has no vertical
            padding of its own, so the avatar row would sit on the border without it. */}
        <div className="shrink-0 border-t border-border pt-4 pb-3">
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
              <Link to="/dashboard" className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:text-foreground hover:bg-muted">
                {t.header.userMenu.personalSettings}
              </Link>
              {user.role === "admin" && (
                <a href="/admin" className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:text-foreground hover:bg-muted">
                  {t.header.userMenu.adminPanel}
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
              <Link to="/signin" className="w-1/2">
                <Button variant="outline" className="w-full text-sm font-medium">
                  {t.header.auth.signIn}
                </Button>
              </Link>
              <Link to="/signup" className="w-1/2">
                <Button variant="default" className="w-full text-sm font-medium rounded-full">
                  {t.header.auth.getStarted}
                </Button>
              </Link>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
