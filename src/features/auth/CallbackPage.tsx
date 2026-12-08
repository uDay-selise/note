import { useEffect, useRef, useState } from "react";
import { useAuth } from "../../app/providers/AuthProvider";
import { completeLogin } from "../../lib/blocks/auth";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { Alert } from "../../shared/ui/Alert";
import { LoadingScreen } from "../../shared/ui/LoadingScreen";

function credentialsMessage(raw: string): string | undefined {
  const text = raw.toLowerCase();
  if (text.includes("credential") || text.includes("invalid") || text.includes("access_denied") || text.includes("password")) {
    return "credentials";
  }
  return undefined;
}

export function CallbackPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { refresh } = useAuth();
  const { t } = useT();
  const [error, setError] = useState<string | undefined>();
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    completeLogin(window.location.href)
      .then((result) => {
        if (result.ok) {
          void refresh().then(() => onNavigate(result.returnTo));
          return;
        }
        console.error("Sign-in callback failed", result.message);
        setError(credentialsMessage(result.message) === "credentials" ? t("auth.credentials") : t("auth.failed"));
      })
      .catch((caught) => {
        console.error("Sign-in callback errored", caught);
        setError(t("auth.failed"));
      });
  }, [onNavigate, refresh, t]);

  if (error) {
    return (
      <div className="auth-screen">
        <div className="auth-card">
          <h2>{t("auth.failed")}</h2>
          <Alert tone="error">{error}</Alert>
          <button className="ds-btn ds-btn-lg auth-submit" onClick={() => onNavigate("/login")}>{t("auth.back")}</button>
        </div>
      </div>
    );
  }

  return <LoadingScreen />;
}
