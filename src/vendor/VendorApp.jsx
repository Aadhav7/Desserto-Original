import React, { useEffect, useState } from "react";
import { getCurrentAccount } from "../api";
import "./VendorApp.css";
import "./vendor-index.css";

import VendorNavbar from "./components/vendor/VendorNavbar";

import VendorDashboard from "./pages/vendor/VendorDashboard";
import MyProducts from "./pages/vendor/MyProducts";
import VendorOrders from "./pages/vendor/VendorOrders";
import SalesReports from "./pages/vendor/SalesReports";
import VendorMessages from "./pages/vendor/VendorMessages";
import ShippingManagement from "./pages/vendor/ShippingManagement";
import InventoryManagement from "./pages/vendor/InventoryManagement";
import VendorProfile from "./pages/vendor/VendorProfile";

function VendorApp({ onStorefront }) {
  const [activePage, setActivePage] = useState("Dashboard");
  const [account, setAccount] = useState(null);

  useEffect(() => {
    getCurrentAccount(localStorage.getItem("desserto-vendor-token"))
      .then(({ account: current }) => setAccount(current))
      .catch(() => { localStorage.removeItem("desserto-vendor-token"); onStorefront?.(); });
  }, []);

  const pages = {
    Dashboard: (
      <VendorDashboard onNavigate={setActivePage} account={account} />
    ),
    "My Products": <MyProducts />,
    Orders: <VendorOrders />,
    "Sales & Reports": <SalesReports />,
    Messages: <VendorMessages />,
    Shipping: <ShippingManagement />,
    Inventory: <InventoryManagement />,
    Profile: <VendorProfile account={account} />,
  };

  return (
    <div className="App">
      <VendorNavbar
        activePage={activePage}
        onNavigate={setActivePage}
        onStorefront={onStorefront}
        account={account}
      />

      {pages[activePage] || pages.Dashboard}
    </div>
  );
}

export default VendorApp;
