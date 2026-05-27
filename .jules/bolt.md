## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-27 - [Eliminating N+1 Queries for Nested Relations]
**Learning:** Multilingual entities often suffer from N+1 queries when fetching translations for relations (like tags) in a loop. Prisma's `include` with nested `where` filters, combined with the `relationJoins` preview feature, allows fetching all required data in a single database round-trip.
**Action:** Avoid executing asynchronous translation lookups inside mapping loops. Resolve the target `languageCode` upfront and use nested Prisma `include` blocks to fetch all relations and their relevant translations in one go.
