import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

/* self-hosted, so the site never reaches out to a font CDN */
import "@fontsource-variable/inter-tight";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/jetbrains-mono";

import "@/styles/globals.css";
import "@/styles/sections.css";
import "@/styles/pages.css";
import "@/styles/eras.css";

import { LangProvider } from "@/i18n";
import App from "@/App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LangProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </LangProvider>
  </StrictMode>,
);
