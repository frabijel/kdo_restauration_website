import { Box, Grid } from "@mui/material";
import React from "react";

export const AbooutImage = () => {
    return (
        <Grid
            size={{ mobile: 12, tablet: 6 }}
            sx={{
                width: "100%",
                height: {
                    mobile: "250px",
                    phone: "300px",
                    tablet: "350px",
                    laptop: "400px",
                    desktop: "500px",
                    wide: "600px",
                },
                maxHeight: "600px",
                overflow: "hidden",
            }}
        >
            <Box
                component="img"
                src="../../public/projects/Uhr_close.jpg"
                alt="Uhr"
                sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center center",
                    display: "block",
                }}
            />
        </Grid>
    );
};
