import { Box, Grid } from "@mui/material";
import React from "react";
import { homeTitle } from "../../data/homeSection";

export const HomeImage = () => {
    return (
        <Grid
            size={{ mobile: 12, tablet: 6 }}
            sx={{
                minHeight: { mobile: 300, tablet: 0 },
            }}
        >
            <Box
                component="img"
                src={homeTitle[0].image}
                alt={homeTitle[0].title}
                sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                }}
            />
        </Grid>
    );
};
