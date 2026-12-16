import "./styles/About.css";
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

            <Box className="about-tabs-container">
                <Tabs
                    className="about-tabs"
                    value={activeTab}
                    onChange={(event, newValue) => setActiveTab(newValue)}
                    centered
                >
                    {tabContent.map((tab, index) => (
                        <Tab key={index} label={tab.label} />
                    ))}
                </Tabs>
            </Box>

            <Box className="about-tab-content">
                {tabContent[activeTab].content}
            </Box>
        </Box>
    );
};
