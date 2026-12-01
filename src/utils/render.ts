import { mergePropsN } from "@base-ui/react/merge-props";
import { useRender as useBaseUIRender } from "@base-ui/react/use-render";
import type { ComponentPropsWithRef, JSX, ReactElement } from "react";

// The public types stay kit-owned; Base UI's own types are only used inside these functions
type BaseUIRenderOptions = Parameters<typeof useBaseUIRender<Record<string, unknown>, Element, undefined>>[0];

export type IntrinsicTag = keyof JSX.IntrinsicElements;

type RenderFunction<Tag extends IntrinsicTag, State> = (props: ComponentPropsWithRef<Tag>, state: State) => ReactElement;

/**
 * Replaces the element a component renders.
 * An element is rendered with the component's props merged into it.
 * A function gets those props (spread them onto your element) and the component's state.
 */
export type RenderProp<Tag extends IntrinsicTag, State = object> = ReactElement | RenderFunction<Tag, State>;

export type UseRenderOptions<Tag extends IntrinsicTag, State extends object> = {
  /** The element rendered when `render` is missing. */
  defaultTagName: Tag,
  render?: RenderProp<Tag, State>,
  /** Props of the rendered element. They are merged into the `render` element's own props. */
  props?: ComponentPropsWithRef<Tag>,
  /** Passed to a `render` function, and set as data attributes (`{ checked: true }` → `data-checked`). */
  state?: State,
};

/**
 * Renders `defaultTagName`, or the element given by `render`, with `props` merged into it.
 * Build a component that takes a `render` prop with it.
 */
export function useRender<Tag extends IntrinsicTag, State extends object = object>({
  defaultTagName,
  render,
  props,
  state,
}: UseRenderOptions<Tag, State>): ReactElement {
  return useBaseUIRender({
    defaultTagName,
    render: render as BaseUIRenderOptions["render"],
    props: props as BaseUIRenderOptions["props"],
    state: state as BaseUIRenderOptions["state"],
  });
}

type Props<Tag extends IntrinsicTag> = ComponentPropsWithRef<Tag>;

/**
 * Merges props for one element, later ones winning.
 * Event handlers are chained (later ones run first), `className`s are joined and `style`s are merged.
 * `ref` is not merged.
 */
export function mergeProps<Tag extends IntrinsicTag>(...props: (Props<Tag> | undefined)[]): Props<Tag> {
  return mergePropsN(props as Parameters<typeof mergePropsN>[0]) as Props<Tag>;
}
