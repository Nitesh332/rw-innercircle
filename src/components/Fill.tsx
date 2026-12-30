/** A legal detail, or a highlighted blank while it is missing. */
export function Fill({ value, label }: { value: string; label: string }) {
  return value ? <>{value}</> : <mark>[{label}]</mark>;
}
