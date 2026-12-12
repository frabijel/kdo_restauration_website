import { useState } from "react";
import { Box, Tabs, Tab } from "@mui/material";
import { AbooutImage } from "../components/About/AboutImage";
import { AboutName } from "../components/About/AboutName";

const tabContent = [
    {
        label: "Über mich",
        content: (
            <Box>
                <ul>
                    <li>Ausbildung zur Tischlergesellin</li>
                    <li>Studium der Kunstgeschichte an der TU-Berlin, M.A.</li>
                    <li>
                        Thema der Magisterarbeit: „Friedrizianische
                        Bilderrahmen“
                    </li>
                    <li>15 Jahre angestellt in der Möbelrestaurierung</li>
                </ul>
            </Box>
        ),
    },
    {
        label: "Sachverständige",
        content: (
            <Box>
                <h3>Sachverständige für Möbel und Holzobjekte</h3>
                <p>Informationen zur Tätigkeit als private Sachverständige.</p>
            </Box>
        ),
    },
    {
        label: "Referenzen",
        content: (
            <Box>
                <h3>Referenzen</h3>
                <p>Hier kommen die Referenzen hin.</p>
            </Box>
        ),
    },
];

export const About = () => {
    const [activeTab, setActiveTab] = useState(0);

    return (
        <Box>
            <AbooutImage />
            <AboutName />
            {/* Tab Navigation */}
            <Box sx={{ bgcolor: "#d9d9d9" }}>
                <Tabs
                    value={activeTab}
                    onChange={(event, newValue) => setActiveTab(newValue)}
                    variant="fullWidth"
                    centered
                    sx={{
                        "& .MuiTab-root": {
                            color: "#212121",
                            textTransform: "none",
                            fontWeight: 400,
                            fontFamily: "Lora",
                        },
                        "& .Mui-selected": {
                            color: "#212121 !important",
                        },
                        "& .MuiTabs-indicator": {
                            backgroundColor: "#555",
                            height: "2px",
                        },
                    }}
                >
                    {tabContent.map((tab, index) => (
                        <Tab key={index} label={tab.label} />
                    ))}
                </Tabs>
            </Box>

            {/* Tab Content */}
            <Box sx={{ py: 8, px: { xs: 3, md: 10 } }}>
                {tabContent[activeTab].content}
            </Box>
        </Box>
    );
};
