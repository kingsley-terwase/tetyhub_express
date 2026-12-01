import { useEffect, useRef, useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ActionButton } from "@/components/dashboard";
import { profileApi } from "@/services/api";
import { useAuthStore } from "@/store/auth";
import { useColor } from "@/contexts/color";
import { ROLES, getRoleBasePath } from "@/lib/roles";
import { getErrorMessage } from "@/Utils/Msg";

/**
 * Landing route for "Continue with Google": /auth/google/callback
 * The API signs the person in with a cookie before redirecting here, so we only need to
 * fetch GET /profile to learn who they are and rebuild the client session.
 * If the backend also appends ?csrfToken=… we keep it for state-changing requests.
 */
export default function GoogleCallbackPage() {
  const { fg } = useColor();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [error, setError] = useState("");
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    (async () => {
      try {
        const failure = params.get("error") || params.get("message");
        if (failure && params.get("error")) throw new Error(failure);
        const profile = await profileApi.get();
        const { role, addresses: _addresses, ...user } = profile ?? {};
        if (!Object.values(ROLES).includes(role)) throw new Error("We couldn't recognise your account type.");
        const csrfToken = params.get("csrfToken") || params.get("csrf_token") || null;
        setAuth({ user, permission: { role }, csrfToken });
        navigate(getRoleBasePath({ role }), { replace: true });
      } catch (e) {
        setError(getErrorMessage(e, "Google sign-in didn't complete. Please try again."));
      }
    })();
  }, [navigate, params, setAuth]);

  return (
    <Stack alignItems="center" justifyContent="center" gap={2} sx={{ minHeight: "100vh", px: 2, textAlign: "center" }}>
      {error ? (
        <>
          <Typography sx={{ fontWeight: 800, fontSize: 20, color: fg.primary }}>Couldn't sign you in</Typography>
          <Typography sx={{ maxWidth: 420, color: fg.secondary }}>{error}</Typography>
          <ActionButton onClick={() => navigate("/login", { replace: true })}>Back to login</ActionButton>
        </>
      ) : (
        <Box><Typography sx={{ fontWeight: 700, color: fg.secondary }}>Signing you in with Google…</Typography></Box>
      )}
    </Stack>
  );
}
