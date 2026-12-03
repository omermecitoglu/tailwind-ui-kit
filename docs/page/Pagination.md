# `Pagination`

Import from `@omer-x/tailwind-ui-kit/page`. See the [README](../../README.md) for setup, theming and the other components.

Pagination inside a `<nav>`. It shows previous/next arrows, the first and last pages, `siblings` pages on each side of the current one, and ellipses for gaps. It only decides which pages to show: **your app builds each link**, so typed routes stay type-safe.

| Prop | Type | Description |
|------|------|-------------|
| `totalItems` | `number` | Total number of items |
| `itemsPerPage` | `number` | Items per page |
| `currentPage` | `number` | Current page, starting at 1 |
| `siblings` | `number` | Pages shown on each side of the current one. Default `2`. `0` gives `« 1 … [50] … 100 »` |
| `renderLink` | `(page: number, props: PaginationLinkProps) => ReactElement` | Builds the link to `page`. Spread `props` (`children`, `aria-current="page"` on the current page, `aria-label` on the arrows) onto it. It can also be a `<button onClick>` for pagination without URLs |
| `renderButton` | render prop | Renders a disabled arrow (a disabled `<button>`) |
| `renderEllipsis` | render prop | Renders an ellipsis (a `<span aria-hidden>`) |
| `aria-label` | `string` | The navigation's label. Default `"Pagination"` |
| `previousLabel` / `nextLabel` | `string` | The arrows' accessible names. Default `"Previous page"` / `"Next page"` |
| `previousContent` / `nextContent` | `ReactNode` | The arrows' content, e.g. icons. Default `«` / `»` |
| `className` | `string` | Classes for the `<nav>`. Default `flex gap-3` |
| …rest | `<nav>` props | |

Style the current page with `aria-[current=page]:`.

```tsx
import { Link } from "@/i18n/navigation";

<Pagination
  totalItems={total}
  itemsPerPage={20}
  currentPage={page}
  renderLink={(page, props) => (
    <Link {...props} href={{ pathname: "/products", query: { ...searchParams, page } }} className="px-3 py-1 aria-[current=page]:font-bold" />
  )}
  renderButton={<button className="px-3 py-1 disabled:opacity-50" />}
  renderEllipsis={<span className="px-3 py-1" />}
/>
```

**From a server page.** `Pagination` is a client component, and a server component can't pass it a function such as `renderLink`. Define `renderLink` in your own `"use client"` component, so the page passes only plain props:

```tsx
// src/components/ProductPagination.tsx
"use client";
import { Pagination } from "@omer-x/tailwind-ui-kit/page";
import { Link } from "@/i18n/navigation";

type ProductPaginationProps = { total: number, page: number, search?: string };

const ProductPagination = ({ total, page, search }: ProductPaginationProps) => (
  <Pagination
    totalItems={total}
    itemsPerPage={20}
    currentPage={page}
    renderLink={(page, props) => <Link {...props} href={{ pathname: "/products", query: { q: search, page } }} />}
  />
);

export default ProductPagination;
```

```tsx
// app/products/page.tsx (a server component)
<ProductPagination total={total} page={page} search={search} />
```

To render the pagination entirely on the server, build it from [`usePagination`](usePagination.md). It is plain logic with no directive, so it runs in server components.
