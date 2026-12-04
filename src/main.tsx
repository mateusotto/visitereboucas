import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import AccessibilityWidget from "./accessibility/AccessibilityWidget";
// Fontes self-hosted: sem requisição a terceiros (LGPD) e com eixos SOFT/WONK.
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "@fontsource-variable/manrope/index.css";
import "./styles/editorial.css";

const Sale = React.lazy(() => import("./sale/Sale"));
const basePath = import.meta.env.BASE_URL.replace(/\/+$/, "");
const pathname = window.location.pathname.replace(/\/+$/, "");
const route = basePath && (pathname === basePath || pathname.startsWith(`${basePath}/`)) ? pathname.slice(basePath.length) : pathname;
const saleRoute = route === "/sale";
const Presentation = React.lazy(() => import("./presentation/Presentation"));
const presentationRoute =
  route === "/presentation";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement,
);
root.render(
  <React.StrictMode>
    <AccessibilityWidget />
    {saleRoute ? (
      <React.Suspense fallback={<p style={{ padding: 32 }}>Carregando apresentação comercial…</p>}>
        <Sale />
      </React.Suspense>
    ) : presentationRoute ? (
      <React.Suspense
        fallback={<p style={{ padding: 32 }}>Carregando apresentação…</p>}
      >
        <Presentation />
      </React.Suspense>
    ) : (
      <App />
    )}
  </React.StrictMode>,
);
