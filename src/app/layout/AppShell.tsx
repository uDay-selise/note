import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitch } from "./ThemeSwitch";
import { UserMenu } from "./UserMenu";
import { navItems } from "./navItems";
import { useT } from "../../lib/i18n/LocalizationProvider";

export function AppShell({ activePath, children, onNavigate }: { activePath: string; children: ReactNode; onNavigate: (path: string) => void }) {
  const { t } = useT();

  return (
    <div className="todo-frame">
      <header className="todo-topbar">
        <a className="todo-brand" href="/" onClick={(event) => { event.preventDefault(); onNavigate("/"); }}>
          <span className="brand-mark"><Check size={18} /></span>
          <span>{t("app.name")}</span>
        </a>
        <nav className="todo-nav" aria-label="Main">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={activePath === item.href ? "active" : ""}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(item.href);
              }}
            >
              {t(item.labelKey)}
            </a>
          ))}
        </nav>
        <div className="spacer" />
        <LanguageSwitcher />
        <ThemeSwitch />
        <UserMenu onNavigate={onNavigate} />
      </header>
      <main className="todo-main">{children}</main>
    </div>
  );
}
