# Base-path audit — `receptive-ring`

## Summary

The uploaded source tree has been reviewed for root-relative internal links and public asset URLs that would bypass `base: '/my-astro-site'`.

The patch centralizes path handling through `src/lib/utils/base.ts`, updates the remaining dynamic URL producers, and applies the same base path to HTML generated from Markdown.

## Areas covered

- Main header navigation and brand links.
- Mobile navigation, category chips and tag chips.
- Category filters, tag browser, author/topic links and post breadcrumbs.
- Post cards, lead post, random posts, search results, previous/next posts, related posts and series links (these consume `Post.url`, now generated with the base prefix).
- Pagination: the manually-created link back to the home page is prefixed; Astro's `page.url.prev` / `page.url.next` are intentionally left intact because Astro documents that they already include `base`.
- Archive-year rail links and the client-side selector that discovers them.
- PhotoSwipe route detection: the old `/post/` and `/about` pathname checks did not account for the project base, so the lightbox would not initialize on deployed post/About pages. The patch now checks base-prefixed routes.
- RSS alternate link, RSS UI links, RSS item URLs and sitemap URL in `robots.txt`.
- Favicon files, author avatar, Open Graph/Twitter fallback image, optional banner and banner preload.
- Cover images stored under `public/`.
- Markdown body links and images, including root-relative `/post/...` and `/images/...` URLs.

## Files in this overlay

- `astro.config.mjs`
- `plugins/rehype/base-paths.ts`
- `src/lib/utils/base.ts`
- `src/lib/posts-core.ts`
- `src/components/BaseHead.astro`
- `src/components/home/HomeHero.astro`
- `src/components/layout/MobileMenu.astro`
- `src/components/post/PostCover.astro`
- `src/components/post/PostFooter.astro`
- `src/components/post/PostHeader.astro`
- `src/components/post-list/ArchiveTimeline.astro`
- `src/components/post-list/CategoryFilter.astro`
- `src/components/post-list/PostRow.astro`
- `src/components/post-list/TagBrowser.astro`
- `src/components/rail/ArchiveYears.astro`
- `src/components/rail/ArchiveYears.astro`
- `src/components/rail/AuthorBlock.astro`
- `src/components/rail/CategoryNav.astro`
- `src/components/rail/RssCta.astro`
- `src/components/rail/TagCloud.astro`
- `src/pages/[page].astro`
- `src/pages/404.astro`
- `src/pages/about.astro`
- `src/pages/rss.xml.js`
- `src/pages/robots.txt.ts`
- `src/scripts/archive.ts`
- `src/scripts/photoswipe.ts`

`src/components/layout/nav.ts` and `src/components/layout/SiteHeader.astro` already had the required base-aware links in the uploaded ZIP, so they do not need to be overwritten by this overlay.

## Deliberate exceptions

- External URLs remain unchanged.
- Fragment-only links such as `#main`, `#y2026`, and chapter anchors remain unchanged.
- Vite-generated imports and the font package's CSS URLs are not manually rewritten.
- Markdown examples inside fenced code blocks remain examples; the Rehype plugin modifies actual rendered `href` and `src` attributes, not code samples.

## Verification status

This is a static source audit and source patch. The uploaded archive excluded `node_modules`, so the Astro build and Vitest suite could not be executed here. The project must still pass `pnpm test` and `pnpm build` locally before deployment.
