import { Box, Card, CardContent, Typography, Divider } from "@mui/material";

const PriceSummary = ({ selection }) => {
    const { dress, videographer, photographer, organizer } = selection;

    const total =
        (dress?.price || 0) +
        (videographer?.price || 0) +
        (photographer?.price || 0) +
        (organizer?.price || 0);

    const line = (label, value) =>
        value && (
            <Box mt={1} display="flex" justifyContent="space-between">
                <Typography>{label}</Typography>
                <Typography fontWeight={600}>${value.price}</Typography>
            </Box>
        );

    return (
        <Card sx={{ position: "sticky", top: 20 }}>
            <CardContent>
                <Typography variant="h6" fontWeight={700} gutterBottom>
                    Price Summary
                </Typography>

                {line("Dress", dress)}
                {line("Videographer", videographer)}
                {line("Photographer", photographer)}
                {line("Event Organizer", organizer)}

                <Divider sx={{ my: 2 }} />

                <Box display="flex" justifyContent="space-between">
                    <Typography variant="h6">Total</Typography>
                    <Typography variant="h6" color="primary" fontWeight={700}>
                        ${total}
                    </Typography>
                </Box>
            </CardContent>
        </Card>
    );
};

export default PriceSummary;