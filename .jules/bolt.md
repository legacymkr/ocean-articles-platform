## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-15 - [N+1 Query Elimination in Multilingual Service]
**Learning:** In the `ArticleService`, fetching translated tags for each article in a list triggered N+1 database queries because the translation logic was handled in an async map. Prisma's `include` filters on relations (enabled by the `relationJoins` preview feature) allow for eager loading of specific translations (e.g., `tag.translations` filtered by `languageCode`), which can then be flattened in-memory to reduce database round-trips by ~80% for list views.
**Action:** Always prefer nested `include` blocks with targeted filters for relational data that requires localization, and use a synchronous formatting helper to flatten the results instead of iterative async database calls.
