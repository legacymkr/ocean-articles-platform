## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-15 - [N+1 Query Elimination in ArticleService]
**Learning:** Fetching related records (like tags) in a loop within services creates a massive N+1 bottleneck. Prisma's nested `include` with `where` filters allows fetching translations in the same query. Using a synchronous `formatTags` helper instead of an async mapper reduces database round-trips from 1+N to 1.
**Action:** Use nested Prisma `include` blocks for related data and process results with synchronous helpers to maintain O(1) database queries.
