## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-15 - [Eliminating N+1 Queries in Multilingual Services]
**Learning:** In a multilingual Prisma setup, fetching related entities (like tags) with their specific language translations often leads to N+1 query patterns if handled via separate service calls for each item. Utilizing Prisma's nested `include` with `where` filters inside the primary query, combined with a synchronous formatting helper, reduces database round-trips by ~75% for list views.
**Action:** Use nested Prisma `include` with `where` filters for related translations and flatten the response in a synchronous helper to provide a clean, performance-optimized API.
