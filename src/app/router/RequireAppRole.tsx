import type { ReactNode } from "react";
import { useCurrentUser } from "../../features/profile/useCurrentUser";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { LoadingScreen } from "../../shared/ui/LoadingScreen";

export const APP_ROLE = "owner";

// Every screen behind sign-in also needs the app's role. A signed-in person
// without it sees a plain notice; nobody can sign up into this app.
export function RequireAppRole({ children }: { children: ReactNode }) {
  const me = useCurrentUser();
  const { t } = useT();

  if (me.isLoading) return <LoadingScreen />;

  const item = me.data?.data as { roles?: unknown; permissions?: unknown } | undefined;
  const holders = (raw: unknown): string[] => {
    if (Array.isArray(raw)) return raw.filter((value): value is string => typeof value === "string");
    if (raw && typeof raw === "object") {
      return Object.values(raw as Record<string, unknown>)
        .flatMap((value) => (Array.isArray(value) ? value : []))
        .filter((value): value is string => typeof value === "string");
    }
    return [];
  };

  const roles = holders(item?.roles);
  const permissions = holders(item?.permissions);
  const allowed = roles.includes(APP_ROLE) || permissions.includes(APP_ROLE);

  if (!allowed) {
    return (
      <div className="invited-screen">
        <div className="ds-card">
          <h2 className="ds-h2">{t("invited.title")}</h2>
          <p className="ds-muted">{t("invited.body")}</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
