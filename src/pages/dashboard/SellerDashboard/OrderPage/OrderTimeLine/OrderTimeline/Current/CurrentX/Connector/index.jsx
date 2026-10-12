import { Box } from "@mui/material";

export default function Connector({ border, done, i, isLast, successColor }) {
  return (
    !isLast && (
      <Box
        sx={{
          position: "absolute",
          top: 18,
          left: "50%",
          width: "100%",
          height: 2,
          backgroundColor: border.primary,
          overflow: "hidden",
          borderRadius: 99,
        }}
      >
        {done && (
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              backgroundColor: successColor,
              animation: `otl-fill .5s cubic-bezier(.4,0,.2,1) ${i * 80}ms both`,
            }}
          />
        )}
      </Box>
    )
  );
}
