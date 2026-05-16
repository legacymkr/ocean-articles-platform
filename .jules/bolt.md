## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-15 - [N+1 Query Elimination in Article Services]
**Learning:** Calling asynchronous database lookups within `Array.map` or `Promise.all` loops (like `getTranslatedTags`) creates N+1 query bottlenecks that scale linearly with the number of items. Prisma's `include` feature with nested `where` filters allows fetching related data (like tag translations) in a single database round-trip.
**Action:** Replace sequential database calls in loops with nested Prisma `include` blocks and perform data formatting in-memory using synchronous helper methods.
