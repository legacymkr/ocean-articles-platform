## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.
## 2026-04-05 - [N+1 Query Elimination in ArticleService]
**Learning:** Pre-fetching related translations using Prisma's nested `include` and `where` filters effectively eliminates N+1 database queries during article list retrieval. Synchronous in-memory formatting of these pre-fetched tags is significantly more efficient than repeated asynchronous service calls.
**Action:** Always include filtered tag translations in the primary database query and use a synchronous helper to format them before returning data.
