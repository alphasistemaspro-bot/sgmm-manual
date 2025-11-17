import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";

import VisaoGeral from "./pages/VisaoGeral";
import Usuarios from "./pages/Usuarios";
import Admin from "./pages/Admin";
import Municipio from "./pages/Municipio";
import Instituto from "./pages/Instituto";
import Profissional from "./pages/Profissional";
import Fluxo from "./pages/Fluxo";
import Videos from "./pages/Videos";
import Suporte from "./pages/Suporte";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="layout">

      {/* Botão mobile */}
      <button
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(true)}
      >
        ☰
      </button>

      {/* Sidebar */}
      <Sidebar open={menuOpen} setOpen={setMenuOpen} />

      {/* Overlay */}
      {menuOpen && (
        <div className="overlay" onClick={() => setMenuOpen(false)} />
      )}

      <main className="content">
        
        <header className="page-header">
          <div className="badge-version">
            <span className="badge-dot" />
            Versão 1.0 • SGMM
          </div>
          <h1>Manual do Sistema de Gestão Médica Municipal</h1>
          <p>Explicação completa do fluxo Município → Instituto → Profissional.</p>
        </header>

        <Routes>
          <Route path="/" element={<VisaoGeral />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/municipio" element={<Municipio />} />
          <Route path="/instituto" element={<Instituto />} />
          <Route path="/profissional" element={<Profissional />} />
          <Route path="/fluxo" element={<Fluxo />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/suporte" element={<Suporte />} />
        </Routes>

        <footer className="footer">
          © 2025 – SGMM • Manual do Usuário
        </footer>

      </main>

    </div>
  );
}
