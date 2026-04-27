## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-15 - [Prisma N+1 Optimization Scoping]
**Learning:** When using Prisma nested `include` with filters (e.g., `where: { languageCode }`), the filtering variable must be resolved *before* the query execution to avoid TypeScript scoping errors (TS18004) or redundant per-item database lookups. Standardizing on a static `languageCache` in services allows for O(1) language code resolution across multiple methods.
**Action:** Always resolve `languageCode` using a cached lookup or parameter before entering Prisma `findMany` calls with nested relations to ensure O(1) query performance for translated metadata.
