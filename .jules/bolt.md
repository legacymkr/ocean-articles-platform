## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-15 - [N+1 Query Elimination in Multilingual Relations]
**Learning:** In multilingual Prisma schemas, fetching related translations for list items (like Tags for Articles) can easily lead to N+1 query patterns if not explicitly handled with nested `include` blocks. Even with `relationJoins` preview feature enabled, separate asynchronous calls to fetching helpers within `map` loops trigger redundant round-trips.
**Action:** Use nested Prisma `include` with filters (e.g., `where: { languageCode }`) to fetch all related translation data in the primary query. Implement synchronous formatting helpers to transform the raw database results into the final API structure, eliminating the need for subsequent asynchronous calls.
