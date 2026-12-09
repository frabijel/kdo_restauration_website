import {
    AppBar,
    Toolbar,
    Box,
    Typography,
    Button,
    Avatar,
    IconButton,
} from "@mui/material";

import { Link } from "react-router-dom";
import { useContext } from "react";

import { ThemeContext } from "../context/ThemeContext.jsx";

import { DarkMode, LightMode } from "@mui/icons-material";

export const Navbar = () => {
    const { mode, toggleTheme } = useContext(ThemeContext);

    return (
        <AppBar
            position="static"
            elevation={0}
            sx={{
                bgcolor: "primary.main",
                color: "primary.secondary",
            }}
        >
            <Toolbar
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    minHeight: 80,
                    px: 3,
                }}
            >
                {/* Left: Profile */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                    }}
                >
                    <Avatar
                        src="/profile.png"
                        alt="Profile"
                        sx={{ width: 48, height: 48 }}
                    />

                    <Typography variant="h6" sx={{ letterSpacing: "0.05em" }}>
                        Katrin Diesing-Otto
                    </Typography>
                </Box>

                {/* Right: Navigation */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                    }}
                >
                    <Button color="inherit" component={Link} to="/">
                        Home
                    </Button>

                    <Button color="inherit" component={Link} to="/about">
                        About
                    </Button>

                    <Button color="inherit" component={Link} to="/work">
                        My Work
                    </Button>

                    <Button color="inherit" component={Link} to="/contact">
                        Contact
                    </Button>

                    {/* Theme Toggle */}
                    <IconButton
                        onClick={toggleTheme}
                        color="inherit"
                        aria-label="Toggle light and dark mode"
                    >
                        {mode === "dark" ? <LightMode /> : <DarkMode />}
                    </IconButton>
                </Box>
            </Toolbar>
        </AppBar>
    );
};
