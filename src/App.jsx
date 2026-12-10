import { BrowserRouter, Routes, Route } from "react-router";
import MainLayout from "./layouts/MainLayout";
import links from "./routes";

export default function App() {
  return (
    <BrowserRouter basename="/Calaminthus">
      <Routes>
        <Route element={<MainLayout />}>
          {links.map((link) => (
            <Route key={link.path} path={link.path} element={link.element} />
          ))}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
