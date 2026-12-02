"use client";
import BaseToolbarButton from "./BaseToolbarButton";
import BaseToolbarGroup from "./BaseToolbarGroup";
import BaseToolbarInput from "./BaseToolbarInput";
import BaseToolbarLink from "./BaseToolbarLink";
import BaseToolbarRoot from "./BaseToolbarRoot";
import BaseToolbarSeparator from "./BaseToolbarSeparator";

/**
 * A row (or column) of buttons, links and inputs that the arrow keys move through, with one tab stop.
 * Put `BaseToolbar.Button`, `.Link`, `.Input`, `.Group` and `.Separator` inside it. Renders a `<div>` with `role="toolbar"`.
 */
const BaseToolbar = Object.assign(BaseToolbarRoot, {
  Button: BaseToolbarButton,
  Link: BaseToolbarLink,
  Input: BaseToolbarInput,
  Group: BaseToolbarGroup,
  Separator: BaseToolbarSeparator,
});

export default BaseToolbar;
