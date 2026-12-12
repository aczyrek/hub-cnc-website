/** Serializes JSON-LD for an inline script; `<` is escaped so content cannot close the tag. */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replaceAll('<', '\\u003c');
}
