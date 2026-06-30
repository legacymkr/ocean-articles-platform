## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-15 - [Eliminating N+1 Queries with Prisma Includes]
**Learning:** Fetching related data (like tag translations) in a loop using asynchronous methods creates an N+1 query bottleneck. Prisma's nested `include` with `where` filters allows for eager fetching of localized relations in a single database round-trip. Refactoring from `Promise.all(map(async...))` to a synchronous `map` after eager fetching further reduces event loop overhead.
**Action:** Use nested Prisma `include` with filters to pre-fetch localized relations and process them with synchronous helper methods.
