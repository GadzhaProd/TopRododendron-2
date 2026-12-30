/** An e-mail address in running text: where it does not fit its line it breaks after the "@", not in the middle of a word. */
export function MailText({ children }: { children: string }) {
  const at = children.indexOf('@') + 1;
  return at ? (
    <>
      {children.slice(0, at)}
      <wbr />
      {children.slice(at)}
    </>
  ) : (
    children
  );
}
