import { Globe } from 'lucide-react'
import { Button } from '@libs/react-shared/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@libs/react-shared/ui/avatar'

/**
 * The header's menu triggers, in a module with no Radix in it.
 *
 * `global-header.tsx` renders these on its own while the menu module is still being
 * fetched, and `header-menus.tsx` renders the very same components inside Radix's
 * `DropdownMenuTrigger asChild`. That is what makes the swap invisible: `asChild` clones
 * the child rather than wrapping it, so the button that appears in the HTML and the button
 * Radix ends up controlling have identical markup and identical classes. Only the
 * attributes Radix adds (`aria-expanded`, `data-state`) differ, and none of them is laid
 * out.
 */
export interface HeaderUser {
  name?: string | null
  email?: string | null
  image?: string | null
  role?: string | null
}

/**
 * Preload hooks, not behaviour. Every way of reaching a menu — mouse, keyboard, touch —
 * passes through one of these before it reaches `click`/`Enter`/`Space`, so attaching them
 * to the trigger means the module is usually already there by the time it is needed.
 */
export interface MenuIntentHandlers {
  onPointerEnter?: () => void
  onFocus?: () => void
  onTouchStart?: () => void
  /**
   * Only the placeholder branch passes this. It records that the menu should open as soon
   * as the module arrives, which is what keeps a fast click — one that lands before the
   * fetch resolves — from being swallowed by a button that has no panel to open yet.
   */
  onClick?: () => void
}

/**
 * Open state, owned by the header rather than the menu.
 *
 * The placeholder button has no panel to open, so when it is the thing that was clicked
 * the intent has to survive the fetch: the header records it here, and the real menu
 * mounts already open. Without that, a click that beats the module load is dropped.
 */
export interface MenuOpenControl {
  open: boolean
  onOpenChange: (open: boolean) => void
}

/** Desktop language selector. Identical markup in both branches; see above. */
export function LanguageTrigger({ label, name, ...intent }: { label: string; name: string } & MenuIntentHandlers) {
  return (
    <Button variant="ghost" size="sm" className="h-9 px-3" data-menu-trigger={name} {...intent}>
      <Globe className="mr-2 h-4 w-4" />
      <span className="hidden sm:inline">{label}</span>
    </Button>
  )
}

/** The same control inside the mobile panel, which uses a tighter button. */
export function MobileLanguageTrigger({ label, name, ...intent }: { label: string; name: string } & MenuIntentHandlers) {
  return (
    <Button variant="ghost" size="sm" data-menu-trigger={name} {...intent}>
      <Globe className="mr-2 h-4 w-4" />
      {label}
    </Button>
  )
}

/**
 * Signed-in trigger. The avatar and the name are here rather than in the menu module
 * because they are the row's geometry: the session slot has a 201px floor (see the
 * arithmetic in global-header.tsx) and swapping a 32px placeholder for a 34px avatar plus
 * a name is exactly the width change the floor exists to prevent.
 */
export function UserTrigger({ user, name, ...intent }: { user: HeaderUser; name: string } & MenuIntentHandlers) {
  return (
    <button type="button" className="flex items-center space-x-2 focus:outline-none" data-menu-trigger={name} {...intent}>
      <Avatar className="h-8 w-8 border border-border">
        <AvatarImage src={user.image || ''} alt={user.name || user.email || 'User'} />
        <AvatarFallback className="bg-muted text-muted-foreground text-xs">
          {user.name?.charAt(0) || user.email?.charAt(0) || 'U'}
        </AvatarFallback>
      </Avatar>
      <span className="max-w-[9rem] truncate text-sm font-medium text-foreground">{user.name || user.email}</span>
    </button>
  )
}
