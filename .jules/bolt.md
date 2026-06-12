## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-15 - [Eliminating N+1 Tag Translations]
**Learning:** Fetching tag translations for each article in a list using a separate `ArticleService.getTranslatedTags` call creates an N+1 query pattern. Prisma's `include` feature can be used to pre-fetch these translations in the main query, even with specific language filters. A synchronous `formatTags` helper can then transform the nested structure for the UI, significantly reducing database round-trips.
**Action:** When fetching lists of entities with translated relations, always use nested `include` blocks with `where` filters and process the results synchronously to avoid N+1 overhead.
