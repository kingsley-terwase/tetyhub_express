import { radius as radiusScale } from "@/lib/theme";

/** MUI Chip overrides. */
export default function muiChip({ status }) {
  return {
          defaultProps: {
            clickable: false,
            color: "primary",
          },
          styleOverrides: {
            root: {
              width: "fit-content",
              height: "24px",
              fontWeight: 600,
              boxShadow: "none",
              fontSize: "12px",
              borderRadius: radiusScale.full,
              "& .MuiChip-icon": {
                fontSize: "18px",
                lineHeight: 1,
              },
              "&.MuiChip-outlined": {
                borderStyle: "solid",
                borderWidth: "0",
              },
  
              // SUCCESS
              [`&.MuiChip-colorSuccess`]: {
                backgroundColor: status.success.primary,
                "& * ": {
                  color: "#ffffff",
                },
              },
              [`&.MuiChip-colorSuccess.MuiChip-outlined`]: {
                backgroundColor: status.success.secondary,
                "& *": {
                  color: status.success.primary,
                },
              },
  
              // ERROR
              [`&.MuiChip-colorError`]: {
                backgroundColor: status.error.primary,
                "& *": {
                  color: "#ffffff",
                },
              },
              [`&.MuiChip-colorError.MuiChip-outlined`]: {
                backgroundColor: status.error.secondary,
                "& *": {
                  color: status.error.primary,
                },
              },
  
              // WARNING
              [`&.MuiChip-colorWarning`]: {
                backgroundColor: status.warning.primary,
                "& *": {
                  color: "#ffffff",
                },
              },
              [`&.MuiChip-colorWarning.MuiChip-outlined`]: {
                backgroundColor: status.warning.secondary,
                "& *": {
                  color: status.warning.primary,
                },
              },
  
              // INFO
              [`&.MuiChip-colorInfo`]: {
                backgroundColor: status.info.primary,
                "& *": {
                  color: "#ffffff",
                },
              },
              [`&.MuiChip-colorInfo.MuiChip-outlined`]: {
                backgroundColor: status.info.secondary,
                "& *": {
                  color: status.info.primary,
                },
              },
  
              // PRIMARY
              [`&.MuiChip-colorPrimary`]: {
                backgroundColor: status.primary.primary,
                "& *": {
                  color: "#ffffff",
                },
              },
              [`&.MuiChip-colorPrimary.MuiChip-outlined`]: {
                backgroundColor: status.primary.secondary,
                "& *": {
                  color: status.primary.primary,
                },
              },
  
              // NEUTRAL
              [`&.MuiChip-colorDefault`]: {
                backgroundColor: status.neutral.primary,
                "& *": {
                  color: "#ffffff",
                },
              },
              [`&.MuiChip-colorDefault.MuiChip-outlined`]: {
                backgroundColor: status.neutral.secondary,
                "& *": {
                  color: status.neutral.primary,
                },
              },
              // SECONDARY
              [`&.MuiChip-colorSecondary`]: {
                backgroundColor: status.secondary.primary,
                "& *": {
                  color: "#ffffff",
                },
              },
              [`&.MuiChip-colorSecondary.MuiChip-outlined`]: {
                backgroundColor: status.secondary.secondary,
                "& *": {
                  color: status.secondary.primary,
                },
              },
            },
          },
        };
}
