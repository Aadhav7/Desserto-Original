import React, { useState } from "react";

function ShippingManagement() {
  const [shipments, setShipments] = useState([
    {
      id: "ORD001",
      customer: "Kavitha",
      product: "Chocolate Cake",
      address: "Jaffna",
      partner: "Domex",
      tracking: "TRK1001",
      date: "2026-11-25",
      status: "Pending",
      alert: "Waiting for pickup",
    },
    {
      id: "ORD002",
      customer: "Nimal",
      product: "Strawberry Cupcakes",
      address: "Chavakachcheri",
      partner: "Prompt X",
      tracking: "TRK1002",
      date: "2026-11-25",
      status: "Shipped",
      alert: "On the way",
    },
    {
      id: "ORD003",
      customer: "Priya",
      product: "Red Velvet Cake",
      address: "Nallur",
      partner: "Domex",
      tracking: "TRK1003",
      date: "2026-11-24",
      status: "Delivered",
      alert: "Successfully delivered",
    },
    {
      id: "ORD004",
      customer: "Arun",
      product: "Chocolate Brownies",
      address: "Point Pedro",
      partner: "Prompt X",
      tracking: "Not Assigned",
      date: "2026-11-25",
      status: "Pending",
      alert: "Delivery partner required",
    },
    {
      id: "ORD005",
      customer: "Divya",
      product: "Vanilla Donuts",
      address: "Valvettithurai",
      partner: "Domex",
      tracking: "TRK1005",
      date: "2026-11-24",
      status: "Delayed",
      alert: "Delivery delayed",
    },
  ]);

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const [selectedShipment, setSelectedShipment] = useState(null);

  const [editForm, setEditForm] = useState({
    partner: "",
    tracking: "",
    status: "",
  });

  const cardStyle = {
    backgroundColor: "#FFFFFF",
    borderRadius: "15px",
    padding: "22px",
    boxShadow: "0 3px 12px rgba(201, 79, 114, 0.08)",
  };

  const statusColors = {
    Pending: { bg: "#FFF0D6", color: "#B87916" },
    Shipped: { bg: "#E1F0FF", color: "#2875B5" },
    Delivered: { bg: "#E1F5E8", color: "#26834A" },
    Delayed: { bg: "#FFE3E3", color: "#D64545" },
  };

  const filteredShipments = shipments.filter((shipment) => {
    const matchesSearch =
      shipment.id.toLowerCase().includes(search.toLowerCase()) ||
      shipment.customer.toLowerCase().includes(search.toLowerCase()) ||
      shipment.tracking.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "All" || shipment.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const stats = [
    {
      title: "Total Shipments",
      value: shipments.length,
      icon: "📦",
    },
    {
      title: "Pending",
      value: shipments.filter((s) => s.status === "Pending").length,
      icon: "⏳",
    },
    {
      title: "Shipped",
      value: shipments.filter((s) => s.status === "Shipped").length,
      icon: "🚚",
    },
    {
      title: "Delivered",
      value: shipments.filter((s) => s.status === "Delivered").length,
      icon: "✅",
    },
  ];

  const openEdit = (shipment) => {
    setSelectedShipment(shipment);

    setEditForm({
      partner: shipment.partner,
      tracking: shipment.tracking === "Not Assigned" ? "" : shipment.tracking,
      status: shipment.status,
    });
  };

  const updateShipment = (e) => {
    e.preventDefault();

    const updatedShipment = {
      ...selectedShipment,
      partner: editForm.partner,
      tracking: editForm.tracking.trim() || "Not Assigned",
      status: editForm.status,
      alert:
        editForm.status === "Delivered"
          ? "Successfully delivered"
          : editForm.status === "Delayed"
          ? "Delivery delayed"
          : editForm.status === "Shipped"
          ? "On the way"
          : "Waiting for pickup",
    };

    setShipments((previous) =>
      previous.map((shipment) =>
        shipment.id === selectedShipment.id
          ? updatedShipment
          : shipment
      )
    );

    setSelectedShipment(null);
  };

  return (
    <div style={{
      backgroundColor: "#FFF0F3",
      minHeight: "100vh",
      padding: "30px 5%",
      fontFamily: "Segoe UI, sans-serif",
    }}>

      {/* Heading */}
      <div style={{ marginBottom: "25px" }}>
        <h2 style={{ color: "#C94F72", marginBottom: "8px" }}>
          Shipping & Delivery 🚚
        </h2>

        <p style={{ color: "#777", margin: 0 }}>
          Manage shipments, delivery partners and order tracking.
        </p>
      </div>

      {/* Summary Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
        gap: "18px",
        marginBottom: "25px",
      }}>
        {stats.map((item, index) => (
          <div key={index} style={cardStyle}>
            <p style={{ color: "#777", margin: "0 0 10px" }}>
              {item.title}
            </p>

            <h2 style={{ color: "#C94F72", margin: 0 }}>
              {item.value} {item.icon}
            </h2>
          </div>
        ))}
      </div>

      {/* Shipping Alerts */}
      <div style={{
        ...cardStyle,
        marginBottom: "25px",
      }}>
        <h3 style={{ color: "#C94F72", marginTop: 0 }}>
          Shipping Alerts 🔔
        </h3>

        {shipments
          .filter((shipment) =>
            ["Pending", "Delayed"].includes(shipment.status)
          )
          .map((shipment) => (
            <div key={shipment.id} style={{
              backgroundColor:
                shipment.status === "Delayed" ? "#FFE8E8" : "#FFF7E8",
              borderRadius: "10px",
              padding: "13px 15px",
              marginBottom: "10px",
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "10px",
            }}>
              <span style={{
                color: shipment.status === "Delayed" ? "#D64545" : "#B87916",
              }}>
                {shipment.status === "Delayed" ? "⚠️" : "⏳"}
                {" "}
                <b>#{shipment.id}</b> – {shipment.customer}: {shipment.alert}
              </span>

              <button
                onClick={() => openEdit(shipment)}
                style={{
                  backgroundColor: "white",
                  color: "#C94F72",
                  border: "1px solid #F8C8D4",
                  borderRadius: "7px",
                  padding: "6px 12px",
                  cursor: "pointer",
                }}
              >
                Manage
              </button>
            </div>
          ))}

        {shipments.filter((s) =>
          ["Pending", "Delayed"].includes(s.status)
        ).length === 0 && (
          <p style={{ color: "#26834A" }}>
            No pending shipping alerts. All shipments are up to date!
          </p>
        )}
      </div>

      {/* Search and Filter */}
      <div style={{
        ...cardStyle,
        display: "flex",
        gap: "15px",
        flexWrap: "wrap",
        marginBottom: "25px",
      }}>
        <input
          type="text"
          placeholder="🔍 Search order, customer or tracking number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: 1,
            minWidth: "200px",
            padding: "12px",
            border: "1px solid #F8C8D4",
            borderRadius: "10px",
            outline: "none",
          }}
        />

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          style={{
            padding: "12px",
            border: "1px solid #F8C8D4",
            borderRadius: "10px",
            color: "#C94F72",
            backgroundColor: "white",
          }}
        >
          {["All", "Pending", "Shipped", "Delivered", "Delayed"].map(
            (status) => (
              <option key={status} value={status}>
                {status === "All" ? "All Shipments" : status}
              </option>
            )
          )}
        </select>
      </div>

      {/* Shipment Table */}
      <div style={{
        ...cardStyle,
        overflowX: "auto",
      }}>
        <h3 style={{ color: "#C94F72", marginTop: 0 }}>
          Shipment Details 📦
        </h3>

        <table style={{
          width: "100%",
          minWidth: "850px",
          borderCollapse: "collapse",
          textAlign: "left",
        }}>
          <thead>
            <tr style={{
              backgroundColor: "#FFF0F3",
              color: "#C94F72",
            }}>
              {[
                "Order ID",
                "Customer",
                "Delivery Partner",
                "Tracking Number",
                "Status",
                "Action",
              ].map((heading) => (
                <th key={heading} style={{ padding: "15px" }}>
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {filteredShipments.map((shipment) => (
              <tr key={shipment.id} style={{
                borderBottom: "1px solid #F5E1E7",
              }}>
                <td style={{ padding: "15px" }}>
                  #{shipment.id}
                </td>

                <td style={{ padding: "15px" }}>
                  {shipment.customer}
                </td>

                <td style={{ padding: "15px" }}>
                  {shipment.partner}
                </td>

                <td style={{ padding: "15px" }}>
                  {shipment.tracking}
                </td>

                <td style={{ padding: "15px" }}>
                  <span style={{
                    backgroundColor: statusColors[shipment.status].bg,
                    color: statusColors[shipment.status].color,
                    padding: "7px 12px",
                    borderRadius: "15px",
                    fontSize: "12px",
                  }}>
                    {shipment.status}
                  </span>
                </td>

                <td style={{ padding: "15px" }}>
                  <button
                    onClick={() => openEdit(shipment)}
                    style={{
                      backgroundColor: "#FFF0F3",
                      color: "#C94F72",
                      border: "1px solid #F8C8D4",
                      padding: "8px 13px",
                      borderRadius: "8px",
                      cursor: "pointer",
                    }}
                  >
                    ✏️ Update
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredShipments.length === 0 && (
          <p style={{ textAlign: "center", color: "#888", padding: "20px" }}>
            No shipments found.
          </p>
        )}
      </div>

      {/* Edit Shipment Popup */}
      {selectedShipment && (
        <div style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.4)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "15px",
          zIndex: 1000,
        }}>
          <form
            onSubmit={updateShipment}
            style={{
              backgroundColor: "white",
              padding: "28px",
              borderRadius: "15px",
              width: "100%",
              maxWidth: "450px",
              boxSizing: "border-box",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            <h2 style={{ color: "#C94F72", marginTop: 0 }}>
              Update Shipment 🚚
            </h2>

            <p>
              <b>Order ID:</b> #{selectedShipment.id}
            </p>

            <p>
              <b>Customer:</b> {selectedShipment.customer}
            </p>

            <p>
              <b>Product:</b> {selectedShipment.product}
            </p>

            <p>
              <b>Delivery Address:</b> {selectedShipment.address}
            </p>

            <label style={{ fontWeight: "bold" }}>
              Delivery Partner
            </label>

            <select
              required
              value={editForm.partner}
              onChange={(e) =>
                setEditForm({ ...editForm, partner: e.target.value })
              }
              style={inputStyle}
            >
              <option value="">Select Partner</option>
              <option value="Domex">Domex</option>
              <option value="Prompt X">Prompt X</option>
              <option value="Other">Other</option>
            </select>

            <label style={{ fontWeight: "bold" }}>
              Tracking Number
            </label>

            <input
              type="text"
              value={editForm.tracking}
              onChange={(e) =>
                setEditForm({ ...editForm, tracking: e.target.value })
              }
              placeholder="Enter tracking number"
              style={inputStyle}
            />

            <label style={{ fontWeight: "bold" }}>
              Shipping Status
            </label>

            <select
              value={editForm.status}
              onChange={(e) =>
                setEditForm({ ...editForm, status: e.target.value })
              }
              style={inputStyle}
            >
              {["Pending", "Shipped", "Delivered", "Delayed"].map(
                (status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                )
              )}
            </select>

            <div style={{
              display: "flex",
              gap: "10px",
              marginTop: "15px",
            }}>
              <button type="submit" style={buttonStyle}>
                Save Changes
              </button>

              <button
                type="button"
                onClick={() => setSelectedShipment(null)}
                style={{
                  ...buttonStyle,
                  backgroundColor: "#EEEEEE",
                  color: "#555",
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}

const inputStyle = {
  width: "100%",
  boxSizing: "border-box",
  padding: "11px",
  margin: "8px 0 18px",
  border: "1px solid #F8C8D4",
  borderRadius: "8px",
  outline: "none",
};

const buttonStyle = {
  flex: 1,
  padding: "12px",
  backgroundColor: "#E989A8",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
};

export default ShippingManagement;