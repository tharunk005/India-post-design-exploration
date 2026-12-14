/**
 * Joins truthy class names without adding a dependency.
 * Kept intentionally small: this project does not need Tailwind-aware merging
 * because components never accept conflicting utility overrides by design.
 */
export function cn(
  ...values: Array<string | false | null | undefined>
): string {
  return values.filter(Boolean).join(" ");
}
