"use client";
import { Drawer } from "@base-ui/react/drawer";
import type { ReactNode } from "react";

type DrawerProviderProps = {
  children?: ReactNode,
};

/**
 * Tells `BaseDrawer.Indent` and `BaseDrawer.IndentBackground` whether any drawer inside it is open.
 * Usually placed once around the app. Renders no element.
 */
const DrawerProvider = (props: DrawerProviderProps) => <Drawer.Provider {...props} />;

export default DrawerProvider;
