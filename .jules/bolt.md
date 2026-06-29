## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2026-06-29 - [N+1 Query Elimination & Search Debouncing]
**Learning:** Fetching article tags in a map loop created an N+1 query bottleneck, increasing database round-trips linearly with the number of articles. Implementing a synchronous formatter and using Prisma's nested 'include' with 'relationJoins' reduces this to a single query. On the frontend, debouncing search input and using 'useMemo' for filtering prevents expensive UI jitter and redundant list processing during rapid typing.
**Action:** Use nested Prisma includes for relations in list views and always debounce high-frequency filter inputs.
