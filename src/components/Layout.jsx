import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { COMPANY_INFO, NAV_ITEMS } from '../data/siteData';

export default function Layout() {
  const { pathname, hash } = useLocation();
  const routeKey = `${pathname}${hash}`;
  const [openRouteKey, setOpenRouteKey] = useState(null);
  const menuOpen = openRouteKey === routeKey;
  const menuBtnRef = useRef(null);

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  function handleNavKeyDown(event) {
    if (event.key === 'Escape' && menuOpen) {
      setOpenRouteKey(null);
      menuBtnRef.current?.focus();
    }
  }

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="header">
        <div className="wrap bar">
          <Link className="brand" to="/" onClick={() => setOpenRouteKey(null)}>
            <img
              src="/assets/logo-header.png"
              alt=""
              width="569"
              height="254"
            />
            <span>
              {COMPANY_INFO.shortName}
              <small>{COMPANY_INFO.subName}</small>
            </span>
          </Link>

          <button
            ref={menuBtnRef}
            className="menu"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="navigation"
            onClick={() =>
              setOpenRouteKey((prev) => (prev === routeKey ? null : routeKey))
            }
          >
            Menu
          </button>

          <nav
            id="navigation"
            aria-label="Main navigation"
            onKeyDown={handleNavKeyDown}
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={item.isCta ? 'nav-cta' : undefined}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main id="main">
        <Outlet />
      </main>

      <footer>
        <div className="wrap footer-grid">
          <div>
            <strong>{COMPANY_INFO.name}</strong>
            <p>{COMPANY_INFO.tagline}</p>
            <p>© 2026 {COMPANY_INFO.name}</p>
          </div>

          <nav aria-label="Footer navigation">
            {NAV_ITEMS.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div>
            <p>{COMPANY_INFO.city}</p>
            <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
            <p>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                Back to top ↑
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
