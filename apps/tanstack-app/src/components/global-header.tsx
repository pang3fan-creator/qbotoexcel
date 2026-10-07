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
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@libs/react-shared/ui/button";
import { Logo } from "@libs/react-shared/ui/logo";
import { authClientReact } from "@libs/auth/authClient";
import { config } from "@config";
import { ChevronDownIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@libs/react-shared/ui/avatar";
import { type SupportedLocale } from "@libs/i18n";
import { useTranslation } from "@/hooks/use-translation";
import { LanguageTrigger, MobileLanguageTrigger, UserTrigger } from "@/components/header-menu-triggers";
import { createOnceLoader } from "@/lib/load-once";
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

/**
 * One dropdown in the primary navigation.
 *
 * There are four of these, differing only by their label and their links, and there were
already two copies of this markup before the last two arrived — which is the arrangement that
drifts. The open state stays in the header, because a panel opens four ways (hover, focus-within,
* a click, and Escape) and only the click is local to the group.
 */
function NavGroup({ label, open, onToggle, links }: {
  label: string;
  open: boolean;
  onToggle: () => void;
  links: Array<{ to: string; label: string }>;
}) {
  const triggerClass = "inline-flex items-center gap-1 rounded-sm text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground group-focus-within:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50";
  const linkClass = "block rounded-sm px-2 py-1.5 transition-colors hover:bg-accent hover:text-accent-foreground";

  return (
    <div className="group relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        data-nav-trigger="true"
        onClick={onToggle}
        className={triggerClass}
      >
        {label}
        <ChevronDownIcon className={`size-3 transition-transform group-hover:rotate-180 group-focus-within:rotate-180 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <div className={open ? navPanelOpenClass : navPanelClosedClass}>
        <ul className="grid w-56 gap-1 rounded-md border border-border bg-popover p-2 text-sm text-popover-foreground shadow">
          {links.map((link) => (
            <li key={link.to}>
              <Link to={link.to} className={linkClass}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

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

  /*
   * The header's Radix menus, fetched on demand.
   *
   * `@radix-ui/react-dropdown-menu` with its floating-ui and scroll-lock dependencies is
   * the heaviest thing the header pulls in, and every request that lands before the largest
   * contentful paint counts towards it. None of it draws on the first paint — a panel
   * exists only after a click — so the module is fetched when a trigger is reached for, and
   * every way of reaching one (pointerenter, focus, touchstart) arrives before the click
   * that needs it. `header-menus.tsx` carries why it is its own module and what that cost.
   *
   * A signed-out visitor who never opens a menu never downloads it.
   */
  const [menus, setMenus] = useState<typeof import("@/components/header-menus") | null>(null);
  const menusLoader = useRef<ReturnType<typeof createOnceLoader<typeof import("@/components/header-menus")>> | null>(null);
  /*
   * Which menu is open, held here rather than inside the menus.
   *
   * The placeholder button has no panel to open, so when it is the thing that was clicked
   * the intent has to survive the fetch: it records the name here, and the real menu mounts
   * already open. Without it a click that beats the module load is silently dropped.
   */
  const [openMenu, setOpenMenu] = useState<"language" | "user" | "mobileLanguage" | null>(null);
  /*
   * The trigger that held focus while the module was in flight.
   *
   * The swap below replaces one component tree with another, so React unmounts the focused
   * button and the browser drops focus to <body>: a keyboard visitor who tabbed onto the
   * control and then pressed Enter would be pressing into nothing. The name is remembered
   * here and handed back to the identical control that replaces it.
   */
  const focusedTrigger = useRef<string | null>(null);
  const loadMenus = useCallback(() => {
    menusLoader.current ??= createOnceLoader(() => import("@/components/header-menus"));
    menusLoader.current.start()?.then(setMenus).catch(() => {
      // The loader releases its slot on failure, so a later intent tries again.
    });
  }, []);
  /*
   * The mobile drawer, fetched on demand for the same reason the menus are: a static
   * Sheet import put Radix Dialog in the eager header — +11.5 kB of gzip on every page's
   * first load. Every intent on the hamburger (touchstart / pointerenter / focus) fires
   * before the click that needs it, and the header keeps `open`, so a click that beats
   * the fetch still opens the sheet once the module lands.
   */
  const [drawer, setDrawer] = useState<typeof import("@/components/mobile-drawer") | null>(null);
  const drawerLoader = useRef<ReturnType<typeof createOnceLoader<typeof import("@/components/mobile-drawer")>> | null>(null);
  const loadDrawer = useCallback(() => {
    drawerLoader.current ??= createOnceLoader(() => import("@/components/mobile-drawer"));
    drawerLoader.current.start()?.then(setDrawer).catch(() => {
      // The loader releases its slot on failure, so a later intent tries again.
    });
  }, []);

  /** Preload hooks. Every route to a menu passes through one of these before it activates. */
  const menuIntent = (name: "language" | "user" | "mobileLanguage") => ({
    name,
    onPointerEnter: loadMenus,
    onTouchStart: loadMenus,
    onFocus: () => {
      focusedTrigger.current = name;
      loadMenus();
    },
  });
  /** The same, plus the activation the placeholder has to interpret itself. */
  const placeholderIntent = (name: "language" | "user" | "mobileLanguage") => ({
    ...menuIntent(name),
    onClick: () => {
      setOpenMenu(name);
      loadMenus();
    },
  });

  // Signed in: the menu is fetched as soon as the session resolves, not on intent.
  useEffect(() => {
    if (user) loadMenus();
  }, [user, loadMenus]);

  // The swap dropped focus to <body>; put it back on the control that replaced it. Only
  // when focus really was lost — never take it from wherever the visitor has moved on to.
  useEffect(() => {
    if (!menus) return;
    const name = focusedTrigger.current;
    if (!name) return;
    focusedTrigger.current = null;
    if (document.activeElement && document.activeElement !== document.body) return;
    document.querySelector<HTMLElement>(`[data-menu-trigger="${name}"]`)?.focus();
  }, [menus]);

  // A pending open is only an intent. If the visitor moves on before the module arrives,
  // drop it rather than popping a panel open under them — the mouse case is a click
  // elsewhere, the keyboard case is Escape, and neither can reach the menu's own dismiss
  // handling because the menu is exactly what is not there yet.
  useEffect(() => {
    if (!openMenu || menus) return;
    const cancel = (event: Event) => {
      const target = event.target;
      if (target instanceof Element && target.closest("[data-menu-trigger]")) return;
      setOpenMenu(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("pointerdown", cancel, true);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", cancel, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu, menus]);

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
    /*
     * The class list cannot splice `z-40` against `${className ...}` inside one template
     * literal: Tailwind's source scanner reads `z-40${` as one token and never emits the
     * `.z-40 { z-index: 40 }` rule, so the header shipped with `z-index: auto` and page
     * blocks that carry a transform mid-reveal scrolled over it. `z-40` must survive as a
     * whole token in a whole string literal — hence the concat below.
     */
    <header
      className={
        'w-full bg-background/90 backdrop-blur-sm border-b border-border sticky top-0' +
        // A whole literal so Tailwind's scanner keeps the `.z-40` rule alive.
        ' z-40' +
        (className ? ' ' + className : '')
      }
    >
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
            <NavGroup
              label={t.header.navigation.qboGroup}
              open={openNavGroup === "qbo"}
              onToggle={() => setOpenNavGroup(openNavGroup === "qbo" ? null : "qbo")}
              links={[
                { to: "/", label: t.header.navigation.qboToExcel },
                { to: "/qbo-to-csv", label: t.header.navigation.csv },
                { to: "/qbo-to-xlsx", label: t.header.navigation.xlsx },
                { to: "/qbo-to-pdf", label: t.header.navigation.pdf },
              ]}
            />

            <NavGroup
              label={t.header.navigation.ofxGroup}
              open={openNavGroup === "ofx"}
              onToggle={() => setOpenNavGroup(openNavGroup === "ofx" ? null : "ofx")}
              links={[
                { to: "/ofx-to-excel", label: t.header.navigation.ofx },
                { to: "/ofx-to-csv", label: t.header.navigation.ofxCsv },
                { to: "/ofx-to-xlsx", label: t.header.navigation.ofxXlsx },
                { to: "/qfx-to-excel", label: t.header.navigation.qfxToExcel },
                { to: "/qfx-to-pdf", label: t.header.navigation.qfxPdf },
              ]}
            />

            {/* QIF and CSV are their own formats, not OFX variants — their pages used to sit in
                the OFX panel, which said the opposite. */}
            <NavGroup
              label={t.header.navigation.qifGroup}
              open={openNavGroup === "qif"}
              onToggle={() => setOpenNavGroup(openNavGroup === "qif" ? null : "qif")}
              links={[
                { to: "/qif-to-excel", label: t.header.navigation.qifToExcel },
                { to: "/qif-to-csv", label: t.header.navigation.qifToCsv },
                { to: "/qif-to-pdf", label: t.header.navigation.qifPdf },
              ]}
            />

            <NavGroup
              label={t.header.navigation.csvGroup}
              open={openNavGroup === "csv"}
              onToggle={() => setOpenNavGroup(openNavGroup === "csv" ? null : "csv")}
              links={[{ to: "/csv-to-qif", label: t.header.navigation.csvToQif }]}
            />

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
            {menus ? (
              <menus.LanguageMenu
                locale={currentLocale}
                onSelect={handleLanguageChange}
                label={t.header.language.english}
                open={openMenu === "language"}
                onOpenChange={(open) => setOpenMenu(open ? "language" : null)}
                {...menuIntent("language")}
              />
            ) : (
              <LanguageTrigger
                label={t.header.language.english}
                {...placeholderIntent("language")}
              />
            )}

            {/* Static, not `animate-pulse`: with the row's width fixed above, a pulsing element was the last thing still moving on a cold load. */}
            {isPending ? (
              <div className="h-8 w-8 rounded-full bg-muted"></div>
            ) : user ? (
              menus ? (
                <menus.UserMenu
                  user={user}
                  onSignOut={handleSignOut}
                  open={openMenu === "user"}
                  onOpenChange={(open) => setOpenMenu(open ? "user" : null)}
                  {...menuIntent("user")}
                />
              ) : (
                <UserTrigger user={user} {...placeholderIntent("user")} />
              )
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

          {/* Mobile menu button + lazily fetched drawer (see loadDrawer) */}
          <div className="flex lg:hidden">
            {drawer ? (
              <drawer.MobileDrawer
                open={isMenuOpen}
                onOpenChange={setIsMenuOpen}
                menus={menus}
                openMenu={openMenu}
                setOpenMenu={setOpenMenu}
                menuIntent={menuIntent}
              />
            ) : null}
            <button
              onClick={() => {
                loadDrawer();
                loadMenus();
                setIsMenuOpen(true);
              }}
              onPointerEnter={loadDrawer}
              onTouchStart={loadDrawer}
              onFocus={loadDrawer}
              aria-haspopup="dialog"
              aria-expanded={isMenuOpen}
              className="inline-flex items-center justify-center p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted focus:outline-none transition-colors"
            >
              <span className="sr-only">{t.header.mobile.openMenu}</span>
              <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

    </header>
  );
}
