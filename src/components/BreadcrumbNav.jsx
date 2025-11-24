import React from "react";
import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";

const BreadcrumbNav = ({ steps, current }) => {
    return (
        <Box
            sx={{
                width: "100%",
                mb: 3,
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 1.5,
            }}
        >
            {steps.map((step, index) => {
                const isActive = index === current;

                return (
                    <Box key={index} sx={{ display: "flex", alignItems: "center" }}>
                        {/* Step pill */}
                        <motion.div
                            animate={{
                                backgroundColor: isActive ? "rgba(25,118,210,0.12)" : "transparent",
                                scale: isActive ? 1.05 : 1,
                            }}
                            transition={{ duration: 0.25 }}
                            style={{
                                padding: "6px 14px",
                                borderRadius: "20px",
                            }}
                        >
                            <Typography
                                sx={{
                                    fontWeight: isActive ? 700 : 400,
                                    fontSize: "14px",
                                    color: isActive ? "primary.main" : "text.secondary",
                                    whiteSpace: "nowrap",
                                }}
                            >
                                {step.label}
                            </Typography>
                        </motion.div>

                        {/* Dot divider */}
                        {index < steps.length - 1 && (
                            <Typography
                                sx={{
                                    mx: 1.5,
                                    opacity: 0.5,
                                    fontSize: "10px",
                                }}
                            >
                                ●
                            </Typography>
                        )}
                    </Box>
                );
            })}
        </Box>
    );
};

export default BreadcrumbNav;
