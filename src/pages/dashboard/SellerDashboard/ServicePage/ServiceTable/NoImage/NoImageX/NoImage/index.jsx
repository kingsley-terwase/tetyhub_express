// @ts-nocheck
import { TableRow, TableCell, Box, Typography, Chip, IconButton } from "@mui/material";
import { formatPrice } from "../../../lib";
import { GREEN, GRAY } from "../../../data";
import { Edit16Regular } from "@fluentui/react-icons";

export default function NoImage({ border, fg, isActive, onEdit, s, serviceImage }) {
  return (
    <TableRow key={s.id} hover>
        <TableCell
            sx={{
                fontSize: 13,
                fontWeight: 700,
                color: fg.primary,
                borderColor: border.primary,
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.2,
                }}
            >
                {/* Service image / thumbnail */}
                <Box
                    sx={{
                        width: 42,
                        height: 42,
                        minWidth: 42,
                        borderRadius: 1,
                        overflow: "hidden",
                        border: `1px solid ${border.primary}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: `${fg.tertiary}0D`,
                    }}
                >
                    {serviceImage ? (
                        <Box
                            component="img"
                            src={serviceImage}
                            alt={s.name || "Service"}
                            sx={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                display: "block",
                            }}
                        />
                    ) : (
                        <Typography
                            sx={{
                                fontSize: 10,
                                color: fg.tertiary,
                            }}
                        >
                            No image
                        </Typography>
                    )}
                </Box>
    
                <Typography
                    sx={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: fg.primary,
                    }}
                >
                    {s.name}
                </Typography>
            </Box>
        </TableCell>
    
        <TableCell
            sx={{
                fontSize: 13,
                color: fg.primary,
                borderColor: border.primary,
            }}
        >
            {formatPrice(
                s.base_price,
                s.currency?.code
            )}
        </TableCell>
    
        <TableCell
            sx={{
                fontSize: 13,
                color: fg.primary,
                borderColor: border.primary,
            }}
        >
            {s.duration_mins
                ? `${s.duration_mins} min`
                : "—"}
        </TableCell>
    
        <TableCell
            sx={{
                borderColor: border.primary,
            }}
        >
            <Chip
                label={
                    isActive ? "Active" : "Paused"
                }
                size="small"
                sx={{
                    backgroundColor: `${isActive ? GREEN : GRAY
                        }1A !important`,
                    fontWeight: 700,
                    fontSize: 11.5,
                    "& .MuiChip-label": {
                        color: `${isActive ? GREEN : GRAY
                            } !important`,
                    },
                }}
            />
        </TableCell>
        <TableCell
            align="right"
            sx={{
                borderColor: border.primary,
            }}
        >
            <IconButton
                size="small"
                onClick={() => onEdit(s)}
            >
                <Edit16Regular
                    style={{
                        fontSize: 16,
                        color: fg.secondary,
                    }}
                />
            </IconButton>
        </TableCell>
    </TableRow>
  );
}
