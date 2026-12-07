import React, { useEffect, useState } from "react";
import { getOrders, updateOrderStatus } from "../../../api";

function VendorOrders() {
  const [orders, setOrders] = useState([]);

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    let active = true;
    getOrders(localStorage.getItem("desserto-vendor-token"))
      .then((items) => {
        if (!active) return;
        setOrders(items.map((order) => {
          const orderItems = Array.isArray(order.items) ? order.items : [];
          return {
            ...order,
            id: order._id || order.id,
            customer: order.customerName || "Customer",
            phone: order.customerPhone || "—",
            product: orderItems.map((item) => `${item.name} × ${item.quantity}`).join(", ") || "—",
            quantity: orderItems.reduce((sum, item) => sum + Number(item.quantity || 0), 0),
            amount: Number(order.total || 0),
            date: order.createdAt ? new Date(order.createdAt).toISOString().slice(0, 10) : "",
            payment: order.payment || "—",
            tracking: order.tracking || "Not Assigned",
            image: orderItems[0]?.image || "",
          };
        }));
      })
      .catch((requestError) => { if (active) setError(requestError.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  const statusColors = {
    Pending: { bg: "#FFF0D5", color: "#BD7600" },
    Processing: { bg: "#EDE7FF", color: "#7651C8" },
    Shipped: { bg: "#E0EEFF", color: "#2473CB" },
    Delivered: { bg: "#DDF6E3", color: "#16843B" },
    Cancelled: { bg: "#FFE5E8", color: "#DF3545" },
  };

  const filteredOrders = orders.filter((order) => {
    const text = search.toLowerCase();

    const matchesSearch =
      order.id.toLowerCase().includes(text) ||
      order.customer.toLowerCase().includes(text) ||
      order.product.toLowerCase().includes(text);

    const matchesStatus =
      filterStatus === "All" || order.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const updateStatus = async (orderId, newStatus) => {
    setError("");
    try {
      await updateOrderStatus(localStorage.getItem("desserto-vendor-token"), orderId, newStatus);
      setOrders((previous) => previous.map((order) => order.id === orderId ? { ...order, status: newStatus } : order));
      setSelectedOrder((previous) => previous && previous.id === orderId ? { ...previous, status: newStatus } : previous);
    } catch (requestError) { setError(requestError.message); }
  };

  const stats = [
    {
      title: "Total Orders",
      value: orders.length,
      icon: "📦",
      color: "#E91E78",
      bg: "#FCE0EF",
    },
    {
      title: "Pending",
      value: orders.filter((o) => o.status === "Pending").length,
      icon: "⏳",
      color: "#D78A16",
      bg: "#FFF0DC",
    },
    {
      title: "Processing",
      value: orders.filter((o) => o.status === "Processing").length,
      icon: "⚙️",
      color: "#8055CE",
      bg: "#F0E3FF",
    },
    {
      title: "Delivered",
      value: orders.filter((o) => o.status === "Delivered").length,
      icon: "✅",
      color: "#159B58",
      bg: "#E0F8E8",
    },
  ];

  const cardStyle = {
    background: "#FFFFFF",
    border: "1px solid #F9D5E5",
    borderRadius: "20px",
    padding: "22px",
    boxShadow: "0 4px 15px rgba(201,79,114,.07)",
  };

  return (
    <div className="deserto-orders">
      {error && <div role="alert" style={{ marginBottom: 16, padding: "10px 14px", borderRadius: 8, background: "#FFE5E8", color: "#9B1C2B" }}>{error}</div>}
      {loading && <div role="status" style={{ marginBottom: 16 }}>Loading orders from the database…</div>}

      <style>{`
        .deserto-orders {
          min-height: 100vh;
          padding: 30px 4%;
          background: #FFF0F6;
          font-family: 'Segoe UI', sans-serif;
          color: #42142C;
        }

        .orders-heading {
          margin-bottom: 25px;
        }

        .orders-heading h1 {
          color: #C94F72;
          font-size: 28px;
          margin: 0 0 8px;
        }

        .orders-heading p {
          color: #777;
          margin: 0;
        }

        .order-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 24px;
        }

        .order-stat {
          background: white;
          border-radius: 19px;
          padding: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 4px 15px #e9b6c733;
          border: 1px solid #F9D5E5;
        }

        .order-stat p {
          color: #777;
          margin: 0 0 8px;
        }

        .order-stat h2 {
          font-size: 27px;
          margin: 0;
        }

        .order-filter {
          background: white;
          border-radius: 18px;
          padding: 20px;
          display: flex;
          gap: 12px;
          margin-bottom: 24px;
          box-shadow: 0 4px 15px #e9b6c733;
        }

        .order-filter input,
        .order-filter select {
          padding: 13px;
          border: 1px solid #F8C8D4;
          border-radius: 10px;
          outline: none;
          font-size: 14px;
          background: white;
        }

        .order-filter input {
          flex: 1;
          min-width: 0;
        }

        .order-filter select {
          min-width: 170px;
          color: #C94F72;
        }

        .orders-table-card {
          background: white;
          border-radius: 20px;
          padding: 22px;
          box-shadow: 0 4px 15px #e9b6c733;
          overflow: hidden;
        }

        .orders-table-card h2 {
          color: #C94F72;
          margin: 0 0 20px;
        }

        .orders-table {
          width: 100%;
          min-width: 900px;
          border-collapse: collapse;
          text-align: left;
        }

        .orders-table th {
          background: #FCE8F1;
          color: #A51B55;
          padding: 15px 12px;
          font-size: 13px;
        }

        .orders-table td {
          padding: 13px 12px;
          border-bottom: 1px solid #F8E6EE;
          font-size: 13px;
        }

        .order-product {
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 600;
          min-width: 180px;
        }

        .order-product img {
          width: 48px;
          height: 45px;
          border-radius: 10px;
          object-fit: cover;
        }

        .order-status {
          display: inline-block;
          padding: 7px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 700;
          white-space: nowrap;
        }

        .view-details-btn {
          background: #FCE0EF;
          color: #C91C68;
          border: none;
          padding: 9px 13px;
          border-radius: 9px;
          cursor: pointer;
          font-weight: 600;
          white-space: nowrap;
        }

        .view-details-btn:hover {
          background: #F8C8D4;
        }

        .payment-paid {
          color: #159B58;
          font-weight: 700;
        }

        .payment-pending {
          color: #D78A16;
          font-weight: 700;
        }

        .orders-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(40,10,25,.5);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 15px;
          z-index: 1000;
        }

        .orders-modal {
          width: 100%;
          max-width: 500px;
          max-height: 90vh;
          overflow-y: auto;
          background: white;
          border-radius: 22px;
          padding: 25px;
          box-shadow: 0 10px 40px #0002;
        }

        .orders-modal h2 {
          color: #C94F72;
          margin-top: 0;
        }

        .modal-product {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 12px;
          background: #FFF0F6;
          border-radius: 13px;
          margin-bottom: 20px;
        }

        .modal-product img {
          width: 75px;
          height: 70px;
          object-fit: cover;
          border-radius: 12px;
        }

        .modal-info {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }

        .modal-info div {
          background: #FFF7FA;
          padding: 12px;
          border-radius: 10px;
          font-size: 13px;
        }

        .modal-info span {
          display: block;
          color: #888;
          margin-bottom: 5px;
        }

        .modal-info strong {
          color: #50152F;
        }

        .status-select {
          width: 100%;
          padding: 12px;
          margin-top: 10px;
          border: 1px solid #F8C8D4;
          border-radius: 10px;
          outline: none;
        }

        .close-modal {
          width: 100%;
          padding: 13px;
          margin-top: 20px;
          background: #E91E78;
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 700;
          cursor: pointer;
        }

        @media(max-width: 850px) {
          .order-stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media(max-width: 550px) {
          .deserto-orders {
            padding: 20px 3%;
          }

          .orders-heading h1 {
            font-size: 23px;
          }

          .order-filter {
            flex-direction: column;
          }

          .order-filter select {
            width: 100%;
          }

          .order-stat {
            padding: 14px;
          }

          .order-stat h2 {
            font-size: 22px;
          }

          .orders-table-card {
            padding: 15px;
          }

          .modal-info {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Heading */}

      <div className="orders-heading">
        <h1>Orders Management 📦</h1>
        <p>Manage customer orders, payments and delivery information.</p>
      </div>

      {/* Statistics */}

      <div className="order-stats">
        {stats.map((item, index) => (
          <div className="order-stat" key={index}>
            <div>
              <p>{item.title}</p>
              <h2 style={{ color: item.color }}>{item.value}</h2>
            </div>

            <span style={{
              background: item.bg,
              borderRadius: "50%",
              width: 50,
              height: 50,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 25,
            }}>
              {item.icon}
            </span>
          </div>
        ))}
      </div>

      {/* Search and Filter */}

      <div className="order-filter">
        <input
          type="text"
          placeholder="🔍 Search order ID, customer or product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          {[
            "All",
            "Pending",
            "Processing",
            "Shipped",
            "Delivered",
            "Cancelled",
          ].map((status) => (
            <option key={status} value={status}>
              {status === "All" ? "All Orders" : status}
            </option>
          ))}
        </select>
      </div>

      {/* Orders Table */}

      <div className="orders-table-card">
        <h2>Customer Orders ({filteredOrders.length})</h2>

        <div style={{ overflowX: "auto" }}>
          <table className="orders-table">
            <thead>
              <tr>
                {[
                  "Order ID",
                  "Customer",
                  "Product",
                  "Date",
                  "Amount",
                  "Payment",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th key={heading}>{heading}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order) => {
                const statusStyle = statusColors[order.status];

                return (
                  <tr key={order.id}>
                    <td><b>#{order.id}</b></td>

                    <td>{order.customer}</td>

                    <td>
                      <div className="order-product">
                        <img src={order.image} alt={order.product} />
                        {order.product}
                      </div>
                    </td>

                    <td>{order.date}</td>

                    <td>
                      <b>Rs. {order.amount.toLocaleString("en-LK")}</b>
                    </td>

                    <td>
                      <span className={
                        order.payment === "Paid"
                          ? "payment-paid"
                          : "payment-pending"
                      }>
                        {order.payment === "Paid" ? "✓ Paid" : "⏳ Pending"}
                      </span>
                    </td>

                    <td>
                      <span
                        className="order-status"
                        style={{
                          background: statusStyle.bg,
                          color: statusStyle.color,
                        }}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="view-details-btn"
                        onClick={() => setSelectedOrder(order)}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredOrders.length === 0 && (
          <p style={{
            textAlign: "center",
            padding: 30,
            color: "#888",
          }}>
            No orders found.
          </p>
        )}
      </div>

      {/* Order Details Popup */}

      {selectedOrder && (
        <div
          className="orders-modal-overlay"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="orders-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Order Details 📦</h2>

            <div className="modal-product">
              <img
                src={selectedOrder.image}
                alt={selectedOrder.product}
              />

              <div>
                <b>{selectedOrder.product}</b>
                <p style={{ color: "#888", margin: "5px 0" }}>
                  Order #{selectedOrder.id}
                </p>
              </div>
            </div>

            <div className="modal-info">
              <div>
                <span>Customer</span>
                <strong>{selectedOrder.customer}</strong>
              </div>

              <div>
                <span>Phone</span>
                <strong>{selectedOrder.phone}</strong>
              </div>

              <div>
                <span>Quantity</span>
                <strong>{selectedOrder.quantity}</strong>
              </div>

              <div>
                <span>Total Amount</span>
                <strong>
                  Rs. {selectedOrder.amount.toLocaleString("en-LK")}
                </strong>
              </div>

              <div>
                <span>Order Date</span>
                <strong>{selectedOrder.date}</strong>
              </div>

              <div>
                <span>Payment</span>
                <strong>{selectedOrder.payment}</strong>
              </div>

              <div>
                <span>Delivery Address</span>
                <strong>{selectedOrder.address}</strong>
              </div>

              <div>
                <span>Tracking Number</span>
                <strong>{selectedOrder.tracking}</strong>
              </div>
            </div>

            <div style={{ marginTop: 22 }}>
              <label style={{
                color: "#C94F72",
                fontWeight: 700,
              }}>
                Update Order Status
              </label>

              <select
                className="status-select"
                value={selectedOrder.status}
                onChange={(e) =>
                  updateStatus(selectedOrder.id, e.target.value)
                }
              >
                {[
                  "Pending",
                  "Processing",
                  "Shipped",
                  "Delivered",
                  "Cancelled",
                ].map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
            </div>

            <button
              className="close-modal"
              onClick={() => setSelectedOrder(null)}
            >
              Save & Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default VendorOrders;

