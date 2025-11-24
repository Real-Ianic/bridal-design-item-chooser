import React from "react";
import { Card, CardActionArea, CardContent, Typography, Box } from "@mui/material";

const OptionCard = ({ title, description, price, selected, onClick }) => {
    return (
        <Card
            sx={(theme) => ({
                // Keep a consistent border so layout doesn't shift
                border: "1px solid rgba(0,0,0,0.08)",
                // Use outline for selected state — it does NOT change layout
                outline: selected ? `3px solid ${theme.palette.primary.main}` : "none",
                outlineOffset: selected ? "2px" : "0px",
                boxShadow: selected ? 4 : 1,
                transition: "box-shadow 160ms ease, outline 160ms ease, transform 160ms ease",
                // Stabilize height so selecting doesn't reflow neighbors
                minHeight: 120,
                display: "flex",
                flexDirection: "column",
                justifyContent: "stretch",
            })}
        >
            {/* disable ripple so selection doesn't cause ripple jitter */}
            <CardActionArea onClick={onClick} disableRipple sx={{ flex: 1 }}>
                <CardContent
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                        height: "100%",
                        // Prevent content from changing the card height
                        minHeight: 120,
                        padding: 2,
                        boxSizing: "border-box",
                    }}
                >
                    <Box sx={{ flex: 1 }}>
                        <Typography variant="h6" fontWeight={600} noWrap>
                            {title}
                        </Typography>

                        {description && (
                            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                                {description}
                            </Typography>
                        )}
                    </Box>

                    <Box sx={{ ml: 2, textAlign: "right" }}>
                        <Typography variant="subtitle1" fontWeight={700}>
                            ${price}
                        </Typography>
                    </Box>
                </CardContent>
            </CardActionArea>
        </Card>
    );
};

export default React.memo(OptionCard);
