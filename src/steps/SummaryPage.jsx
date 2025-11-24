import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";
import { motion } from "framer-motion";

export default function SummaryPage({ selection = {} }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            style={{ width: "100%", height: "100%" }}
        >
            <Typography variant="h4" fontWeight="bold" mb={3}>
                Summary
            </Typography>

            <Card elevation={3} sx={{ borderRadius: 3, p: 2 }}>
                <CardContent>

                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                        Selected Options
                    </Typography>

                    <Box mt={2}>
                        <Typography color="text.secondary">
                            <strong>Dress:</strong>{" "}
                            {selection?.dress?.name || "Not selected"}
                        </Typography>

                        <Typography color="text.secondary">
                            <strong>Videographer:</strong>{" "}
                            {selection?.videographer?.name || "Not selected"}
                        </Typography>

                        <Typography color="text.secondary">
                            <strong>Photographer:</strong>{" "}
                            {selection?.photographer?.name || "Not selected"}
                        </Typography>

                        <Typography color="text.secondary">
                            <strong>Organizer:</strong>{" "}
                            {selection?.organizer?.name || "Not selected"}
                        </Typography>
                    </Box>

                    <Box mt={3} pt={2} borderTop="1px solid #e0e0e0">
                        <Typography variant="h6" fontWeight="bold">
                            Total Price:{" "}
                            {(selection.dress?.price || 0) +
                                (selection.videographer?.price || 0) +
                                (selection.photographer?.price || 0) +
                                (selection.organizer?.price || 0)
                            }{" "}
                            USD
                        </Typography>
                    </Box>

                </CardContent>
            </Card>
        </motion.div>
    );
}
