## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2026-06-23 - [N+1 Query Elimination in ArticleService]
**Learning:** Fetching related data (like tags and their translations) in a loop using separate database queries creates a major performance bottleneck (N+1 problem). Prisma's nested `include` with filtered `where` blocks allows fetching all required localized data in a single round-trip. Combining this with a synchronous formatting helper and metadata caching (e.g., for languages) significantly reduces database load.
**Action:** Use nested Prisma includes to pre-fetch all localized data and process it synchronously in services to avoid N+1 query patterns.
