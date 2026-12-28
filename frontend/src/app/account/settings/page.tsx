import AccountSettings from "@/components/account/AccountSettings";
import { AccountAccessGuard } from "@/components/account/AccountAccessGuard";

export default function AccountSettingsPage() {
  return (
    <AccountAccessGuard>
      <AccountSettings />
    </AccountAccessGuard>
  );
}
