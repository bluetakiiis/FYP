import ChangePassword from "@/components/account/ChangePassword";
import { AccountAccessGuard } from "@/components/account/AccountAccessGuard";

export default function ChangePasswordPage() {
  return (
    <AccountAccessGuard>
      <ChangePassword />
    </AccountAccessGuard>
  );
}
