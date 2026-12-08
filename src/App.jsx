import { BrowserRouter, Routes, Route } from "react-router";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import About from "./pages/About";
import Tisanes from "./pages/Tisanes";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <BrowserRouter basename="/Calaminthus">
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/a-propos" element={<About />} />
          <Route path="/tisanes" element={<Tisanes />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
