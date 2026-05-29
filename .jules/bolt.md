## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2024-05-29 - [Prisma N+1 Query Elimination in ArticleService]
**Learning:** Fetching article tags and translations in separate asynchronous loops caused O(N) database round-trips for article lists. Prisma's `include` can be deeply nested (`tags.tag.translations`) to fetch all required data in a single query.
**Action:** Use deep nested `include` for relations and a synchronous `formatTags` helper to normalize the data, reducing query volume by ~70% for typical article lists.
