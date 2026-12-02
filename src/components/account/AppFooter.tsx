/** Footer of the account app: same links as the other asn1click pages (Impressum on the landing, one privacy policy). */
export function AppFooter() {
  const link = 'transition-colors hover:text-foreground';
  return (
    <footer className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-border px-4 py-2 text-xs text-muted-foreground">
      <span>
        © {new Date().getFullYear()} asn1click · a product of{' '}
        <a className={link} href="https://v2xnow.de" target="_blank" rel="noreferrer">
          v2xnow.de
        </a>{' '}
        · Hosted in the EU
      </span>
      <span className="flex items-center gap-4">
        <a className={link} href="https://asn1click.com/impressum" target="_blank" rel="noreferrer">
          Impressum
        </a>
        <a className={link} href="https://tools.asn1click.com/doc/privacy.html" target="_blank" rel="noreferrer">
          Privacy
        </a>
        <a className={link} href="https://tools.asn1click.com/contact.html" target="_blank" rel="noreferrer">
          Contact
        </a>
      </span>
    </footer>
  );
}
