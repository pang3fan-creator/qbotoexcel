import { Fragment } from 'react'
import { Link } from '@tanstack/react-router'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@libs/react-shared/ui/breadcrumb'
import type { Crumb } from '@/lib/breadcrumbs'

/**
 * Rendered height of the breadcrumb row (a `text-sm` line box). Pages that have no
 * breadcrumb — the homepage — render a spacer of this height instead, so every
 * hero's H1 sits at the same vertical position. Change it together with that spacer.
 */
export const BREADCRUMB_ROW_HEIGHT = 'h-5'

/**
 * Visible breadcrumb trail. Every string comes from `trail`, which is built from
 * the `breadcrumbs` i18n keys — this component hardcodes no user-facing copy.
 * Renders nothing when there is no trail (homepage, auth, dashboard, admin).
 */
export function PageBreadcrumb({ trail, className }: { trail: Crumb[] | null; className?: string }) {
  if (!trail || trail.length === 0) return null

  return (
    <Breadcrumb>
      <BreadcrumbList className={className}>
        {trail.map((crumb, index) => {
          const isLast = index === trail.length - 1
          return (
            <Fragment key={crumb.path}>
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage>{crumb.name}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link to={crumb.path}>{crumb.name}</Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {!isLast && <BreadcrumbSeparator />}
            </Fragment>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
