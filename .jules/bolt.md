## 2025-05-14 - [Image Optimization & Component Memoization]
**Learning:** Raw `<img>` tags in Next.js bypass the built-in image optimization pipeline, leading to larger layout shifts and unoptimized delivery. Wrapping frequently-rendered list items like `ArticleCard` in `React.memo` and memoizing derived computations like reading time prevents redundant re-renders when the article list updates (e.g., during filtering).
**Action:** Always prefer the project's `OptimizedImage` component over raw `<img>` tags and apply `React.memo` to reusable UI cards used in large lists.

## 2025-05-15 - [N+1 Query Resolution in Multilingual Services]
**Learning:** Fetching translations for related entities (like tags) in a loop within the service layer creates a severe N+1 bottleneck, especially in paginated lists. Prisma's `include` filters allow fetching these translations in a single database round-trip by pushing the filtering logic to the database level.
**Action:** Use nested `include` blocks with `where` filters in Prisma queries to fetch all necessary multilingual metadata upfront, and process them with synchronous helpers to avoid event loop congestion.
