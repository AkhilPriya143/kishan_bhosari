import { NavLink } from 'react-router-dom';
import { useRef } from 'react';
import projectImg from '../assets/project.png';
import styles from './../css/navbar.module.css';

const primaryLinks = [
  { label: 'Home', to: '/home' },
  { label: 'Apps', to: '/apps' },
  { label: 'Pricing', to: '/pricing' },
];

const secondaryLinks = [
  { label: 'Signup', to: '/signup' },
  { label: 'Login', to: '/login' },
  { label: 'About', to: '/about' },
];

export default function Navbar() {
  const collapseRef = useRef<HTMLDivElement | null>(null);

  const closeNavbar = () => {
    if (!collapseRef.current) return;

    const bsCollapse =
      // @ts-ignore – bootstrap attached at runtime
      window.bootstrap?.Collapse.getInstance(collapseRef.current) ||
      // @ts-ignore
      new window.bootstrap.Collapse(collapseRef.current, { toggle: false });

    bsCollapse.hide();
  };

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary shadow-sm">
      <div className="container-fluid">
        {/* Logo */}
        <NavLink
          to="/"
          onClick={closeNavbar}
          className={({ isActive }) =>
            `navbar-brand ${
              isActive || location.pathname === '/home' ? styles.active : ''
            }`
          }
        >
          <img src={projectImg} className={styles.logo} alt="Project Logo" />
        </NavLink>

        {/* Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        {/* Menu */}
        <div
          className="collapse navbar-collapse"
          id="navbarNav"
          ref={collapseRef}
        >
          {/* Left */}
          <ul className="navbar-nav">
            {primaryLinks.map(({ label, to }) => (
              <li className="nav-item" key={to}>
                <NavLink
                  to={to}
                  onClick={closeNavbar}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? styles.active : ''}`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right */}
          <ul className="navbar-nav ms-auto">
            {secondaryLinks.map(({ label, to }) => (
              <li className="nav-item" key={to}>
                <NavLink
                  to={to}
                  onClick={closeNavbar}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? styles.active : ''}`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
