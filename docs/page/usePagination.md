# `usePagination`

Import from `@omer-x/tailwind-ui-kit/page`. See the [README](../../README.md) for setup, theming and the other components.

The logic behind `Pagination`, for a completely custom layout. It holds no state, so it also works in server components.

```tsx
const items = usePagination({ totalItems, itemsPerPage, currentPage, siblings: 1 });
// [
//   { type: "previous", page: 9, disabled: false },
//   { type: "page", page: 1, current: false },
//   { type: "ellipsis" },
//   { type: "page", page: 10, current: true },
//   …
//   { type: "next", page: 11, disabled: false },
// ]
```
