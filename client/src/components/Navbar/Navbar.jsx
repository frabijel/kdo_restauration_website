import {
    AppBar,
    Toolbar,
    Box,
    Typography,
    Button,
    Avatar,
    useScrollTrigger,
} from "@mui/material";

import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { ThemeContext } from "@emotion/react";
import { DarkMode, LightMode } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

import "./Navbar.css";
import { navData } from "../../data/navigation.js";

export const Navbar = () => {
    const { mode, toggleTheme } = useContext(ThemeContext);
    const [active, setActive] = useState(0);

    const navigate = useNavigate();

    const handleNavClick = (index, linkTo, e) => {
        e.preventDefault();
        setActive(index);
        navigate(linkTo);
    };

    return (
        <AppBar
            position="sticky"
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
                        gap: 3,
                        flexShrink: 0,
                    }}
                >
                    <Button color="inherit" component={Link} to="/">
                        {/* TODO: remove button animation */}
                        <Avatar
                            src="/person/Profil.jpg"
                            alt="Profile"
                            sx={{ width: 48, height: 48, mr: 2 }}
                        />
                        <Typography
                            variant="navButton"
                            sx={{ letterSpacing: "0.05em" }}
                        >
                            Katrin Diesing-Otto
                        </Typography>
                    </Button>
                </Box>

                {/* Right: Navigation */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 3,
                    }}
                >
                    {navData.map((btn, index) => (
                        <button
                            key={index}
                            className={
                                active === index
                                    ? "nav-button active"
                                    : "nav-button"
                            }
                            onClick={(e) =>
                                handleNavClick(index, btn.linkTo, e)
                            }
                        >
                            {btn.title}
                        </button>
                    ))}
                    {/* Theme Toggle 
                    <IconButton
                        onClick={toggleTheme}
                        color="inherit"
                        aria-label="Toggle light and dark mode"
                    >
                        {mode === "dark" ? <LightMode /> : <DarkMode />}
                    </IconButton>*/}
                </Box>
            </Toolbar>
        </AppBar>
    );
};
