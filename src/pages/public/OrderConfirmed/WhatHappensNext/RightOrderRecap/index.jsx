// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { spacingTokens } from "@/lib/theme";

import { ShieldCheckmark24Regular } from "@fluentui/react-icons";
import ContinueBrowsing from "./ContinueBrowsing";
import RightOrderRecapPart1 from "./RightOrderRecapPart1";
import OrderRecap from "./OrderRecap";

export default function RightOrderRecap({ border, fg, itemCount, items, main, navigate, total }) {
  return (
    <Stack gap={spacingTokens.md}>
      <OrderRecap border={border} fg={fg} itemCount={itemCount} items={items} total={total} />
    
      <RightOrderRecapPart1 border={border} fg={fg} main={main} navigate={navigate} />
    
      <ContinueBrowsing main={main} navigate={navigate} />
    
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="center"
        gap={0.7}
      >
        <ShieldCheckmark24Regular
          style={{ fontSize: 14, color: fg.tertiary }}
        />
        <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>
          Covered by TetyHub buyer protection
        </Typography>
      </Stack>
    </Stack>
  );
}
