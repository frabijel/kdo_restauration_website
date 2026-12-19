import { Box, Grid, Typography } from "@mui/material";
import { homeTitle } from "../../data/homeSection.js";

export const HomeTitle = () => {
    return (
        <Grid
            size={{ mobile: 12, tablet: 6 }}
            sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                p: {
                    mobile: 4,
                    tablet: 8,
                    desktop: 12,
                },
                bgcolor: "background.default",
            }}
        >
            <Box
                sx={{
                    width: "100%",
                    maxWidth: 700,
                }}
            >
                <Typography
                    variant="h2"
                    component="h1"
                    color="text.primary"
                    sx={{
                        fontWeight: 500,
                        fontSize: {
                            mobile: "2rem",
                            tablet: "3rem",
                            desktop: "4rem",
                        },
                        mb: 4,
                    }}
                >
                    {homeTitle[0].title}
                </Typography>

                {homeTitle[0].text.map((line, index) => (
                    <Typography
                        key={index}
                        variant="h5"
                        color="text.primary"
                        sx={{
                            fontSize: {
                                mobile: "1.1rem",
                                tablet: "1.4rem",
                                desktop: "1.7rem",
                            },
                            lineHeight: 1.8,
                            mb: 1,
                        }}
                    >
                        {line}
                    </Typography>
                ))}
            </Box>
        </Grid>
    );
};
