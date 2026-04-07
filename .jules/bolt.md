## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-14 - [Eliminating N+1 Prisma Queries for Translations]
**Learning:** Fetching tag translations in a loop using separate asynchronous database calls (N+1 pattern) creates significant overhead, especially for long lists of articles. Prisma's `include` blocks with nested filters allow fetching all necessary translations in a single database round-trip.
**Action:** Use nested `include` statements with filtered relations in Prisma queries and implement synchronous formatting helpers like `ArticleService.formatTags` to process pre-fetched data.
