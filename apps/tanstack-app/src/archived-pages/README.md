# Archived public pages

These pages are intentionally stored outside `src/routes` so TanStack Router does not register them. Their original route-relative structure is preserved under `archived-pages/(root)`.

| Public URL | Archived source | Original route source |
| --- | --- | --- |
| `/blog` | `(root)/blog/index.tsx` | `routes/(root)/blog/index.tsx` |
| `/blog/$slug` | `(root)/blog/$slug.tsx` | `routes/(root)/blog/$slug.tsx` |
| `/pricing` | `(root)/pricing.tsx` | `routes/(root)/pricing.tsx` |
| `/ai` | `(root)/ai.tsx` | `routes/(root)/ai.tsx` |
| `/image-generate` | `(root)/image-generate.tsx` | `routes/(root)/image-generate.tsx` |
| `/video-generate` | `(root)/video-generate.tsx` | `routes/(root)/video-generate.tsx` |
| `/premium-features` | `(root)/premium-features.tsx` | `routes/(root)/premium-features.tsx` |
| `/upload` | `(root)/upload.tsx` | `routes/(root)/upload.tsx` |

## Restore

1. Move the required files back to their original paths under `src/routes/(root)`.
2. Restore the corresponding desktop and mobile links in `src/components/global-header.tsx` and any desired links in `src/components/site-footer.tsx`.
3. **Restore the translations those pages read.** Five top-level namespaces — `ai`, `upload`, `premiumFeatures`, `docs`, `blog` — were later dropped from `libs/i18n/locales/en.ts`, because the archived set was their only remaining consumer and shipping them cost every visitor ~13.5 KiB. They live in the previous revision of that file:

   ```bash
   git log --oneline -- libs/i18n/locales/en.ts   # the commit before the removal has them
   git show <sha>:libs/i18n/locales/en.ts
   ```

   Skip this and a restored page reads `undefined` inside `head()` and throws before it renders.
4. Restore active-code links to `/pricing` when restoring that page, including the subscription guard and credit-related actions.
5. Run the app build to regenerate `src/routeTree.gen.ts`.
6. Run `pnpm typecheck` and `pnpm build`, then verify the restored URLs in the browser.

Public and admin APIs, admin Blog/Pricing pages, shared components, configuration, and dependencies were not archived. Translations were not archived either, with the single exception in step 3.
