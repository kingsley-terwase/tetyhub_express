// @ts-nocheck

import { Box } from "@mui/material";

import CustomerDetailModal from "../Modal/CustomerDetailModal";

import { useCustomerPage } from "./useCustomerPage";
import CustomerPagePart3 from "./CustomerPagePart3";
import CustomerPagePart2 from "./CustomerPagePart2";
import CustomerPagePart1 from "./CustomerPagePart1";
import Export from "./Export";

export default function CustomerPage() {
  const { addOpen, bg, border, customers, fg, filter, filtered, goToMessage, main, search, segmentSelect, setAddOpen, setCustomers, setFilter, setSearch, setSegmentSelect, setViewing, tabs, viewing } = useCustomerPage();

  return (
    <Box>
      <Export border={border} customers={customers} fg={fg} main={main} setAddOpen={setAddOpen} />

      <CustomerPagePart1 border={border} fg={fg} filter={filter} main={main} search={search} segmentSelect={segmentSelect} setFilter={setFilter} setSearch={setSearch} setSegmentSelect={setSegmentSelect} tabs={tabs} />

      <CustomerPagePart2 border={border} fg={fg} filtered={filtered} goToMessage={goToMessage} setViewing={setViewing} />

      <CustomerPagePart3 addOpen={addOpen} bg={bg} border={border} fg={fg} main={main} setAddOpen={setAddOpen} setCustomers={setCustomers} />
      <CustomerDetailModal
        open={Boolean(viewing)}
        onClose={() => setViewing(null)}
        customer={viewing}
        onMessage={goToMessage}
        fg={fg}
        bg={bg}
        border={border}
        main={main}
      />
    </Box>
  );
}
