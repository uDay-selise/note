import { Languages } from "lucide-react";
import { useT } from "../../lib/i18n/LocalizationProvider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "../../shared/ui/dropdown-menu";

export function LanguageSwitcher() {
  const { language, languages, setLanguage } = useT();
  if (languages.length < 2) return null;
  const current = languages.find((entry) => entry.code === language);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="ds-lang-switch" aria-label="Change language">
        <Languages /> {current?.name ?? language}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[160px]">
        {languages.map((entry) => (
          <DropdownMenuItem key={entry.code} onSelect={() => setLanguage(entry.code)}>
            {entry.name}{entry.code === language ? " \u2713" : ""}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
