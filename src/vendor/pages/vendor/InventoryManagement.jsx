import React, { useEffect, useState } from "react";
import { getVendorProducts, updateVendorProduct } from "../../../api";

function InventoryManagement() {
  const [products, setProducts] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    let active = true;
    getVendorProducts(localStorage.getItem("desserto-vendor-token"))
      .then((items) => {
        if (!active) return;
        setProducts(items.map((item) => ({
          ...item,
          id: item._id || item.id,
          minimum: 5,
          sold: 0,
          icon: item.category === "Cakes" ? "🎂" : item.category === "Cupcakes" ? "🧁" : item.category === "Donuts" ? "🍩" : "🍫",
        })));
      })
      .catch((requestError) => { if (active) setError(requestError.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  const getStatus = (stock, minimum) => {
    if (stock === 0) return "Out of Stock";
    if (stock <= minimum) return "Low Stock";
    return "Available";
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    const matchesStatus =
      filterStatus === "All" ||
      getStatus(product.stock, product.minimum) === filterStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const totalStock = products.reduce(
    (total, product) => total + product.stock,
    0
  );

  const lowStock = products.filter(
    (product) =>
      product.stock > 0 && product.stock <= product.minimum
  ).length;

  const outOfStock = products.filter(
    (product) => product.stock === 0
  ).length;

  const available = products.filter(
    (product) => product.stock > product.minimum
  ).length;

  const updateStock = async (e) => {
    e.preventDefault();

    if (quantity === "" || !Number.isInteger(Number(quantity)) || Number(quantity) < 0) {
      alert("Please enter a valid stock quantity.");
      return;
    }

    setError("");
    try {
      const saved = await updateVendorProduct(
        localStorage.getItem("desserto-vendor-token"),
        selectedProduct.id,
        { name: selectedProduct.name, category: selectedProduct.category, price: selectedProduct.price, image: selectedProduct.image, stock: Number(quantity) }
      );
      setProducts((previous) => previous.map((product) => product.id === selectedProduct.id ? { ...product, ...saved, id: saved._id || saved.id } : product));
      setSelectedProduct(null);
      setQuantity("");
    } catch (requestError) { setError(requestError.message); }
  };

  const cardStyle = {
    backgroundColor: "#FFFFFF",
    borderRadius: "15px",
    padding: "22px",
    boxShadow: "0 3px 12px rgba(201, 79, 114, 0.08)",
  };

  const statusColors = {
    Available: { bg: "#E1F5E8", color: "#26834A" },
    "Low Stock": { bg: "#FFF0D6", color: "#B87916" },
    "Out of Stock": { bg: "#FFE3E3", color: "#D64545" },
  };

  const summaryCards = [
    { title: "Total Stock", value: totalStock, icon: "📦" },
    { title: "Available Products", value: available, icon: "✅" },
    { title: "Low Stock Products", value: lowStock, icon: "⚠️" },
    { title: "Out of Stock", value: outOfStock, icon: "❌" },
  ];

  return (
    <div style={{
      backgroundColor: "#FFF0F3",
      minHeight: "100vh",
      padding: "30px 5%",
      fontFamily: "Segoe UI, sans-serif",
    }}>

{error && <div role="alert" style={{ margin: "12px 0", padding: "10px 14px", background: "#FFE5E8", color: "#9B1C2B", borderRadius: "8px" }}>{error}</div>}
      {loading && <div role="status" style={{ margin: "12px 0" }}>Loading inventory from the database…</div>}
      {/* Heading */}
      <div style={{ marginBottom: "25px" }}>
        <h2 style={{ color: "#C94F72", marginBottom: "8px" }}>
          Inventory Management 📦
        </h2>

        <p style={{ color: "#777", margin: 0 }}>
          Monitor product stock, update quantities and manage inventory.
        </p>
      </div>

      {/* Summary Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
        gap: "18px",
        marginBottom: "25px",
      }}>
        {summaryCards.map((item, index) => (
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

      {/* Inventory Alerts */}
      <div style={{
        ...cardStyle,
        marginBottom: "25px",
      }}>
        <h3 style={{ color: "#C94F72", marginTop: 0 }}>
          Inventory Alerts 🔔
        </h3>

        {products
          .filter((product) => product.stock <= product.minimum)
          .map((product) => (
            <div key={product.id} style={{
              backgroundColor:
                product.stock === 0 ? "#FFE8E8" : "#FFF7E8",
              padding: "13px 15px",
              borderRadius: "10px",
              marginBottom: "10px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "10px",
            }}>
              <span style={{
                color: product.stock === 0 ? "#D64545" : "#B87916",
              }}>
                {product.stock === 0 ? "❌" : "⚠️"}{" "}
                <b>{product.name}</b> –{" "}
                {product.stock === 0
                  ? "Out of stock!"
                  : `Only ${product.stock} items remaining.`}
              </span>

              <button
                onClick={() => {
                  setSelectedProduct(product);
                  setQuantity(String(product.stock));
                }}
                style={{
                  backgroundColor: "white",
                  color: "#C94F72",
                  border: "1px solid #F8C8D4",
                  padding: "7px 13px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Update Stock
              </button>
            </div>
          ))}

        {lowStock + outOfStock === 0 && (
          <p style={{ color: "#26834A" }}>
            All products have sufficient stock!
          </p>
        )}
      </div>

      {/* Search and Filters */}
      <div style={{
        ...cardStyle,
        display: "flex",
        gap: "12px",
        flexWrap: "wrap",
        marginBottom: "25px",
      }}>
        <input
          type="text"
          placeholder="🔍 Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: 1,
            minWidth: "180px",
            padding: "12px",
            border: "1px solid #F8C8D4",
            borderRadius: "10px",
            outline: "none",
          }}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={selectStyle}
        >
          {["All", "Cakes", "Cupcakes", "Brownies", "Donuts", "Cookies"].map(
            (item) => (
              <option key={item} value={item}>
                {item === "All" ? "All Categories" : item}
              </option>
            )
          )}
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          style={selectStyle}
        >
          {["All", "Available", "Low Stock", "Out of Stock"].map(
            (item) => (
              <option key={item} value={item}>
                {item === "All" ? "All Stock Status" : item}
              </option>
            )
          )}
        </select>
      </div>

      {/* Inventory Table */}
      <div style={{
        ...cardStyle,
        overflowX: "auto",
      }}>
        <h3 style={{ color: "#C94F72", marginTop: 0 }}>
          Product Inventory List
        </h3>

        <table style={{
          width: "100%",
          minWidth: "750px",
          borderCollapse: "collapse",
          textAlign: "left",
        }}>
          <thead>
            <tr style={{
              backgroundColor: "#FFF0F3",
              color: "#C94F72",
            }}>
              {[
                "Product",
                "Category",
                "Current Stock",
                "Minimum Stock",
                "Units Sold",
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
            {filteredProducts.map((product) => {
              const status = getStatus(product.stock, product.minimum);

              return (
                <tr key={product.id} style={{
                  borderBottom: "1px solid #F5E1E7",
                }}>
                  <td style={{ padding: "15px" }}>
                    {product.icon} {product.name}
                  </td>

                  <td style={{ padding: "15px" }}>
                    {product.category}
                  </td>

                  <td style={{ padding: "15px", fontWeight: "bold" }}>
                    {product.stock}
                  </td>

                  <td style={{ padding: "15px" }}>
                    {product.minimum}
                  </td>

                  <td style={{ padding: "15px" }}>
                    {product.sold}
                  </td>

                  <td style={{ padding: "15px" }}>
                    <span style={{
                      backgroundColor: statusColors[status].bg,
                      color: statusColors[status].color,
                      padding: "7px 12px",
                      borderRadius: "15px",
                      fontSize: "12px",
                    }}>
                      {status}
                    </span>
                  </td>

                  <td style={{ padding: "15px" }}>
                    <button
                      onClick={() => {
                        setSelectedProduct(product);
                        setQuantity(String(product.stock));
                      }}
                      style={{
                        backgroundColor: "#FFF0F3",
                        color: "#C94F72",
                        border: "1px solid #F8C8D4",
                        padding: "8px 12px",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      ✏️ Update
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {filteredProducts.length === 0 && (
          <p style={{
            textAlign: "center",
            color: "#888",
            padding: "20px",
          }}>
            No products found.
          </p>
        )}
      </div>

      {/* Update Stock Popup */}
      {selectedProduct && (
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
            onSubmit={updateStock}
            style={{
              backgroundColor: "white",
              padding: "28px",
              borderRadius: "15px",
              width: "100%",
              maxWidth: "420px",
              boxSizing: "border-box",
            }}
          >
            <h2 style={{ color: "#C94F72", marginTop: 0 }}>
              Update Stock 📦
            </h2>

            <p>
              <b>Product:</b> {selectedProduct.name}
            </p>

            <p>
              <b>Current Stock:</b> {selectedProduct.stock}
            </p>

            <label style={{ fontWeight: "bold" }}>
              New Stock Quantity
            </label>

            <input
              type="number"
              min="0"
              required
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "12px",
                marginTop: "10px",
                border: "1px solid #F8C8D4",
                borderRadius: "8px",
                outline: "none",
              }}
            />

            <div style={{
              display: "flex",
              gap: "10px",
              marginTop: "20px",
            }}>
              <button type="submit" style={buttonStyle}>
                Save Stock
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedProduct(null);
                  setQuantity("");
                }}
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

const selectStyle = {
  padding: "12px",
  border: "1px solid #F8C8D4",
  borderRadius: "10px",
  color: "#C94F72",
  backgroundColor: "white",
  cursor: "pointer",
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

export default InventoryManagement;




