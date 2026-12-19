import { Box, Grid } from "@mui/material";
import { HomeImage } from "../components/Home/HomeImage.jsx";
import { HomeTitle } from "../components/Home/HomeTitle.jsx";
import "./styles/home.css";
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

                <div className="container-home">Just for testin</div>
            </Grid>
        </Box>
    );
};

export default Home;
