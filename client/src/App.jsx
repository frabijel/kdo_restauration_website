import { Routes, Route } from "react-router-dom";

import { MainLayout } from "./layout/MainLayout.jsx";

import { Home } from "./pages/Home.jsx";
import { About } from "./pages/About.jsx";
import { NotFound } from "./pages/NotFound.jsx";
import { Impressum } from "./pages/Impressum.jsx";
import { Publications } from "./pages/Publications.jsx";
import { Restaurations } from "./pages/Restaurations.jsx";
import { ArtHistorien } from "./pages/ArtHistorien.jsx";
import { Expert } from "./pages/Expert.jsx";
import { Contact } from "./pages/Contact.jsx";

const App = () => {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/ueber-mich" element={<About />} />
                <Route path="/restaurierung" element={<Restaurations />} />
                <Route path="/kunsthistorikerin" element={<ArtHistorien />} />
                <Route path="/sachverstaendige" element={<Expert />} />
                <Route path="/veroeffentlichungen" element={<Publications />} />
                <Route path="/kontakt" element={<Contact />} />
                <Route path="/impressum" element={<Impressum />} />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    );
};

export default App;
