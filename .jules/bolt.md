## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-15 - [Database N+1 Query Optimization in ArticleService]
**Learning:** Fetching related data (like tag translations) within a `.map()` or loop after the primary database query creates an N+1 performance bottleneck. Using Prisma's nested `include` with filters allows fetching all necessary related data in a single database round-trip.
**Action:** Utilize Prisma's nested `include` blocks to eager-load related records and implement synchronous in-memory formatting helpers to process the data, avoiding additional database calls during result processing.
