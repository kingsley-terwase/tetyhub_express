import { useState } from "react";
import { Box, Stack } from "@mui/material";
import { Container, SectionHeading } from "@/components/brand";
import { CtaBand, PageHero, StepCards } from "@/components/marketing";
import { PillTabs } from "@/components/dashboard";
import { FLOWS } from "./data";

export default function HowItWorksPage() {
  const [tab, setTab] = useState("buyers");
  return (
    <Box sx={{ overflowX: "hidden" }}>
      <PageHero eyebrow="How it works" title="Shop and book with" accent="total peace of mind." subtitle="Money is held until the job is done. Sellers are verified by people. Disputes are decided fairly." />
      <Container sx={{ py: { xs: 7, md: 10 } }}>
        <SectionHeading align="center" eyebrow="Step by step" title="Simple from start to finish" />
        <Stack alignItems="center" sx={{ mb: 5 }}>
          <PillTabs tabs={[{ id: "buyers", label: "I'm buying" }, { id: "sellers", label: "I'm selling" }]} value={tab} onChange={setTab} />
        </Stack>
        <StepCards key={tab} steps={FLOWS[tab]} />
      </Container>
      <CtaBand title="Ready to try it?" text="Shop, book and sell on Nigeria's marketplace for products and services." actions={[{ label: "Start shopping", to: "/categories", primary: true }, { label: "Book a service", to: "/services" }]} />
    </Box>
  );
}
