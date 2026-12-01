import { Dropdown } from "@/components/shared";
import { Avatar as BaseAvatar } from "@/components/ui";
import { AlertRegular, PersonRegular, SignOutRegular } from "@fluentui/react-icons";
import { Box } from "@mui/material";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLogout } from "@/Hooks/auth";
import { useAuthStore } from "@/store/auth";
import { isAdminRole, isVendorRole } from "@/lib/roles";
import { fullName } from "@/lib/format";
import { notificationsPath } from "@/pages/notifications/notificationLib";

const LOGOUT = "__logout";

/** Header avatar: real photo + name, profile, notifications and sign out. */
export default function Avatar() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const permission = useAuthStore((s) => s.permission);
  const { logout } = useLogout();
  const [anchorEl, setAnchorEl] = useState(/** @type {(EventTarget & HTMLDivElement) | null} */ (null));

  const items = useMemo(() => {
    const profile = isAdminRole(permission) ? "/dashboard/admin/profile" : isVendorRole(permission) ? "/dashboard/seller/seller-settings" : "/account?section=profile";
    return [
      { label: "My profile", icon: PersonRegular, path: profile },
      { label: "Notifications", icon: AlertRegular, path: notificationsPath(permission) },
      { label: "Sign out", icon: SignOutRegular, path: LOGOUT },
    ];
  }, [permission]);

  return (
    <Box>
      <BaseAvatar size={30} imageUrl={user?.avatar || ""} name={fullName(user)} onClick={(e) => setAnchorEl(e.currentTarget)} />
      <Dropdown
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        items={items}
        renderItem={(item) => ({ label: item.label, value: item.path, icon: item.icon })}
        onSelect={(val) => {
          setAnchorEl(null);
          if (val === LOGOUT) logout();
          else navigate(val);
        }}
      />
    </Box>
  );
}
