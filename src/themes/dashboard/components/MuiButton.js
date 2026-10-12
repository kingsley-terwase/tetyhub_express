import { spacing } from "@/lib/theme";
/** MUI Button overrides. */
export default function muiButton({ button }) {
  return {
          styleOverrides: {
            root: {
              boxShadow: "none",
              whiteSpace: "nowrap",
              outline: "none",
              textTransform: "unset",
              minWidth: "fit-content",
              lineHeight: 1,
              fontWeight: 600,
              borderWidth: "0",
              borderStyle: "none",
              boxSizing: "border-box",
              gap: spacing[1],
              "&.MuiButton-sizeLarge": {
                fontSize: "15px",
                padding: "0.9rem 1.25rem",
              },
              "&.MuiButton-sizeLarge.icon": {
                padding: "0.9rem",
              },
              "&.MuiButton-sizeMedium": {
                fontSize: "14px",
                padding: "0.6rem 1rem",
              },
              "&.MuiButton-sizeMedium.icon": {
                padding: "0.5rem",
              },
              "&.MuiButton-sizeSmall": {
                fontSize: "14px",
                padding: "0.5rem 1rem",
              },
              "&.MuiButton-sizeSmall.icon": {
                padding: "0.3rem",
              },
              "&.MuiButton-contained.MuiButton-colorPrimary": {
                borderColor: button["primary"]["default"]["border"]["normal"],
                backgroundColor: button["primary"]["default"]["bg"]["normal"],
                color: button["primary"]["default"]["fg"]["normal"],
                "&:hover": {
                  borderColor: button["primary"]["default"]["border"]["hover"],
                  backgroundColor: button["primary"]["default"]["bg"]["hover"],
                  color: button["primary"]["default"]["fg"]["hover"],
                },
              },
              "&.MuiButton-text.MuiButton-colorPrimary": {
                borderColor: button["primary"]["bare"]["border"]["normal"],
                backgroundColor: button["primary"]["bare"]["bg"]["normal"],
                color: button["primary"]["bare"]["fg"]["normal"],
                "&:hover": {
                  borderColor: button["primary"]["bare"]["border"]["hover"],
                  backgroundColor: button["primary"]["bare"]["bg"]["hover"],
                  color: button["primary"]["bare"]["fg"]["hover"],
                },
              },
              "&.MuiButton-outlined.MuiButton-colorPrimary": {
                borderColor: button["primary"]["outline"]["border"]["normal"],
                backgroundColor: button["primary"]["outline"]["bg"]["normal"],
                color: button["primary"]["outline"]["fg"]["normal"],
                "&:hover": {
                  borderColor: button["primary"]["outline"]["border"]["hover"],
                  backgroundColor: button["primary"]["outline"]["bg"]["hover"],
                  color: button["primary"]["outline"]["fg"]["hover"],
                },
              },
              "&.MuiButton-colorPrimary.Mui-disabled": {
                borderColor: button["primary"]["ghost"]["border"]["normal"],
                backgroundColor: button["primary"]["ghost"]["bg"]["normal"],
                color: button["primary"]["ghost"]["fg"]["normal"],
              },
              "&.MuiButton-contained.MuiButton-colorSecondary": {
                borderColor: button["secondary"]["default"]["border"]["normal"],
                backgroundColor: button["secondary"]["default"]["bg"]["normal"],
                color: button["secondary"]["default"]["fg"]["normal"],
                "&:hover": {
                  borderColor: button["secondary"]["default"]["border"]["hover"],
                  backgroundColor: button["secondary"]["default"]["bg"]["hover"],
                  color: button["secondary"]["default"]["fg"]["hover"],
                },
              },
              "&.MuiButton-text.MuiButton-colorSecondary": {
                borderColor: button["secondary"]["bare"]["border"]["normal"],
                backgroundColor: button["secondary"]["bare"]["bg"]["normal"],
                color: button["secondary"]["bare"]["fg"]["normal"],
                "&:hover": {
                  borderColor: button["secondary"]["bare"]["border"]["hover"],
                  backgroundColor: button["secondary"]["bare"]["bg"]["hover"],
                  color: button["secondary"]["bare"]["fg"]["hover"],
                },
              },
              "&.MuiButton-outlined.MuiButton-colorSecondary": {
                borderColor: button["secondary"]["outline"]["border"]["normal"],
                backgroundColor: button["secondary"]["outline"]["bg"]["normal"],
                color: button["secondary"]["outline"]["fg"]["normal"],
                "&:hover": {
                  borderColor: button["secondary"]["outline"]["border"]["hover"],
                  backgroundColor: button["secondary"]["outline"]["bg"]["hover"],
                  color: button["secondary"]["outline"]["fg"]["hover"],
                },
              },
              "&.MuiButton-colorSecondary.Mui-disabled": {
                borderColor: button["secondary"]["ghost"]["border"]["normal"],
                backgroundColor: button["secondary"]["ghost"]["bg"]["normal"],
                color: button["secondary"]["ghost"]["fg"]["normal"],
              },
              "&.MuiButton-contained.MuiButton-colorError": {
                borderColor: button["destructive"]["default"]["border"]["normal"],
                backgroundColor: button["destructive"]["default"]["bg"]["normal"],
                color: button["destructive"]["default"]["fg"]["normal"],
                "&:hover": {
                  borderColor: button["destructive"]["default"]["border"]["hover"],
                  backgroundColor: button["destructive"]["default"]["bg"]["hover"],
                  color: button["destructive"]["default"]["fg"]["hover"],
                },
              },
              "&.MuiButton-text.MuiButton-colorError": {
                borderColor: button["destructive"]["bare"]["border"]["normal"],
                backgroundColor: button["destructive"]["bare"]["bg"]["normal"],
                color: button["destructive"]["bare"]["fg"]["normal"],
                "&:hover": {
                  borderColor: button["destructive"]["bare"]["border"]["hover"],
                  backgroundColor: button["destructive"]["bare"]["bg"]["hover"],
                  color: button["destructive"]["bare"]["fg"]["hover"],
                },
              },
              "&.MuiButton-outlined.MuiButton-colorError": {
                borderColor: button["destructive"]["outline"]["border"]["normal"],
                backgroundColor: button["destructive"]["outline"]["bg"]["normal"],
                color: button["destructive"]["outline"]["fg"]["normal"],
                "&:hover": {
                  borderColor: button["destructive"]["outline"]["border"]["hover"],
                  backgroundColor: button["destructive"]["outline"]["bg"]["hover"],
                  color: button["destructive"]["outline"]["fg"]["hover"],
                },
              },
              "&.MuiButton-colorError.Mui-disabled": {
                borderCplor: button["destructive"]["ghost"]["border"]["normal"],
                backgroundColor: button["destructive"]["ghost"]["bg"]["normal"],
                color: button["destructive"]["ghost"]["fg"]["normal"],
              },
            },
          },
          defaultProps: {
            variant: "contained",
          },
        };
}
