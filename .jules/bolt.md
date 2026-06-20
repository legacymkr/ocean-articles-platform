## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-06-20 - [Eliminated N+1 Queries for Tag Translations]
**Learning:** Fetching article tags in a loop using a separate async helper method (`getTranslatedTags`) created an N+1 query problem, where a list of 10 articles triggered 11+ database queries. Using Prisma's nested `include` with filters and a synchronous formatting helper reduces this to exactly 2 queries per page regardless of list size.
**Action:** Always use Prisma's nested `include` for related data in lists and process results synchronously to maintain O(1) query complexity for list operations.
