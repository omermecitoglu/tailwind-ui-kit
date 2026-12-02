"use client";
import { createContext } from "react";
import type { ToolbarOrientation } from "./BaseToolbarRoot";

/** The toolbar's orientation, so its parts can pick their layout classes in JS. */
export const ToolbarOrientationContext = createContext<ToolbarOrientation>("horizontal");
