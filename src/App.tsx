import { Route, Routes } from "react-router-dom";
import { Backdrop } from "@/components/Backdrop";
import { TopBar } from "@/components/TopBar";
import { Footer } from "@/components/Footer";
import { ScrollFX, ScrollReset } from "@/components/ScrollFX";
import { useT } from "@/i18n";
import { ui } from "@/i18n/ui";
import Home from "@/pages/Home";
import Unchaos from "@/pages/Unchaos";
import Systems from "@/pages/Systems";
import Wishlist from "@/pages/Wishlist";
import NotFound from "@/pages/NotFound";

export default function App() {
  const t = useT();

  return (
    <>
      <Backdrop />
      <ScrollReset />
      <ScrollFX />

      <a className="skip" href="#main">
        {t(ui.a11y.skip)}
      </a>

      <TopBar />

      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/unchaos" element={<Unchaos />} />
          <Route path="/systems" element={<Systems />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}
