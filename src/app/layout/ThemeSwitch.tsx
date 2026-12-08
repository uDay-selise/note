import { Monitor, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type ThemeChoice = "light" | "dark" | "auto";
const THEME_KEY = "app-theme";

function readChoice(): ThemeChoice {
  const stored = localStorage.getItem(THEME_KEY);
  return stored === "light" || stored === "dark" || stored === "auto" ? stored : "auto";
}

function applyChoice(choice: ThemeChoice): void {
  const dark =
    choice === "dark" ||
    (choice === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
}

export function ThemeSwitch() {
  const [choice, setChoice] = useState<ThemeChoice>(readChoice);

  useEffect(() => {
    applyChoice(choice);
    localStorage.setItem(THEME_KEY, choice);
    if (choice !== "auto") return;
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyChoice("auto");
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [choice]);

  const options: { value: ThemeChoice; label: string; icon: typeof Sun }[] = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "auto", label: "Auto", icon: Monitor }
  ];

  return (
    <div className="ds-theme-switch" role="group" aria-label="Colour mode">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={choice === option.value ? "ds-active" : ""}
          aria-label={option.label}
          aria-pressed={choice === option.value}
          title={option.label}
          onClick={() => setChoice(option.value)}
        >
          <option.icon />
        </button>
      ))}
    </div>
  );
}
