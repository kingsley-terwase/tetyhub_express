import { Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Rocket24Regular } from "@fluentui/react-icons";
import { ActionButton, EmptyState, PageHeader, Panel } from "@/components/dashboard";
import { useAuthStore } from "@/store/auth";
import { getRoleBasePath } from "@/lib/roles";

/** Shown instead of modules whose backend isn't live yet, so nobody ever sees placeholder numbers. */
export default function ComingSoonPage({ title = "This section" }) {
  const navigate = useNavigate();
  const permission = useAuthStore((s) => s.permission);
  return (
    <Box sx={{ maxWidth: 760, mx: "auto" }}>
      <PageHeader title={title} />
      <Panel>
        <EmptyState icon={Rocket24Regular} title={`${title} is coming soon`} body="We're still building this part of TetyHub. Everything else is ready to use in the meantime." action={<ActionButton onClick={() => navigate(getRoleBasePath(permission))}>Back to dashboard</ActionButton>} />
      </Panel>
    </Box>
  );
}
