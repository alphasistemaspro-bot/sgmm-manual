import { NavLink } from "react-router-dom";

export default function Sidebar({ open, setOpen }) {
  const menu = [
    { to: "/", label: "Visão Geral" },
    { to: "/usuarios", label: "Tipos de Usuário" },
    { to: "/admin", label: "Administrador Global" },
    { to: "/municipio", label: "Município" },
    { to: "/instituto", label: "Instituto" },
    { to: "/profissional", label: "Profissional" },
    { to: "/fluxo", label: "Fluxo Completo" },
    { to: "/videos", label: "Vídeos Tutoriais" },
    { to: "/suporte", label: "Suporte" },
  ];

  return (
    <aside className={`sidebar ${open ? "sidebar-open" : "sidebar-closed"}`}>

      
      {/* Botão fechar mobile */}
      <button className="close-btn" onClick={() => setOpen(false)}>
        ✕
      </button>

      <div className="logo-area">
        <div className="logo-mark">🩺</div>
        <div className="logo-text">
          <h2>SGMM</h2>
          <span>Gestão Médica Municipal</span>
        </div>
      </div>

      <h3 className="sidebar-title">Manual</h3>

      <nav className="sidebar-nav">
        {menu.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              "sidebar-link" + (isActive ? " sidebar-link-active" : "")
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
