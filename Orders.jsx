import React, { useState } from "react";

function Orders() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  const orders = [
    {
      id: "#ORD-001",
      customer: "Wanjiku Mwangi",
      product: "Fresh Tilapia",
      quantity: "2 kg",
      amount: "KES 1,200",
      date: "15 Dec 2026",
      status: "New",
    },
    {
      id: "#ORD-002",
      customer: "Otieno James",
      product: "Red Snapper",
      quantity: "1 kg",
      amount: "KES 850",
      date: "15 Dec 2026",
      status: "Processing",
    },
    {
      id: "#ORD-003",
      customer: "Faith Achieng",
      product: "Fresh Tilapia",
      quantity: "3 kg",
      amount: "KES 1,800",
      date: "14 Dec 2026",
      status: "Completed",
    },
    {
      id: "#ORD-004",
      customer: "Brian Kamau",
      product: "Whole Nile Perch",
      quantity: "2 kg",
      amount: "KES 1,500",
      date: "14 Dec 2026",
      status: "Cancelled",
    },
  ];

  const filters = ["All", "New", "Processing", "Completed", "Cancelled"];

  const filteredOrders = orders.filter((order) => {
    const matchesFilter =
      activeFilter === "All" || order.status === activeFilter;

    const matchesSearch =
      order.customer.toLowerCase().includes(search.toLowerCase()) ||
      order.id.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="dashboard-content">

      {/* PAGE HEADER */}
      <div className="welcome-section">
        <div>
          <h1>Orders</h1>
          <p>Manage and keep track of your customer orders.</p>
        </div>
      </div>

      {/* ORDER SUMMARY */}
      <section className="stats-grid">

        <div className="stat-card">
          <div className="stat-top">
            <span>Total orders</span>
            <div className="stat-icon">▤</div>
          </div>
          <h2>24</h2>
          <div className="stat-bottom">
            <span>All received orders</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>New orders</span>
            <div className="stat-icon">✳</div>
          </div>
          <h2>2</h2>
          <div className="stat-bottom">
            <span>Awaiting your attention</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>Processing</span>
            <div className="stat-icon">↻</div>
          </div>
          <h2>5</h2>
          <div className="stat-bottom">
            <span>Currently being prepared</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>Completed</span>
            <div className="stat-icon">✓</div>
          </div>
          <h2>17</h2>
          <div className="stat-bottom">
            <span>Successfully fulfilled</span>
          </div>
        </div>

      </section>

      {/* ORDERS MANAGEMENT */}
      <section className="orders-section">

        <div className="section-heading">
          <div>
            <h2>All orders</h2>
            <p>View and manage orders from your customers.</p>
          </div>
        </div>

        {/* SEARCH */}
        <div className="orders-toolbar">
          <input
            type="text"
            placeholder="Search by customer or order ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* FILTERS */}
        <div className="order-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? "filter-active" : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* TABLE */}
        <div className="orders-table">

          <div className="table-header">
            <span>ORDER ID</span>
            <span>CUSTOMER</span>
            <span>PRODUCT</span>
            <span>AMOUNT</span>
            <span>STATUS</span>
          </div>

          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => (
              <div className="order-row" key={order.id}>

                <strong>{order.id}</strong>

                <div className="customer-cell">
                  <div className="customer-avatar">
                    {order.customer.charAt(0)}
                  </div>
                  <strong>{order.customer}</strong>
                </div>

                <div className="order-product">
                  <strong>{order.product}</strong>
                  <span>{order.quantity}</span>
                </div>

                <strong className="order-amount">
                  {order.amount}
                </strong>

                <div>
                  <span
                    className={`status ${order.status.toLowerCase()}`}
                  >
                    {order.status}
                  </span>
                </div>

              </div>
            ))
          ) : (
            <div className="empty-orders">
              No orders found.
            </div>
          )}

        </div>

      </section>

    </div>
  );
}

export default Orders;