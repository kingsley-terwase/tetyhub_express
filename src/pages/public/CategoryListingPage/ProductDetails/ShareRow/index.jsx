// @ts-nocheck
import { useState } from "react";
import { Stack, Typography, IconButton, Box } from "@mui/material";
import { typefaces, palette } from "@/lib/theme";
import { Link24Regular } from "@fluentui/react-icons";
import { SHARE_ICONS } from "../data";

function ShareRow({ productName, fg, border, bg }) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard API can fail on non-HTTPS/local contexts — fail silently rather than throw
    }
  };

  return (
    <Stack direction="row" alignItems="center" gap={1} flexWrap="wrap">
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 11.5,
          fontWeight: 700,
          color: fg.secondary,
        }}
      >
        Share:
      </Typography>
      {SHARE_ICONS.map((social) => {
        const url = encodeURIComponent(
          typeof window !== "undefined" ? window.location.href : "",
        );
        const text = encodeURIComponent(productName);
        return (
          <IconButton
            key={social.key}
            component="a"
            href={social.urlTemplate(url, text)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Share on ${social.label}`}
            size="small"
            sx={{
              border: `1px solid ${border.primary}`,
              width: 30,
              height: 30,
            }}
          >
            <Box
              component="img"
              src={social.icon}
              alt={social.label}
              sx={{ width: 15, height: 15 }}
            />
          </IconButton>
        );
      })}
      <IconButton
        onClick={handleCopyLink}
        aria-label="Copy link"
        size="small"
        sx={{ border: `1px solid ${border.primary}`, width: 30, height: 30 }}
      >
        <Link24Regular style={{ fontSize: 15, color: fg.secondary }} />
      </IconButton>
      {copied && (
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 11,
            color: palette.success,
            fontWeight: 600,
          }}
        >
          Link copied
        </Typography>
      )}
    </Stack>
  );
}

export default ShareRow;
