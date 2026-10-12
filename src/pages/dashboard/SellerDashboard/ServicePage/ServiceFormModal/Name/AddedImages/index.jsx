// @ts-nocheck
import { Stack, Typography, Box, Button, IconButton } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { Dismiss24Regular } from "@fluentui/react-icons";

export default function AddedImages({ border, fg, fieldSx, form, handleImageChange, removeImage }) {
  return (
    <Stack gap={0.6}>
        <Typography
            sx={{
                fontSize: 12.5,
                fontWeight: 700,
                color: fg.primary,
            }}
        >
            Images
        </Typography>
    
        <Box sx={fieldSx}>
            <Button
                component="label"
                variant="outlined"
                sx={{
                    textTransform: "none",
                    borderColor: border.primary,
                    color: fg.primary,
                }}
            >
                Add images
    
                <input
                    hidden
                    multiple
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                />
            </Button>
    
            {form.images.length > 0 && (
                <Stack
                    direction="row"
                    gap={1}
                    flexWrap="wrap"
                    sx={{ mt: 1.2 }}
                >
                    {form.images.map((image, index) => (
                        <Box
                            key={`${image}-${index}`}
                            sx={{
                                position: "relative",
                            }}
                        >
                            <Box
                                component="img"
                                src={image}
                                alt={`Service image ${index + 1
                                    }`}
                                sx={{
                                    width: 70,
                                    height: 70,
                                    objectFit: "cover",
                                    borderRadius:
                                        radiusTokens.sm ??
                                        8,
                                }}
                            />
    
                            <IconButton
                                size="small"
                                onClick={() =>
                                    removeImage(index)
                                }
                                sx={{
                                    position: "absolute",
                                    top: -8,
                                    right: -8,
                                    width: 22,
                                    height: 22,
                                    backgroundColor:
                                        "white",
                                    boxShadow:
                                        "0 1px 4px rgba(0,0,0,0.2)",
                                }}
                            >
                                <Dismiss24Regular
                                    style={{
                                        fontSize: 13,
                                    }}
                                />
                            </IconButton>
                        </Box>
                    ))}
                </Stack>
            )}
        </Box>
    </Stack>
  );
}
