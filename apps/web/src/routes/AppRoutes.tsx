import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

import Dashboard from "../pages/Dashboard";
import Missions from "../pages/Missions";
import Campaigns from "../pages/Campaigns";
import Schedule from "../pages/Schedule";
import Progression from "../pages/Progression";
import Signatures from "../pages/Signatures";
import Analytics from "../pages/Analytics";
import Assistant from "../pages/Assistant";
import Settings from "../pages/Settings";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/missions" element={<Missions />} />
        <Route path="/campaigns" element={<Campaigns />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/progression" element={<Progression />} />
        <Route path="/signatures" element={<Signatures />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/assistant" element={<Assistant />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}