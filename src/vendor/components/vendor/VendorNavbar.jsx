import React from "react";
import "./VendorNavbar.css";

function VendorNavbar({ activePage, onNavigate, onStorefront, account }) {
  const menuItems = [
    "Dashboard",
    "My Products",
    "Orders",
    "Sales & Reports",
    "Messages",
    "Shipping",
    "Inventory",
    "Profile",
  ];

  return (
    <nav className="vendor-navbar">

      {/* Logo */}
      <div
        className="vendor-logo"
        onClick={() => onNavigate("Dashboard")}
      >
        <h2>DESERTO</h2>
        <p>Sweetness in Every Bite</p>
      </div>

      {/* Navigation Links */}
      <div className="vendor-menu">
        {menuItems.map((item) => (
          <button
            key={item}
            className={`vendor-link ${
              activePage === item ? "active" : ""
            }`}
            onClick={() => onNavigate(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Right Section */}
      <div className="vendor-actions">

        <button
          className="vendor-link"
          onClick={onStorefront}
        >
          Storefront
        </button>

        <input
          type="text"
          placeholder="Search..."
          className="vendor-search"
        />

        <button className="notification-btn" title="Notifications">
          🔔
        </button>

        <button
          className="vendor-avatar"
          title={account?.fullName || "Open Vendor Profile"}
          onClick={() => onNavigate("Profile")}
        >
          {(account?.fullName || "V").charAt(0).toUpperCase()}
        </button>

      </div>

    </nav>
  );
}

export default VendorNavbar;
