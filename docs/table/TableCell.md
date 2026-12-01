# `TableCell`

Import from `@omer-x/tailwind-ui-kit/table`. See the [README](../../README.md) for setup, theming and the other components.

A `<td>` that accepts all `<td>` props (`colSpan`, `rowSpan`, `title`, event handlers, …).

| Prop | Type | Description |
|------|------|-------------|
| `overflow` | `"wrap" \| "truncate"` | `"wrap"` (default) is a normal `<td>`. `"truncate"` keeps the content on one line and cuts it with an ellipsis instead of widening the column. Exposed as `data-overflow`. |

```tsx
<tr>
  <TableCell overflow="truncate" className="max-w-48">{product.description}</TableCell>
  <TableCell overflow={expanded ? "wrap" : "truncate"}>{product.notes}</TableCell>
</tr>
```
