## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2026-05-22 - [Eliminating N+1 Queries in Multilingual Article Service]
**Learning:** Fetching translated tags for each article in a list (the N+1 pattern) significantly degrades performance as the list grows. By using Prisma's nested `include` with filters (e.g., `translations: { where: { languageCode } }`) and a synchronous formatting helper, database round-trips are reduced from O(N) to O(1).
**Action:** Always prefer bulk fetching of related translations via nested Prisma `include` blocks rather than sequential async mapping for list-based retrieval methods.
