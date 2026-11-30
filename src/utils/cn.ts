import { cn as baseCn } from "cn";

/**
 * @deprecated Use `cn` from the `cn` package directly instead:
 * `import { cn } from "cn";`
 */
export function cn(...inputs: Parameters<typeof baseCn>) {
  return baseCn(...inputs);
}
