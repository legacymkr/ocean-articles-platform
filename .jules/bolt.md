## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-15 - [Eliminating N+1 Queries for Tag Translations]
**Learning:** Sequential asynchronous calls (N+1 queries) in services, such as fetching tag translations for each article in a list, significantly increase database round-trips and latency. Using Prisma's nested `include` with synchronous in-memory formatting reduces database calls from `O(N)` to `O(1)`.
**Action:** Always use nested `include` blocks to fetch related data in a single query and implement synchronous formatting helpers to process that data in memory.
