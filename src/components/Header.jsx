
import { useState } from "react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "Destinations", path: "/destinations" },
    { name: "About", path: "/about" },
    { name: "Plan Your Trip", path: "/plan-trip" },
  ];

  return (
    <>
      <style>{`
        .voyage-header {
          width: 100%;
          background: #ffffff;
          box-shadow: 0 3px 20px rgba(0,0,0,0.06);
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .voyage-header-inner {
          max-width: 1250px;
          margin: auto;
          padding: 0 6%;
          min-height: 82px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .voyage-logo {
          color: #102b43;
          font-size: 29px;
          font-weight: 900;
          letter-spacing: 2px;
          text-decoration: none;
        }

        .voyage-logo span {
          color: #f4a340;
        }

        .voyage-nav {
          display: flex;
          align-items: center;
          gap: 32px;
        }

        .voyage-nav a {
          text-decoration: none;
          color: #263b4c;
          font-size: 14px;
          font-weight: 600;
          transition: 0.3s;
        }

        .voyage-nav a:hover {
          color: #e9952e;
        }

        .voyage-nav .voyage-cta {
          background: #f4a340;
          color: #102b43;
          padding: 13px 22px;
          border-radius: 6px;
        }

        .voyage-nav .voyage-cta:hover {
          background: #102b43;
          color: white;
        }

        .voyage-menu-button {
          display: none;
          border: none;
          background: none;
          color: #102b43;
          font-size: 27px;
          cursor: pointer;
        }

        @media (max-width: 768px) {
          .voyage-header-inner {
            min-height: 72px;
          }

          .voyage-menu-button {
            display: block;
          }

          .voyage-nav {
            display: ${menuOpen ? "flex" : "none"};
            position: absolute;
            top: 72px;
            left: 0;
            right: 0;
            background: white;
            padding: 25px 6%;
            flex-direction: column;
            align-items: flex-start;
            gap: 22px;
            box-shadow: 0 10px 20px rgba(0,0,0,0.08);
          }
        }
      `}</style>

      <header className="voyage-header">
        <div className="voyage-header-inner">
          <a href="/" className="voyage-logo">
            VOYAGE<span>.</span>
          </a>

          <button
            className="voyage-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? "×" : "☰"}
          </button>

          <nav className="voyage-nav">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.path}
                className={link.name === "Plan Your Trip" ? "voyage-cta" : ""}
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}

export default Header;
