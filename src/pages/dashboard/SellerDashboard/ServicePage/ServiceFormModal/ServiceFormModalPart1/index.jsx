// @ts-nocheck
import { DialogTitle, Typography, IconButton } from "@mui/material";
import { Dismiss24Regular } from "@fluentui/react-icons";

export default function ServiceFormModalPart1({ fg, isEditing, onClose }) {
  return (
    <DialogTitle
        sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
        }}
    >
        <Typography
            sx={{
                fontSize: 16,
                fontWeight: 800,
                color: fg.primary,
            }}
        >
            {isEditing ? "Edit Service" : "New Service"}
        </Typography>
    
        <IconButton onClick={onClose} size="small">
            <Dismiss24Regular
                style={{
                    fontSize: 18,
                    color: fg.secondary,
                }}
            />
        </IconButton>
    </DialogTitle>
  );
}
