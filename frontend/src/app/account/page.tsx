import AccountProfile from "@/components/account/AccountProfile";
import { AccountAccessGuard } from "@/components/account/AccountAccessGuard";

export default function AccountPage() {
  return (
    <AccountAccessGuard>
      <AccountProfile />
    </AccountAccessGuard>
  );
}
