import { Box, Typography } from "@mui/material";
import React from "react";

export const AboutName = () => {
    return (
        <Box
            sx={{
                width: "100%",
                height: "150px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <Typography
                variant="h6"
                sx={{
                    letterSpacing: "0.05em",
                    textAlign: "center",
                    fontSize: "3rem",
                }}
            >
                Katrin Diesing-Otto, MA
            </Typography>
        </Box>
    );
};
