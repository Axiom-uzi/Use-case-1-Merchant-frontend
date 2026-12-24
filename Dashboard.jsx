import React from "react";

function Dashboard() {

  const stats = [
    {
      title: "Sales this week",
      value: "KES 18,400",
      change: "+12.5%",
      description: "Compared to last week",
      icon: "↗"
    },
    {
      title: "Total orders",
      value: "23",
      change: "+8.2%",
      description: "Compared to last week",
      icon: "▤"
    },
    {
      title: "Active products",
      value: "18",
      change: "3 low stock",
      description: "Inventory overview",
      icon: "□"
    },
    {
      title: "Customers",
      value: "46",
      change: "+5 new",
      description: "This week",
      icon: "♙"
    }
  ];

  const orders = [
    {
      name: "Wanjiku M.",
      product: "2 × Tilapia",
      type: "Delivery",
      amount: "KES 1,300",
      status: "New"
    },
    {
      name: "Otieno K.",
      product: "1 kg Omena",
      type: "Collection",
      amount: "KES 400",
      status: "New"
    },
    {
      name: "Faith N.",
      product: "Tray of eggs",
      type: "Delivery",
      amount: "KES 450",
      status: "Paid"
    },
    {
      name: "Brian O.",
      product: "3 × Tilapia",
      type: "Collection",
      amount: "KES 1,950",
      status: "Paid"
    }
  ];

  const copyStoreLink = () => {
    navigator.clipboard.writeText("https://fresh4yu.co/akinyi-fish");
    alert("Store link copied!");
  };

  return (
  <div className="dashboard-content">

    {/* WELCOME SECTION */}
    <div className="welcome-section">
      <div>
        <h1>Good morning, Akinyi 👋</h1>
        <p>Here's your business overview for today.</p>
      </div>

      <button className="primary-button">
        + Add product
      </button>
    </div>

    {/* STORE CARD */}
    <section className="store-card">

      <div className="store-info">
        <span className="store-label">YOUR ONLINE STORE</span>

        <h2>Akinyi's Fresh Fish</h2>

        <p>
          Your store is live. Share your link with customers
          to start receiving orders.
        </p>

        <div className="store-link">
          <span>fresh4yu.co/akinyi-fish</span>

          <button onClick={copyStoreLink}>
            Copy link
          </button>
        </div>
      </div>

      <div className="store-action">
        <div className="store-icon">↗</div>
        <span>Share your store</span>

        <button>
          Share on WhatsApp
        </button>
      </div>

    </section>

    {/* STATISTICS */}
    <section className="stats-grid">

      {stats.map((stat, index) => (
        <div className="stat-card" key={index}>

          <div className="stat-top">
            <span>{stat.title}</span>
            <div className="stat-icon">{stat.icon}</div>
          </div>

          <h2>{stat.value}</h2>

          <div className="stat-bottom">
            <strong>{stat.change}</strong>
            <span>{stat.description}</span>
          </div>

        </div>
      ))}

    </section>

    {/* RECENT ORDERS */}
    <section className="orders-section">

      <div className="section-heading">

        <div>
          <h2>Recent orders</h2>
          <p>Keep track of your latest customer orders.</p>
        </div>

        <a href="/orders" className="text-button">
          View all orders →
        </a>

      </div>

      <div className="orders-table">

        <div className="table-header">
          <span>CUSTOMER</span>
          <span>ORDER</span>
          <span>AMOUNT</span>
          <span>STATUS</span>
        </div>

        {orders.map((order, index) => (
          <div className="order-row" key={index}>

            <div className="customer-cell">
              <div className="customer-avatar">
                {order.name.charAt(0)}
              </div>

              <strong>{order.name}</strong>
            </div>

            <div className="order-product">
              <strong>{order.product}</strong>
              <span>{order.type}</span>
            </div>

            <strong className="order-amount">
              {order.amount}
            </strong>

            <div>
              <span className={`status ${order.status.toLowerCase()}`}>
                {order.status}
              </span>
            </div>

          </div>
        ))}

      </div>

    </section>

    {/* BOTTOM INFORMATION */}
    <section className="bottom-grid">

      <div className="information-card">
        <h3>Inventory reminder</h3>
        <p>Some products need your attention.</p>

        <div className="reminder">
          <span>⚠</span>

          <div>
            <strong>3 products running low</strong>
            <p>Update your stock to avoid missed orders.</p>
          </div>
        </div>

        <a href="/products" className="text-button">
          Manage inventory →
        </a>
      </div>

      <div className="information-card">
        <h3>Grow your business</h3>
        <p>Make it easier for customers to find your store.</p>

        <div className="reminder">
          <span>↗</span>

          <div>
            <strong>Share your storefront</strong>
            <p>Reach more customers through WhatsApp.</p>
          </div>
        </div>

        <button className="text-button">
          View storefront →
        </button>
      </div>

    </section>

  </div>
);
}

export default Dashboard;