import { Mail } from "lucide-react";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { LoadingScreen } from "../../shared/ui/LoadingScreen";
import { useCurrentUser, userDisplayName, userInitials } from "./useCurrentUser";

export function ProfilePage() {
  const me = useCurrentUser();
  const { t } = useT();
  const profile = me.data?.data;

  if (me.isLoading) return <LoadingScreen />;

  const name = userDisplayName(profile);

  return (
    <div className="ds-stack">
      <h1 className="ds-h1">{t("profile.title")}</h1>
      <div className="ds-card">
        <div className="profile-row">
          <span className="avatar avatar-lg">{userInitials(profile)}</span>
          <div className="profile-lines">
            <h2 className="ds-h3">{name || t("profile.title")}</h2>
            {profile?.email ? <span className="ds-muted"><Mail size={14} /> {profile.email}</span> : null}
          </div>
        </div>
      </div>
    </div>
  );
}
