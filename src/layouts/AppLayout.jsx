import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { selectSidebarOpen, selectViewport } from "../features/app/selectors";
import { toggleSidebar } from "../features/app/appSlice";

export default function AppLayout({ children }) {
  const dispatch = useDispatch();
  const sidebarOpen = useSelector(selectSidebarOpen);
  const viewport = useSelector(selectViewport);

  return (
    <div
      className={`app ${viewport === "mobile" ? "is-mobile" : "is-desktop"} ${
        sidebarOpen ? "sidebar-open" : "sidebar-closed"
      }`}
    >
      <header className="topbar">
        <button
          className="icon-btn"
          onClick={() => dispatch(toggleSidebar())}
          aria-label="Toggle menu"
          type="button"
        >
          ☰
        </button>

        <div className="brand">
          <div className="brand__title">Frontend Assignment</div>
          <div className="brand__sub">Responsive + LocalStorage</div>
        </div>

        <div className="topbar__right" aria-label="Viewport">
          {viewport}
        </div>
      </header>

      <aside
        className={`sidebar ${sidebarOpen ? "is-open" : ""}`}
        aria-label="Sidebar navigation"
      >
        <nav className="nav">
          <NavLink
            to="/"
            className={({ isActive }) => `nav__link ${isActive ? "is-active" : ""}`}
          >
            Home
          </NavLink>

          <NavLink
            to="/details"
            className={({ isActive }) => `nav__link ${isActive ? "is-active" : ""}`}
          >
            Details
          </NavLink>
        </nav>
      </aside>

      {viewport === "mobile" && sidebarOpen && (
        <div
          className="backdrop"
          onClick={() => dispatch(toggleSidebar())}
          aria-hidden="true"
        />
      )}

      <main className="main" role="main">
        {children}
      </main>
    </div>
  );
}
