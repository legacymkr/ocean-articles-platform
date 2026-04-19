## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-15 - [ArticleService N+1 Query Elimination]
**Learning:** Article retrieval methods were suffering from N+1 query bottlenecks when fetching tag translations. Using Prisma's nested `include` with filtered relations (e.g., `translations: { where: { languageCode } }`) allows fetching all necessary data in a single database round-trip.
**Action:** Prefer deep `include` blocks over post-fetch asynchronous mapping for related entities with translations.
