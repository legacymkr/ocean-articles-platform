## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-14 - [Prisma N+1 & Query Optimization]
**Learning:** Fetching related data (like tags or translations) in a loop using separate Prisma calls creates an N+1 bottleneck. Prisma's `include` with nested `where` clauses (supported via `relationJoins` preview) allows fetching all necessary translations in a single round-trip. Additionally, using relation filters (e.g., `where: { language: { code } }`) eliminates the need for manual ID lookups.
**Action:** Use nested `include` with relation filters for list retrieval and implement internal caching for frequently accessed static metadata (e.g., language codes).
