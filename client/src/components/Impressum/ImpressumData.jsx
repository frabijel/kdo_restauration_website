import { Box, Grid, Typography } from "@mui/material";
import { impressum } from "../../data/impressum";
import { impressumDataStyles } from "./ImpressumData.style";

export const ImpressumData = () => {
    return (
        <Box sx={impressumDataStyles.content}>
            <Typography
                variant="h2"
                component="h1"
                color="text.primary"
                sx={impressumDataStyles.title}
            >
                Impressum
            </Typography>

            {impressum.map((el) => (
                <Box key={el.id} sx={impressumDataStyles.section}>
                    <Typography
                        variant="h5"
                        color="text.primary"
                        sx={impressumDataStyles.sectionTitle}
                    >
                        {el.title}
                    </Typography>

                    {el.content.map((content, index) => (
                        <Typography
                            key={index}
                            variant="h6"
                            color="text.primary"
                            sx={impressumDataStyles.sectionContent}
                        >
                            {content}
                        </Typography>
                    ))}
                </Box>
            ))}
        </Box>
    );
};
