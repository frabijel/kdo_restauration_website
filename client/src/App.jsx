import { Routes, Route } from "react-router-dom";

import { MainLayout } from "./layout/MainLayout.jsx";

import { Home } from "./pages/Home.jsx";
import { About } from "./pages/About.jsx";
import { NotFound } from "./pages/NotFound.jsx";
import { Impressum } from "./pages/Impressum.jsx";

const App = () => {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/impressum" element={<Impressum />} />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    );
};

export default App;
