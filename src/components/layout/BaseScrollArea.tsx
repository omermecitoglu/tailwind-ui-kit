"use client";
import BaseScrollAreaContent from "./BaseScrollAreaContent";
import BaseScrollAreaCorner from "./BaseScrollAreaCorner";
import BaseScrollAreaRoot, { type BaseScrollAreaRootProps, type ScrollAreaState } from "./BaseScrollAreaRoot";
import BaseScrollAreaScrollbar, { type ScrollAreaOrientation, type ScrollAreaSize, type ScrollbarState } from "./BaseScrollAreaScrollbar";
import BaseScrollAreaThumb, { type ScrollAreaThumbState } from "./BaseScrollAreaThumb";
import BaseScrollAreaViewport from "./BaseScrollAreaViewport";
import type { RenderProp } from "../../utils/render";
import type { ReactNode, Ref } from "react";

type BaseScrollAreaProps = BaseScrollAreaRootProps & {
  /** The scrollable content. */
  children?: ReactNode,
  /**
   * Which scrollbars are rendered. `"both"` adds the corner where they meet.
   * @default "vertical"
   */
  scrollbars?: ScrollAreaOrientation | "both",
  /** The scrollbars' thickness. */
  size?: ScrollAreaSize,
  /**
   * Keeps the scrollbars in the DOM when their axis doesn't overflow.
   * @default false
   */
  keepScrollbarsMounted?: boolean,
  /** A ref to the viewport, the element that scrolls (e.g. to call `scrollTo`). */
  viewportRef?: Ref<HTMLDivElement>,
  /** Classes for the viewport `<div>`, the element that scrolls. */
  viewportClassName?: string,
  renderViewport?: RenderProp<"div", ScrollAreaState>,
  /** Classes for the content `<div>` inside the viewport. */
  contentClassName?: string,
  renderContent?: RenderProp<"div", ScrollAreaState>,
  /** Classes for every scrollbar `<div>`. Tell them apart with `data-[orientation=…]:` variants. */
  scrollbarClassName?: string,
  renderScrollbar?: RenderProp<"div", ScrollbarState>,
  /** Classes for every thumb `<div>`, the draggable part of a scrollbar. */
  thumbClassName?: string,
  renderThumb?: RenderProp<"div", ScrollAreaThumbState>,
  /** Classes for the corner `<div>` where the scrollbars meet. */
  cornerClassName?: string,
  renderCorner?: RenderProp<"div">,
};

/**
 * A native scroll container with custom scrollbars. Give it a height (`h-64`) or a maximum height (`max-h-64`),
 * and color the thumbs with `thumbClassName`. Renders a `<div>` with the viewport, its content and the scrollbars.
 */
const BaseScrollArea = ({
  children,
  scrollbars = "vertical",
  size = "md",
  keepScrollbarsMounted = false,
  viewportRef,
  viewportClassName,
  renderViewport,
  contentClassName,
  renderContent,
  scrollbarClassName,
  renderScrollbar,
  thumbClassName,
  renderThumb,
  cornerClassName,
  renderCorner,
  ...otherProps
}: BaseScrollAreaProps) => {
  const orientations: ScrollAreaOrientation[] = scrollbars === "both" ? ["vertical", "horizontal"] : [scrollbars];
  return (
    <BaseScrollAreaRoot {...otherProps}>
      <BaseScrollAreaViewport ref={viewportRef} render={renderViewport} className={viewportClassName}>
        <BaseScrollAreaContent render={renderContent} className={contentClassName}>
          {children}
        </BaseScrollAreaContent>
      </BaseScrollAreaViewport>
      {orientations.map(orientation => (
        <BaseScrollAreaScrollbar
          key={orientation}
          orientation={orientation}
          size={size}
          keepMounted={keepScrollbarsMounted}
          render={renderScrollbar}
          className={scrollbarClassName}
        >
          <BaseScrollAreaThumb render={renderThumb} className={thumbClassName} />
        </BaseScrollAreaScrollbar>
      ))}
      {scrollbars === "both" && (
        <BaseScrollAreaCorner render={renderCorner} className={cornerClassName} />
      )}
    </BaseScrollAreaRoot>
  );
};

export default Object.assign(BaseScrollArea, {
  Root: BaseScrollAreaRoot,
  Viewport: BaseScrollAreaViewport,
  Content: BaseScrollAreaContent,
  Scrollbar: BaseScrollAreaScrollbar,
  Thumb: BaseScrollAreaThumb,
  Corner: BaseScrollAreaCorner,
});
