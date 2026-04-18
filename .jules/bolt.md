## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.
## 2025-05-15 - [Database Query Optimization in Prisma]
**Learning:** N+1 query patterns in service layers can be eliminated by leveraging Prisma's relation filters and nested `include` blocks. Using `originalLanguage: { code }` in a `where` clause eliminates the need for a separate query to resolve a language ID. Pre-fetching tag translations within the main article query allows for synchronous data processing, significantly reducing database round-trips.
**Action:** Always prefer relation filters over manual ID resolution and use nested `include` blocks to fetch related translations in a single query.
