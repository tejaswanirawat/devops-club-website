
import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import CursorGlow from "./components/CursorGlow";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Intro from "./components/Intro";

import Home from "./pages/Home";
import EventsPage from "./pages/EventsPage";
import TracksPage from "./pages/TracksPage";
import MissionsPage from "./pages/MissionsPage";
import TimelinePage from "./pages/TimelinePage";
import PrizesPage from "./pages/PrizesPage";
import SponsorsPage from "./pages/SponsorsPage";
import TeamPage from "./pages/TeamPage";
import FAQPage from "./pages/FAQPage";
import ContactPage from "./pages/ContactPage";

function App() {
  const [introFinished, setIntroFinished] = useState(false);

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AnimatePresence>
        {!introFinished && (
          <Intro
            key="devops-intro"
            onComplete={() => setIntroFinished(true)}
          />
        )}
      </AnimatePresence>

      <div className="min-h-screen bg-[#140B2E] text-[#F5F3FF]">
        <CursorGlow />
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/tracks" element={<TracksPage />} />
          <Route path="/missions" element={<MissionsPage />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/prizes" element={<PrizesPage />} />
          <Route path="/sponsors" element={<SponsorsPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contact" element={<ContactPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
