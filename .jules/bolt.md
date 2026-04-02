## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-15 - [Eliminating N+1 Queries in Prisma Services]
**Learning:** In multi-language applications, fetching related data like tag translations can easily lead to N+1 query patterns if not handled correctly in the initial database fetch. Using nested Prisma `include` blocks with `where` filters allows for fetching exactly the required translations in a single database round-trip, which is significantly more efficient than asynchronous mapping or manual batching.
**Action:** Prefer using filtered `include` statements in Prisma services to pre-fetch localized metadata, and implement synchronous formatting helpers to process this data without additional database calls.
