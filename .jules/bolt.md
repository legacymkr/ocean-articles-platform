## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-20 - [Eliminating N+1 Queries in Prisma Services]
**Learning:** In the `ArticleService`, fetching tag translations within an asynchronous loop (via `getTranslatedTags`) created an $O(N)$ query pattern. Using Prisma's nested `include` with filtered relations (e.g., `tags: { include: { tag: { include: { translations: { where: { languageCode } } } } } }`) allows fetching all related data in a single database round-trip, reducing the pattern to $O(1)$. Synchronous formatting with a `formatTags` helper further improves performance by avoiding extra `Promise.all` overhead.
**Action:** Prefer explicit database-level joins via nested Prisma `include` blocks over manual batching or looped queries to resolve relations in services.
