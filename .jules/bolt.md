# Bolt's Journal ⚡

## 2025-05-15 - [Shared IntersectionObserver Pattern]
**Learning:** Creating a new `IntersectionObserver` for every element (O(N)) in a list significantly increases memory overhead and CPU usage during scroll events. In React, this pattern often leads to performance degradation as lists grow.
**Action:** Use a singleton `ObserverRegistry` to share observer instances based on configuration (threshold/rootMargin). This reduces the number of active observers to O(1) per option set regardless of the number of elements.

## 2025-05-15 - [Derived State vs useEffect Filtering]
**Learning:** Filtering a list in `useEffect` and storing it in a separate state causes an unnecessary extra render cycle (Initial render -> State update -> Second render).
**Action:** Use `useMemo` to derive filtered results directly from source data and search queries. This ensures the UI updates synchronously in a single pass and avoids keeping redundant state.

## 2025-05-15 - [Search Debouncing for Local Filtering]
**Learning:** Even with efficient local filtering, running logic on every keystroke in a large list can cause "input lag" if the filter predicate is complex or the list is large enough to trigger significant DOM churn.
**Action:** Always debounce search query updates (e.g., 300ms) before using them in filtering logic to keep the UI responsive during rapid typing.
