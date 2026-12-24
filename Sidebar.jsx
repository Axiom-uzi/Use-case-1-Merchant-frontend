import { NavLink } from "react-router-dom";

function Sidebar() {

  const navigation = [
    { name: "Dashboard", path: "/", icon: "⌂" },
    { name: "Orders", path: "/orders", icon: "▤", badge: "2" },
    { name: "Products", path: "/products", icon: "□" },
    { name: "Customers", path: "/customers", icon: "♙" },
  ];

  return (
    <aside className="sidebar">

      <div className="brand">
        <div className="brand-icon">F</div>
        <span>Fresh.<strong>4YU</strong></span>
      </div>

      <div className="sidebar-label">MENU</div>

      <nav className="sidebar-nav">

        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `nav-item ${isActive ? "active" : ""}`
            }
          >
            <span className="nav-icon">{item.icon}</span>

            {item.name}

            {item.badge && (
              <span className="nav-badge">{item.badge}</span>
            )}
          </NavLink>
        ))}

      </nav>

      <div className="sidebar-label">ACCOUNT</div>

      <nav className="sidebar-nav">

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <span className="nav-icon">⚙</span>
          Store settings
        </NavLink>

        <a href="mailto:support@fresh4yu.co" className="nav-item">
          <span className="nav-icon">ⓘ</span>
          Help & support
        </a>

      </nav>

      <div className="sidebar-bottom">
        <div className="merchant-avatar">AF</div>

        <div>
          <strong>Akinyi's Fresh Fish</strong>
          <span>Merchant account</span>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;