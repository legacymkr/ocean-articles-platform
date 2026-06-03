## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-15 - [N+1 Query Elimination in Multilingual Services]
**Learning:** In a multilingual schema with join tables (like `Article` -> `ArticleTag` -> `Tag` -> `TagTranslation`), fetching localized metadata for lists often results in N+1 queries if handled in separate async loops. Using Prisma's nested `include` with filters (e.g., `include: { tags: { include: { tag: { include: { translations: { where: { languageCode } } } } } } }`) allows fetching all necessary data in a single round-trip.
**Action:** Always prefer nested Prisma includes with filters for localized relations. Implement synchronous formatters to transform the deep nested structure into a flat API response, and use a static cache for frequently accessed metadata like language codes.
