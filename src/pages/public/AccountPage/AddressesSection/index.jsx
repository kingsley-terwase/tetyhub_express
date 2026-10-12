// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { Edit24Regular, Delete24Regular, Add24Regular } from "@fluentui/react-icons";
import { DEFAULT_ADDRESS } from "../data";
import SectionHeader from "../SectionHeader";
import SectionCard from "../SectionCard";

function AddressesSection({ bg, fg, border, main }) {
  const addresses = [DEFAULT_ADDRESS];

  return (
    <Box>
      <SectionHeader
        title="Address Book"
        subtitle="Manage your saved delivery addresses."
        fg={fg}
      />
      <Stack gap={1.2} sx={{ mb: 1.6 }}>
        {addresses.map((a) => (
          <SectionCard key={a.label} border={border} bg={bg}>
            <Stack
              direction="row"
              alignItems="flex-start"
              justifyContent="space-between"
              gap={1}
            >
              <Stack>
                <Stack direction="row" alignItems="center" gap={0.8}>
                  <Typography
                    sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary }}
                  >
                    {a.label}
                  </Typography>
                  <Box
                    sx={{
                      fontSize: 10.5,
                      fontWeight: 700,
                      color: main.primary,
                      backgroundColor: `${main.primary}14`,
                      borderRadius: radiusTokens.full ?? 999,
                      px: 1,
                      py: 0.3,
                    }}
                  >
                    Default
                  </Box>
                </Stack>
                <Typography
                  sx={{ fontSize: 12.5, color: fg.secondary, mt: 0.5 }}
                >
                  {a.name}
                </Typography>
                <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>
                  {a.line}
                </Typography>
                <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>
                  {a.area}
                </Typography>
                <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>
                  {a.phone}
                </Typography>
              </Stack>
              <Stack direction="row" gap={1} sx={{ flexShrink: 0 }}>
                <Edit24Regular
                  style={{
                    fontSize: 16,
                    color: main.primary,
                    cursor: "pointer",
                  }}
                />
                <Delete24Regular
                  style={{
                    fontSize: 16,
                    color: fg.tertiary,
                    cursor: "pointer",
                  }}
                />
              </Stack>
            </Stack>
          </SectionCard>
        ))}
      </Stack>
      <Stack
        direction="row"
        alignItems="center"
        gap={0.6}
        sx={{ cursor: "pointer", width: "fit-content" }}
      >
        <Add24Regular style={{ fontSize: 16, color: main.primary }} />
        <Typography sx={{ fontSize: 13, fontWeight: 700, color: main.primary }}>
          Add new address
        </Typography>
      </Stack>
    </Box>
  );
}

export default AddressesSection;
