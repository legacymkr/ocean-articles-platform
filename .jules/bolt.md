## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2026-07-07 - [N+1 Query Elimination in ArticleService]
**Learning:** In a multilingual CMS with tag-based filtering, fetching tag translations for each article in a list using separate asynchronous calls (N+1 queries) significantly degrades performance as the result set grows. Prisma's `include` with nested filtering allows fetching all necessary translations in a single database round-trip.
**Action:** Use Prisma eager loading with nested filters to fetch related translations in a single query instead of per-item service calls.
