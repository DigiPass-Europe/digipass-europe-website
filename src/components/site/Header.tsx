import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "./Logo";
import { NAV } from "./nav";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { MobileNav } from "./MobileNav";

// From xl the menu has its own row, so the logo keeps its full size whatever the length of the labels.
export function Header() {
  const t = useTranslations("nav");
  const s = useTranslations("navShort");
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-x relative flex h-18 items-center justify-between gap-6 xl:h-16">
        <Link href="/" className="focus-ring flex shrink-0 items-center rounded" aria-label="DigiPass:Europe — home">
          <Logo height={26} />
        </Link>
        <div className="hidden items-center gap-3 xl:flex">
          <LocaleSwitcher />
          <Link href="/login" className="focus-ring whitespace-nowrap rounded px-2 py-2 text-sm text-ink-soft hover:text-ink">
            {t("login")}
          </Link>
          <Link href="/join" className="focus-ring inline-flex h-10 items-center whitespace-nowrap rounded-md bg-blue px-4 text-sm font-semibold text-white transition hover:bg-[#002a80]">
            {t("join")}
          </Link>
        </div>
        <MobileNav />
      </div>
      <nav className="container-x hidden h-10 items-start xl:flex" aria-label="Main">
        <div className="-ml-2 flex gap-2">
          {NAV.map((item) => (
            <Link key={item.key} href={item.href} className="focus-ring whitespace-nowrap rounded px-2 py-1.5 text-[0.9375rem] text-ink-soft transition hover:text-ink">
              {s(item.key)}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
