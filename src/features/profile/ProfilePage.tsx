import { Mail, ShieldCheck } from "lucide-react";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { LoadingScreen } from "../../shared/ui/LoadingScreen";
import { useCurrentUser, userDisplayName, userInitials } from "./useCurrentUser";

function roleList(profile?: { roles?: unknown }): string[] {
  const roles = profile?.roles;
  if (!Array.isArray(roles)) return [];
  return roles.filter((role): role is string => typeof role === "string");
}

export function ProfilePage() {
  const me = useCurrentUser();
  const { t } = useT();
  const profile = me.data?.data;

  if (me.isLoading) return <LoadingScreen />;

  const name = userDisplayName(profile);
  const roles = roleList(profile);

  return (
    <div className="profile">
      <header className="profile-head">
        <h1 className="ds-h1">{t("profile.title")}</h1>
        <p className="ds-muted">{t("profile.subtitle")}</p>
      </header>

      <section className="ds-card profile-card">
        <div className="profile-identity">
          <span className="ds-avatar ds-avatar-xl">{userInitials(profile)}</span>
          <div className="profile-text">
            <span className="ds-label-caps">{t("profile.account")}</span>
            <h2 className="profile-name">{name || t("profile.title")}</h2>
            {profile?.email ? (
              <span className="profile-email">
                <Mail size={15} /> {profile.email}
              </span>
            ) : null}
          </div>
        </div>

        <div className="profile-divider" />

        <dl className="ds-facts profile-facts">
          <div>
            <dt>{t("profile.email")}</dt>
            <dd>{profile?.email || t("profile.none")}</dd>
          </div>
          <div>
            <dt>{t("profile.roles")}</dt>
            <dd>
              {roles.length > 0 ? (
                <span className="profile-roles">
                  {roles.map((role) => (
                    <span key={role} className="ds-badge ds-badge-info">
                      <ShieldCheck size={12} /> {role}
                    </span>
                  ))}
                </span>
              ) : (
                t("profile.none")
              )}
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
