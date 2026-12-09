import { Box, Grid, Typography } from "@mui/material";
import { homeSection } from "../data/homeSection.js";

export const Home = () => {
    return (
        <Box
            sx={{
                width: "100%",
                minHeight: "calc(100vh - 80px)",
                display: "flex",
                flexDirection: "column",
            }}
        >
            {homeSection.map((section) => (
                <Grid
                    key={section.id}
                    container
                    sx={{
                        flex: 1,
                        minHeight: 0,
                    }}
                >
                    {/* Image */}
                    <Grid
                        size={{ mobile: 12, tablet: 6 }}
                        sx={{
                            minHeight: { mobile: 300, tablet: 0 },
                        }}
                    >
                        <Box
                            component="img"
                            src={section.image}
                            alt={section.title}
                            sx={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                display: "block",
                            }}
                        />
                    </Grid>

                    {/* Text */}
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
                                {section.title}
                            </Typography>

                            {section.text.map((line, index) => (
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
                </Grid>
            ))}
        </Box>
    );
};

export default Home;
