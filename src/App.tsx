import { HashRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import ContactPage from "./pages/ContactPage";
import DemoPage from "./pages/DemoPage";
import EventsPage from "./pages/EventsPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ServicesPage from "./pages/ServicesPage";
import SpacePage from "./pages/SpacePage";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="espaco" element={<SpacePage />} />
          <Route path="eventos" element={<EventsPage />} />
          <Route path="servicos" element={<ServicesPage />} />
          <Route path="contato" element={<ContactPage />} />
          <Route path="demonstracao" element={<DemoPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
