import { AlertTriangle, Home } from "lucide-react";
import { useT } from "../../lib/i18n/LocalizationProvider";

export function ErrorPage({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const { t } = useT();
  return (
    <div className="ds-stack">
      <AlertTriangle size={42} />
      <h1 className="ds-h2">{t("common.error")}</h1>
      <button className="ds-btn" onClick={() => onNavigate?.("/")}>
        <Home size={16} /> {t("notFound.home")}
      </button>
    </div>
  );
}
