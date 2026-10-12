// @ts-nocheck
import { Box } from "@mui/material";
import { drift, drift2 } from "../data";

export default function AppLoaderPart1({ primary }) {
  return (
    <>
    {/* soft drifting background blobs for depth */}
          <Box
            sx={{
              position: "absolute",
              top: "-10%",
              left: "-8%",
              width: 320,
              height: 320,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${primary}22 0%, transparent 70%)`,
              animation: `${drift} 9s ease-in-out infinite`,
              filter: "blur(2px)",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              bottom: "-12%",
              right: "-6%",
              width: 360,
              height: 360,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${primary}18 0%, transparent 70%)`,
              animation: `${drift2} 11s ease-in-out infinite`,
              filter: "blur(2px)",
            }}
          />
    </>
  );
}
