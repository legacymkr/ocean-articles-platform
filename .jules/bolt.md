## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-15 - [Eliminating N+1 Tag Queries]
**Learning:** In multilingual applications, fetching related entities (like tags) with translations often leads to N+1 query patterns if handled via map/async loops. Prisma's nested `include` with `where` filters can fetch these relations in a single join-based query. Replacing async formatting with synchronous helpers after a bulk fetch significantly reduces database load and response latency.
**Action:** Use Prisma nested `include` with explicit filters for localized content and process results synchronously using formatting helpers to avoid extra database round-trips per item.
