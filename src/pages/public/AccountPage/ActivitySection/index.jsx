// @ts-nocheck
import { Box } from "@mui/material";
import { PageHeader } from "@/components/dashboard";
import { ActivityPanel } from "@/pages/profile";

export default function ActivitySection() {
  return <Box><PageHeader title="Activity" subtitle="A record of what's happened on your account." /><ActivityPanel /></Box>;
}
