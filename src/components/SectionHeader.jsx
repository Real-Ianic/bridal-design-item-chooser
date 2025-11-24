import { Typography, Box } from "@mui/material";

const SectionHeader = ({ title, subtitle }) => {
    return (
        <Box mb={3}>
            <Typography variant="h4" fontWeight={700}>
                {title}
            </Typography>

            {subtitle && (
                <Typography variant="subtitle1" color="text.secondary">
                    {subtitle}
                </Typography>
            )}
        </Box>
    );
};

export default SectionHeader;