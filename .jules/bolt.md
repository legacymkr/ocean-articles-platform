## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-15 - [N+1 Query Optimization in ArticleService]
**Learning:** Fetching article tags and their translations in separate database calls per article (N+1 problem) leads to significant latency in article lists. Consolidating these into a single database query using Prisma's nested `include` with `where` filters, combined with a synchronous formatting helper and a language code cache, significantly reduces database round-trips.
**Action:** For all many-to-many or nested relations in Prisma, prioritize using join-based `include` blocks with target filters (e.g., `languageCode`) to satisfy localization requirements in a single query. Utilize a static `Map` for frequently resolved metadata like language codes.
