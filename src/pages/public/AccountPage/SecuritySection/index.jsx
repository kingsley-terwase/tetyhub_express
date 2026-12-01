// @ts-nocheck
import { Box } from "@mui/material";
import { PageHeader } from "@/components/dashboard";
import { SessionsPanel } from "@/pages/profile";

export default function SecuritySection() {
  return <Box><PageHeader title="Security" subtitle="See where you're signed in and sign out of devices you don't recognise." /><SessionsPanel /></Box>;
}
