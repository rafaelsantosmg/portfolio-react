import { useState } from "react";
import { navItems, profile } from "../data";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="#topo" onClick={() => setOpen(false)}>
          <span className="brand-mark">RA</span>
          <span>
            {profile.name}
            <small>{profile.role}</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Fechar" : "Menu"}
        </button>

        <nav id="menu-principal" className={open ? "nav open" : "nav"}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="nav-cta" href="#contato" onClick={() => setOpen(false)}>
            Vamos conversar
          </a>
        </nav>
      </div>
    </header>
  );
}
