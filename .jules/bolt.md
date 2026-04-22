## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-14 - [N+1 Query Elimination in Article Retrieval]
**Learning:** Fetching translated tags for lists of articles was causing an N+1 query bottleneck. While Prisma's `include` can fetch related data, using it with nested `where` filters (enabled by `relationJoins`) and a synchronous formatting helper is the most efficient way to flatten the data for the API without additional database round-trips or `Promise.all` overhead in the mapping layer.
**Action:** Use nested `include` with specific filters and synchronous formatting helpers to retrieve related metadata for lists instead of per-item async lookups.
