## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2026-04-23 - [N+1 Query Elimination in ArticleService]
**Learning:** N+1 query patterns in Prisma (e.g., fetching tag translations for each article in a loop) create significant database overhead. Using nested `include` blocks with `where` filters allows fetching all related data in a single round-trip. Memoizing static data like language codes in a `Map` further reduces redundant lookups.
**Action:** Use eager loading via nested `include` for related translations and implement synchronous data formatters to process pre-fetched results.
