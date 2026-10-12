
import { Box, Grid, Stack, Typography, IconButton } from "@mui/material";

import { ArrowLeftRegular } from "@fluentui/react-icons";

import { spacingTokens, radius } from "@/lib/theme";

import { OrderActions } from "./OrderActions";
import { OrderFormBasic } from "./OrderFormBasicInfo";
import { OrderFormItems } from "./OrderFormItems";
import { OrderFormPayment } from "./OrderFormPayment";
import { OrderFormSummary } from "./OrderFormSummary";

import { useCreateOrderPage } from "./useCreateOrderPage";

export default function CreateOrderPage() {
  const { addItem, base, bg, border, errors, fg, form, handleSubmit, inputSx, loading, main, navigate, removeItem, set, total, updateQty } = useCreateOrderPage();

  return (
    <Stack gap={spacingTokens.md}>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        flexWrap="wrap"
        gap={1}
      >
        <Stack direction="row" alignItems="center" gap={1.5}>
          <IconButton
            size="small"
            onClick={() => navigate(`${base}/orders`)}
            sx={{ border: `1px solid ${border.primary}`, borderRadius: 1.5 }}
          >
            <ArrowLeftRegular fontSize={16} color={fg.secondary} />
          </IconButton>
          <Box>
            <Typography
              variant="h5"
              fontWeight={700}
              sx={{ color: fg.primary }}
            >
              Create Order
            </Typography>
            <Typography variant="caption" sx={{ color: fg.tertiary }}>
              Manual order entry
            </Typography>
          </Box>
        </Stack>
        <OrderActions
          onCancel={() => navigate("/create-order")}
          onSubmit={handleSubmit}
          loading={loading}
        />
      </Stack>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Stack gap={2}>
            <Box
              sx={{
                borderRadius: radius[8],
                border: `1px solid ${border.primary}`,
                backgroundColor: bg.secondary,
                p: spacingTokens.md,
              }}
            >
              <OrderFormBasic
                form={form}
                errors={errors}
                set={set}
                inputSx={inputSx}
                fg={fg}
              />
            </Box>

            <Box
              sx={{
                borderRadius: radius[8],
                border: `1px solid ${border.primary}`,
                backgroundColor: bg.secondary,
                p: spacingTokens.md,
              }}
            >
              <OrderFormItems
                items={form.items}
                error={errors.items}
                onAdd={addItem}
                onRemove={removeItem}
                onQtyChange={updateQty}
                fg={fg}
                bg={bg}
                border={border}
                main={main}
              />
            </Box>

            <Box
              sx={{
                borderRadius: radius[8],
                border: `1px solid ${border.primary}`,
                backgroundColor: bg.secondary,
                p: spacingTokens.md,
              }}
            >
              <OrderFormPayment
                form={form}
                set={set}
                inputSx={inputSx}
                fg={fg}
              />
            </Box>
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <OrderFormSummary form={form} total={total} />
        </Grid>
      </Grid>
    </Stack>
  );
}
