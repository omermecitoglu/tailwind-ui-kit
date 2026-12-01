# `@omer-x/tailwind-ui-kit/elements`

Bare HTML elements whose only addition is a `render` prop (`RenderProp<Tag>`): `JustAnchor` (`<a>`), `JustButton` (`<button>`), `JustDiv` (`<div>`), `JustInput` (`<input>`) and `JustSpan` (`<span>`). They take all props of their element and add no styles.

```tsx
import { JustDiv } from "@omer-x/tailwind-ui-kit/elements";

<JustDiv className="p-4" render={<section />}>…</JustDiv>
```
