import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { COMPANY_INFO, NAV_ITEMS } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

function HamburgerIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 7H20M4 12H20M4 17H20"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 6L18 18M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ArrowUpIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 19V5M12 5L6 11M12 5L18 11"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Layout() {
  const { pathname, hash } = useLocation();
  const routeKey = `${pathname}${hash}`;
  const [openRouteKey, setOpenRouteKey] = useState(null);
  const [isCompactNav, setIsCompactNav] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 1120 : false
  );
  const [showScrollTop, setShowScrollTop] = useState(false);

  const menuOpen = isCompactNav && openRouteKey === routeKey;

  const barRef = useRef(null);
  const brandRef = useRef(null);
  const navRef = useRef(null);
  const menuBtnRef = useRef(null);
  const requiredDesktopWidthRef = useRef(1120);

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

  useEffect(() => {
    const barEl = barRef.current;
    const brandEl = brandRef.current;
    if (!barEl || !brandEl) return undefined;

    function measureFit() {
      const navEl = navRef.current;
      if (navEl) {
        const navChildren = Array.from(navEl.children);
        const linksWidth = navChildren.reduce(
          (sum, child) => sum + child.getBoundingClientRect().width,
          0
        );
        const totalGaps = Math.max(0, navChildren.length - 1) * 16;
        const needed =
          brandEl.getBoundingClientRect().width + linksWidth + totalGaps + 40;
        if (needed > 300) {
          requiredDesktopWidthRef.current = needed;
        }
      }

      const barWidth = barEl.clientWidth;
      const shouldCollapse =
        window.innerWidth <= 768 ||
        barWidth < requiredDesktopWidthRef.current;
      setIsCompactNav(shouldCollapse);
    }

    const frame = window.requestAnimationFrame(measureFit);
    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => window.requestAnimationFrame(measureFit))
        : null;

    if (resizeObserver) {
      resizeObserver.observe(barEl);
    }
    window.addEventListener('resize', measureFit, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('resize', measureFit);
    };
  }, []);

  useEffect(() => {
    let ticking = false;

    function updateScrollTop() {
      ticking = false;
      setShowScrollTop(window.scrollY > 240);
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollTop);
      }
    }

    const frame = window.requestAnimationFrame(updateScrollTop);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setOpenRouteKey(null);
        menuBtnRef.current?.focus();
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  function closeSidebar() {
    setOpenRouteKey(null);
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="header">
        <div className="wrap bar" ref={barRef}>
          <Link
            ref={brandRef}
            className="brand"
            to="/"
            onClick={closeSidebar}
          >
            <img
              src={assetUrl('assets/logo-header.png')}
              alt=""
              width="569"
              height="254"
            />
            <span>
              {COMPANY_INFO.shortName}
              <small>{COMPANY_INFO.subName}</small>
            </span>
          </Link>

          {!isCompactNav ? (
            <nav
              ref={navRef}
              id="navigation"
              className="nav-inline"
              aria-label="Main navigation"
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
          ) : (
            <button
              ref={menuBtnRef}
              className="hamburger-btn"
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="navigation-sidebar"
              onClick={() =>
                setOpenRouteKey((prev) => (prev === routeKey ? null : routeKey))
              }
            >
              <HamburgerIcon />
            </button>
          )}
        </div>
      </header>

      {isCompactNav ? (
        <>
          <div
            className={`sidebar-backdrop${menuOpen ? ' is-open' : ''}`}
            aria-hidden="true"
            onClick={closeSidebar}
          />
          <aside
            id="navigation-sidebar"
            className={`nav-sidebar${menuOpen ? ' is-open' : ''}`}
            aria-label="Sidebar navigation"
            aria-hidden={!menuOpen}
          >
            <div className="sidebar-head">
              <div className="sidebar-brand">
                <strong>{COMPANY_INFO.shortName}</strong>
                <span>{COMPANY_INFO.subName}</span>
              </div>
              <button
                type="button"
                className="sidebar-close"
                aria-label="Close navigation menu"
                onClick={closeSidebar}
              >
                <CloseIcon />
              </button>
            </div>

            <nav className="sidebar-links" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `sidebar-link${item.isCta ? ' is-cta' : ''}${
                      isActive ? ' is-current' : ''
                    }`
                  }
                  onClick={closeSidebar}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="sidebar-foot">
              <p>{COMPANY_INFO.city}</p>
              <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
            </div>
          </aside>
        </>
      ) : null}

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
                  scrollToTop();
                }}
              >
                Back to top ↑
              </a>
            </p>
          </div>
        </div>
      </footer>

      <button
        type="button"
        className={`scroll-top-fab${showScrollTop ? ' is-visible' : ''}`}
        aria-label="Scroll to top"
        title="Scroll to top"
        onClick={scrollToTop}
      >
        <ArrowUpIcon />
      </button>
    </>
  );
}
