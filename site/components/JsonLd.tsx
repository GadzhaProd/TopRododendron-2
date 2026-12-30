// Facts of a page for search engines (schema.org), not drawn. `<` is escaped, so a text can never close the script.
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
