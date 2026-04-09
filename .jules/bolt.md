## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-15 - [N+1 Query Elimination in Prisma Services]
**Learning:** Fetching related data (like translated tags) within an article list iteration creates an N+1 query bottleneck. While Prisma handles relations well, manual iteration with async calls to helper methods (e.g., `getTranslatedTags`) bypasses Prisma's optimization. Using nested `include` blocks with `where` filters allows the database to perform joins or batching in a single round-trip.
**Action:** Use nested Prisma `include` with filters for related data in list methods. Consolidate formatting logic into synchronous helpers (like `formatTags`) to process pre-fetched data without additional database hits.
