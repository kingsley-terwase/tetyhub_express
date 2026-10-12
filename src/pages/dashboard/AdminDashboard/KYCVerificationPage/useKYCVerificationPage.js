// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState, useMemo } from "react";
import { APPLICANTS } from "./data";

/** State, data and handlers for KYCVerificationPage. */
export function useKYCVerificationPage() {
  const { fg, border, main } = useColor();
  const [tab, setTab] = useState("pending");
  const [query, setQuery] = useState("");
  const [applicants, setApplicants] = useState(APPLICANTS);

  const counts = useMemo(
    () => ({
      pending: applicants.filter((a) => a.status === "pending").length,
      verified: applicants.filter((a) => a.status === "verified").length,
      rejected: applicants.filter((a) => a.status === "rejected").length,
    }),
    [applicants],
  );

  const filtered = applicants.filter(
    (a) =>
      a.status === tab &&
      (a.name.toLowerCase().includes(query.toLowerCase()) ||
        a.owner.toLowerCase().includes(query.toLowerCase())),
  );

  const setDocStatus = (appId, docType, status) =>
    setApplicants((prev) =>
      prev.map((a) =>
        a.id === appId
          ? {
              ...a,
              docs: a.docs.map((d) =>
                d.type === docType ? { ...d, status } : d,
              ),
            }
          : a,
      ),
    );

  return { border, counts, fg, filtered, query, setDocStatus, setQuery, setTab, tab };
}
