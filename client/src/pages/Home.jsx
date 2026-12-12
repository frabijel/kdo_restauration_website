import { Box, Grid } from "@mui/material";
import { HomeImage } from "../components/HomeImage.jsx";
import { HomeTitle } from "../components/HomeTitle.jsx";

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
            <Grid
                container
                sx={{
                    flex: 1,
                    minHeight: 0,
                }}
            >
                <HomeImage />
                <HomeTitle />
            </Grid>
        </Box>
    );
};

export default Home;
