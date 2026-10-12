import { Box } from "@mui/material";
import { CheckmarkCircleFilled, CircleHalfFillRegular, DismissCircleFilled } from "@fluentui/react-icons";

export default function Node({ active, activeColor, bg, border, cancelColor, done, i, isCancelled, successColor }) {
  return (
    <Box sx={{ position: "relative", zIndex: 1, mt: 0.5 }}>
      {/* Pulse ring on active step */}
      {active && (
        <Box
          sx={{
            position: "absolute",
            inset: -6,
            borderRadius: "50%",
            border: `2px solid ${activeColor}`,
            opacity: 0.35,
            animation: "otl-pulse 1.8s ease-in-out infinite",
            color: activeColor,
          }}
        />
      )}
    
      {/* Circle */}
      <Box
        sx={{
          width: 36,
          height: 36,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: `2px solid ${done || active ? activeColor : isCancelled && i === 0 ? cancelColor : border.primary}`,
          backgroundColor: done
            ? `${successColor}18`
            : active
              ? `${activeColor}12`
              : bg.tertiary,
          transition: "border-color .3s, background-color .3s",
          animation:
            done || active
              ? `otl-pop .45s cubic-bezier(.4,0,.2,1) ${i * 70}ms both`
              : "none",
        }}
      >
        {done ? (
          <CheckmarkCircleFilled
            fontSize={20}
            color={successColor}
            style={{ display: "block" }}
          />
        ) : active ? (
          <CircleHalfFillRegular
            fontSize={20}
            color={activeColor}
            style={{ display: "block" }}
          />
        ) : isCancelled && i === 0 ? (
          <DismissCircleFilled
            fontSize={20}
            color={cancelColor}
            style={{ display: "block" }}
          />
        ) : (
          <Box
            sx={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: border.primary,
            }}
          />
        )}
      </Box>
    </Box>
  );
}
