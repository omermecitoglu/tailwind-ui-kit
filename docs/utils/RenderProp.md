# `RenderProp`

Import from `@omer-x/tailwind-ui-kit/utils`. See the [README](../../README.md) for setup, theming and the other components.

The type of every `render` and `render*` prop: `RenderProp<Tag, State>` is an element, or a function `(props, state) => ReactElement`. `props` are the props of `Tag` (spread them onto your element) and `state` is the component's state (`object` when it has none).
