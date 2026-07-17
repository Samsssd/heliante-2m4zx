/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

const BRAND = "Heliante";
const LOGO_URL = null;
const AUTH_LABEL = "Mon compte";
const NAV_ITEMS = [{"href":"#gamme","label":"La gamme"},{"href":"#recettes","label":"Recettes"},{"href":"#rituel","label":"Le rituel"}] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)] shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex min-h-16 w-full max-w-7xl items-center gap-3 px-4 sm:gap-5 sm:px-6 lg:px-8">
        <Link className="flex min-w-0 shrink-0 items-center gap-2.5 text-[var(--foreground)] no-underline" href="/" aria-label={BRAND}>
          {LOGO_URL ? <img className="block h-9 w-auto max-w-32 shrink-0 object-contain sm:max-w-40" src={LOGO_URL} alt="" /> : null}
          <span className={LOGO_URL ? "hidden truncate text-sm font-bold tracking-tight sm:block lg:text-base" : "truncate text-base font-bold tracking-tight"}>{BRAND}</span>
        </Link>
        <nav className="ml-auto hidden items-center gap-1 md:flex" aria-label="Navigation principale">
          {NAV_ITEMS.map((item) => <Link className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-[var(--muted-foreground)] no-underline transition-colors hover:bg-[var(--muted)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]" key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <Link className="ml-auto inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] px-3.5 text-xs font-semibold leading-tight text-[var(--primary-foreground)] no-underline transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)] sm:px-5 sm:text-sm md:ml-2" href="/auth">{AUTH_LABEL}</Link>
      </div>
    </header>
  );
}
