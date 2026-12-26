import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', texto: 'Inicio' },
  { to: '/recetas', texto: 'Recetas' },
  { to: '/favoritos', texto: 'Favoritos' },
  { to: '/contacto', texto: 'Contacto' },
]

export default function Navbar() {
  const [abierto, setAbierto] = useState(false)

  return (
    <nav className="navbar navbar-expand-md bg-body-tertiary">
      <div className="container">
        <Link className="navbar-brand" to="/">Recetas de postres</Link>
        <button
          className="navbar-toggler"
          type="button"
          aria-label="Abrir menú"
          onClick={() => setAbierto(!abierto)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${abierto ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto">
            {links.map((link) => (
              <li className="nav-item" key={link.to}>
                <NavLink className="nav-link" to={link.to} onClick={() => setAbierto(false)}>
                  {link.texto}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}