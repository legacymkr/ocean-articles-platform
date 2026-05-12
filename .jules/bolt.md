## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2026-05-12 - [Eliminating N+1 Queries with Prisma Relation Filters]
**Learning:** Fetching related entities like tag translations in a loop creates significant database overhead (N+1 queries). Prisma's nested `include` blocks with `where` filters allow for fetching specific translations in the primary query. However, care must be taken to resolve the `languageCode` before entering the query, especially when only a `languageId` is provided, to avoid reference errors or redundant lookups within the same transaction.
**Action:** Use a synchronous formatting helper and nested `include` statements with pre-resolved language parameters to eliminate N+1 bottlenecks in service-level data retrieval.
