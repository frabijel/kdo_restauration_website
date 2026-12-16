import { Outlet } from "react-router-dom";

import { Navbar } from "../components/Navbar.jsx";
import { Footer } from "../components/Footer.jsx";
import { Box } from "@mui/material";

export const MainLayout = () => {
    return (
        <>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    minHeight: "100dvh",
                }}
            >
                <Navbar />

                <Box
                    component="main"
                    sx={{
                        flexGrow: 1,
                        display: "flex",
                        minHeight: 0,
                    }}
                >
                    <Outlet />
                </Box>

                <Footer />
            </Box>
        </>
    );
};
