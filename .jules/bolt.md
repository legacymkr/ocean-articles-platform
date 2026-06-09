## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-15 - [N+1 Query Elimination in Multilingual Services]
**Learning:** In the Galatide codebase, article tag translations were triggering N+1 database queries because they were fetched in a loop after the main article query. By using Prisma's nested `include` with filters and resolving the `languageCode` upfront, we can fetch all required data in a single database round-trip.
**Action:** When fetching related entities that require language-specific filtering, always resolve the `languageCode` (using `getLanguageCodeById` with its `languageCache`) before the main Prisma query to enable efficient nested `include` filters.
