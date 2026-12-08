import { Check, LogIn } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../../app/providers/AuthProvider";
import { blocksClient } from "../../lib/blocks/client";
import { isLoginConfigured } from "../../lib/blocks/config";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { Alert } from "../../shared/ui/Alert";

export function LoginPage({ returnTo }: { returnTo?: string }) {
  const { login } = useAuth();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const { t } = useT();
  const configured = isLoginConfigured();

  const signupSettings = useQuery({
    queryFn: () => blocksClient.iam.signupSettings.get(),
    queryKey: ["iam", "signup-settings"],
    staleTime: 5 * 60_000
  });
  const signupOn =
    Boolean(signupSettings.data?.isSignUpEnable) ||
    Boolean(signupSettings.data?.isEmailPasswordSignUpEnabled);

  async function handleLogin() {
    setError(undefined);
    setPending(true);
    try {
      await login(returnTo);
    } catch (caught) {
      console.error("Sign-in could not be opened", caught);
      setError(t("auth.openFailed"));
      setPending(false);
    }
  }

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div className="auth-brand"><span className="brand-mark"><Check size={18} /></span><span>{t("app.name")}</span></div>
        <h2>{t("auth.welcome")}</h2>
        <p>{t("auth.subtitle")}</p>
        {!configured ? <Alert tone="warn">{t("auth.notConfigured")}</Alert> : null}
        {error ? <Alert tone="error">{error}</Alert> : null}
        <button className="ds-btn ds-btn-lg auth-submit" disabled={!configured || pending} onClick={handleLogin}>
          <LogIn /> {pending ? t("auth.redirecting") : signupOn ? t("auth.signInOrCreate") : t("auth.signIn")}
        </button>
      </div>
    </div>
  );
}
