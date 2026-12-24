import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function MerchantLayout() {
  const location = useLocation();

  const pageTitles = {
    "/": {
      title: "Dashboard",
      subtitle: "Here's what's happening with your business."
    },
    "/orders": {
      title: "Orders",
      subtitle: "Manage your customer orders."
    },
    "/products": {
      title: "Products",
      subtitle: "Manage your products and inventory."
    },
    "/customers": {
      title: "Customers",
      subtitle: "Manage your customer relationships."
    },
    "/settings": {
      title: "Store settings",
      subtitle: "Manage your store preferences."
    }
  };

  const currentPage = pageTitles[location.pathname] || {
    title: "Fresh.4YU Merchant",
    subtitle: "Manage your business."
  };

  return (
    <div className="dashboard">

      <Sidebar />

      <main className="main-content">

        <header className="topbar">

          <div>
            <h2>{currentPage.title}</h2>
            <p>{currentPage.subtitle}</p>
          </div>

          <div className="topbar-right">

            <button className="notification-button">
              ♧
              <span></span>
            </button>

            <div className="profile-avatar">AF</div>

          </div>

        </header>

        <Outlet />

      </main>

    </div>
  );
}

export default MerchantLayout;