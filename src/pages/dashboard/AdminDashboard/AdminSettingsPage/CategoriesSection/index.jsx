// @ts-nocheck
import { useState } from "react";
import { SectionCard } from "../../data";
import { Stack, Box, InputBase, Typography } from "@mui/material";
import { radiusTokens, palette } from "@/lib/theme";
import { Add24Regular, Dismiss24Regular } from "@fluentui/react-icons";
import { INITIAL_CATEGORIES } from "../data";
import SectionTitle from "../SectionTitle";

function CategoriesSection({ fg, border, main }) {
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [input, setInput] = useState("");

  const addCategory = () => {
    const v = input.trim();
    if (!v || categories.includes(v)) return;
    setCategories([...categories, v]);
    setInput("");
  };

  const removeCategory = (c) =>
    setCategories(categories.filter((x) => x !== c));

  return (
    <SectionCard>
      <SectionTitle
        title="Categories"
        subtitle="Shown to sellers when they list, and used for browsing filters."
        fg={fg}
      />
      <Stack direction="row" gap={1} sx={{ mt: 2, mb: 1.8, minWidth: 0 }}>
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            border: `1px solid ${border.primary}`,
            borderRadius: radiusTokens.sm ?? 8,
            px: 1.4,
            py: 1,
          }}
        >
          <InputBase
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addCategory()}
            placeholder="Add a category, e.g. Event planning"
            sx={{
              fontSize: 16,
              width: "100%",
              color: fg.primary,
              "& input": { fontSize: 16 },
            }}
          />
        </Box>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="center"
          onClick={addCategory}
          sx={{
            backgroundColor: main.primary,
            color: "#fff",
            borderRadius: radiusTokens.sm ?? 8,
            px: 1.6,
            cursor: "pointer",
            flexShrink: 0,
          }}
        >
          <Add24Regular style={{ fontSize: 18 }} />
        </Stack>
      </Stack>

      <Stack direction="row" flexWrap="wrap" gap={0.9}>
        {categories.map((c) => (
          <Stack
            key={c}
            direction="row"
            alignItems="center"
            gap={0.6}
            sx={{
              border: `1px solid ${border.primary}`,
              borderRadius: 999,
              pl: 1.4,
              pr: 1,
              py: 0.7,
            }}
          >
            <Typography sx={{ fontSize: 12.5, color: fg.primary }}>
              {c}
            </Typography>
            <Box
              onClick={() => removeCategory(c)}
              sx={{
                display: "flex",
                cursor: "pointer",
                color: fg.tertiary,
                "&:hover": { color: palette.danger },
              }}
            >
              <Dismiss24Regular style={{ fontSize: 13 }} />
            </Box>
          </Stack>
        ))}
      </Stack>
    </SectionCard>
  );
}

export default CategoriesSection;
