// @ts-nocheck

import { Box } from "@mui/material";
import { PageHeader } from "../data";

import { useKYCVerificationPage } from "./useKYCVerificationPage";
import DocumentsVerified from "./DocumentsVerified";
import KYCVerificationPagePart2 from "./KYCVerificationPagePart2";
import KYCVerificationPagePart1 from "./KYCVerificationPagePart1";

export default function KYCVerificationPage() {
  const { border, counts, fg, filtered, query, setDocStatus, setQuery, setTab, tab } = useKYCVerificationPage();

  return (
    <Box>
      <PageHeader
        title="KYC & Verification"
        subtitle="Identity and business documents behind every seller."
      />

      <KYCVerificationPagePart1 counts={counts} />

      <KYCVerificationPagePart2 counts={counts} query={query} setQuery={setQuery} setTab={setTab} tab={tab} />

      <DocumentsVerified border={border} fg={fg} filtered={filtered} setDocStatus={setDocStatus} tab={tab} />
    </Box>
  );
}
