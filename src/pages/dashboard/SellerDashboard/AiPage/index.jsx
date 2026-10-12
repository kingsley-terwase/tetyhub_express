
import { Box, Stack, Typography } from "@mui/material";

import { spacingTokens } from "@/lib/theme";

import { CreateAgentModal } from "./Modal/CreateModalPage";

import { ConfirmDeleteModal } from "@/components/feature";
import { useAiPage } from "./useAiPage";
import NewAgent from "./NewAgent";

export default function AiPage() {
  const { bg, border, deleteItem, deleteLoading, deleteOpen, fg, filter, filtered, handleConfirmDelete, handleSave, inputSx, main, modalOpen, pg, savingAgent, search, selected, setDeleteItem, setDeleteOpen, setFilter, setModalOpen, setSearch, toggleAgent, toggleOne } = useAiPage();

  return (
    <Stack gap={spacingTokens.md}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Box>
          <Typography variant="h5" fontWeight={700} sx={{ color: fg.primary }}>
            AI Agents
          </Typography>
          <Typography variant="caption" sx={{ color: fg.tertiary }}>
            {filtered.length} agents
          </Typography>
        </Box>
      </Stack>

      <NewAgent bg={bg} border={border} fg={fg} filter={filter} filtered={filtered} inputSx={inputSx} main={main} pg={pg} search={search} selected={selected} setDeleteItem={setDeleteItem} setDeleteOpen={setDeleteOpen} setFilter={setFilter} setModalOpen={setModalOpen} setSearch={setSearch} toggleAgent={toggleAgent} toggleOne={toggleOne} />

      <CreateAgentModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        loading={savingAgent}
      />

      <ConfirmDeleteModal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        itemName={deleteItem?.name || "this product"}
        loading={deleteLoading}
      />
    </Stack>
  );
}
