// @ts-nocheck
import { Box } from "@mui/material";
import { PageHeader } from "@/components/dashboard";
import { ProfileForm } from "@/pages/profile";

export default function ProfileSection() {
  return <Box><PageHeader title="Account Management" subtitle="Update your name, phone number and photo." /><ProfileForm /></Box>;
}
