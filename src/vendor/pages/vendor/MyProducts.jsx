import React, { useEffect, useState } from "react";
import { createVendorProduct, deleteVendorProduct, getVendorProducts, updateVendorProduct } from "../../../api";

function MyProducts() {
  const [products, setProducts] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    category: "Cakes",
    price: "",
    stock: "",
    image: "",
  });

  useEffect(() => {
    let active = true;
    const token = localStorage.getItem("desserto-vendor-token");
    getVendorProducts(token)
      .then((items) => {
        if (active) setProducts(items.map((item) => ({ ...item, id: item._id || item.id })));
      })
      .catch((requestError) => { if (active) setError(requestError.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const getStatus = (stock) => {
    if (stock === 0) return "Out of Stock";
    if (stock <= 5) return "Low Stock";
    return "Available";
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All Categories" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });

  const addProduct = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const token = localStorage.getItem("desserto-vendor-token");
      const product = await createVendorProduct(token, {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      });
      setProducts((previous) => [{ ...product, id: product._id || product.id }, ...previous]);
      closeForm();
    } catch (requestError) { setError(requestError.message); }
  };

  const updateProduct = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const token = localStorage.getItem("desserto-vendor-token");
      const product = await updateVendorProduct(token, editing.id, {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      });
      const saved = { ...product, id: product._id || product.id };
      setProducts((previous) => previous.map((item) => item.id === editing.id ? saved : item));
      closeForm();
    } catch (requestError) { setError(requestError.message); }
  };

  const deleteProduct = async (productId) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    setError("");
    try {
      await deleteVendorProduct(localStorage.getItem("desserto-vendor-token"), productId);
      setProducts((previous) => previous.filter((product) => product.id !== productId));
    } catch (requestError) { setError(requestError.message); }
  };
  const openEdit = (product) => {
    setEditing(product);
    setForm({ ...product });
    setShowForm(true);
  };

  const openAdd = () => {
    setEditing(null);
    setForm({
      name: "",
      category: "Cakes",
      price: "",
      stock: "",
      image: "",
    });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditing(null);
  };

  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const available = products.filter(p => p.stock > 5).length;
  const lowStock = products.filter(p => p.stock > 0 && p.stock <= 5).length;
  const outOfStock = products.filter(p => p.stock === 0).length;

  const stats = [
    { title: "Total Products", value: products.length, icon: "🍰", color: "#E91E78", bg: "#FCE0EF" },
    { title: "Available", value: available, icon: "✅", color: "#159B58", bg: "#E0F8E8" },
    { title: "Low Stock", value: lowStock, icon: "⚠️", color: "#D78A16", bg: "#FFF0DC" },
    { title: "Out of Stock", value: outOfStock, icon: "❌", color: "#E54858", bg: "#FFE5E8" },
  ];

  return (
    <div className="my-products-page">
      {error && <div role="alert" style={{ margin: "12px 0", padding: "10px 14px", background: "#FFE5E8", color: "#9B1C2B", borderRadius: "8px" }}>{error}</div>}
      {loading && <div role="status" style={{ margin: "12px 0" }}>Loading products from the database…</div>}

      <style>{`
        .my-products-page {
          min-height: 100vh;
          padding: 30px 4%;
          background: #FFF0F6;
          font-family: 'Segoe UI', sans-serif;
          color: #42142C;
        }

        .products-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
          margin-bottom: 25px;
        }

        .products-heading h1 {
          color: #C94F72;
          font-size: 28px;
          margin: 0 0 8px;
        }

        .products-heading p {
          color: #777;
          margin: 0;
        }

        .add-product-btn {
          background: #E91E78;
          color: white;
          border: none;
          border-radius: 12px;
          padding: 13px 22px;
          font-weight: 700;
          cursor: pointer;
        }

        .product-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 25px;
        }

        .product-stat {
          padding: 22px;
          background: white;
          border-radius: 20px;
          box-shadow: 0 4px 15px #e9b6c733;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .product-stat p {
          color: #777;
          margin: 0 0 8px;
        }

        .product-stat h2 {
          margin: 0;
          font-size: 26px;
        }

        .filter-card, .product-table-card {
          background: white;
          padding: 22px;
          border-radius: 20px;
          box-shadow: 0 4px 15px #e9b6c733;
          margin-bottom: 22px;
        }

        .product-filters {
          display: flex;
          gap: 12px;
        }

        .product-filters input,
        .product-filters select {
          padding: 13px;
          border: 1px solid #F8C8D4;
          border-radius: 11px;
          outline: none;
          font-size: 14px;
          background: white;
        }

        .product-filters input {
          flex: 1;
          min-width: 0;
        }

        .product-filters select {
          min-width: 170px;
          color: #C94F72;
        }

        .product-table-card h2 {
          color: #C94F72;
          margin: 0 0 20px;
        }

        .products-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          min-width: 750px;
        }

        .products-table th {
          background: #FCE8F1;
          color: #A51B55;
          padding: 15px 12px;
          font-size: 14px;
        }

        .products-table td {
          padding: 13px 12px;
          border-bottom: 1px solid #F8E6EE;
          font-size: 14px;
        }

        .products-table img {
          width: 55px;
          height: 48px;
          border-radius: 10px;
          object-fit: cover;
          vertical-align: middle;
          margin-right: 12px;
        }

        .product-status {
          display: inline-block;
          padding: 7px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          white-space: nowrap;
        }

        .edit-btn, .delete-btn {
          padding: 9px 12px;
          border: none;
          border-radius: 9px;
          cursor: pointer;
          margin-right: 5px;
        }

        .edit-btn {
          background: #FCE0EF;
          color: #C91C68;
        }

        .delete-btn {
          background: #FFE5E8;
          color: #DF3545;
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: #34142688;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 15px;
          z-index: 1000;
        }

        .product-modal {
          background: white;
          border-radius: 20px;
          padding: 25px;
          width: 100%;
          max-width: 480px;
          max-height: 90vh;
          overflow-y: auto;
        }

        .product-modal h2 {
          color: #C94F72;
          margin-top: 0;
        }

        .product-modal label {
          display: block;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 6px;
        }

        .product-modal input,
        .product-modal select {
          width: 100%;
          padding: 12px;
          margin-bottom: 16px;
          border: 1px solid #F8C8D4;
          border-radius: 9px;
          box-sizing: border-box;
        }

        .modal-actions {
          display: flex;
          gap: 10px;
        }

        .modal-actions button {
          flex: 1;
          padding: 12px;
          border: none;
          border-radius: 9px;
          cursor: pointer;
          font-weight: 700;
        }

        @media(max-width: 800px) {
          .product-stats {
            grid-template-columns: repeat(2, 1fr);
          }

          .product-filters {
            flex-direction: column;
          }

          .product-filters select {
            width: 100%;
          }
        }

        @media(max-width: 480px) {
          .products-heading h1 {
            font-size: 23px;
          }

          .product-stat {
            padding: 14px;
          }

          .product-stat h2 {
            font-size: 21px;
          }
        }
      `}</style>

      {/* Heading */}

      <div className="products-heading">
        <div>
          <h1>My Products 🍰</h1>
          <p>Manage your dessert products, prices and stock.</p>
        </div>

        <button className="add-product-btn" onClick={openAdd}>
          + Add New Product
        </button>
      </div>

      {/* Statistics */}

      <div className="product-stats">
        {stats.map((item, index) => (
          <div className="product-stat" key={index}>
            <div>
              <p>{item.title}</p>
              <h2 style={{ color: item.color }}>{item.value}</h2>
            </div>
            <span style={{ fontSize: 27 }}>{item.icon}</span>
          </div>
        ))}
      </div>

      {/* Search and Filter */}

      <div className="filter-card">
        <div className="product-filters">
          <input
            type="text"
            placeholder="🔍 Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {[
              "All Categories",
              "Cakes",
              "Cupcakes",
              "Brownies",
              "Donuts",
              "Cookies",
            ].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Product Table */}

      <div className="product-table-card">
        <h2>Product List ({filteredProducts.length})</h2>

        <div style={{ overflowX: "auto" }}>
          <table className="products-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => {
                const status = getStatus(product.stock);

                return (
                  <tr key={product.id}>
                    <td>
                      <img src={product.image} alt={product.name} />
                      <b>{product.name}</b>
                    </td>

                    <td>{product.category}</td>

                    <td>Rs. {product.price.toLocaleString("en-LK")}</td>

                    <td><b>{product.stock}</b></td>

                    <td>
                      <span
                        className="product-status"
                        style={{
                          background:
                            status === "Available" ? "#E0F5E5" :
                            status === "Low Stock" ? "#FFF0D5" :
                            "#FFE5E8",
                          color:
                            status === "Available" ? "#17843A" :
                            status === "Low Stock" ? "#BD7600" :
                            "#DF3545",
                        }}
                      >
                        {status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => openEdit(product)}
                      >
                        ✏️ Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => deleteProduct(product.id)}
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center", padding: 30 }}>
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}

      {showForm && (
        <div className="modal-overlay">
          <div className="product-modal">
            <h2>{editing ? "Edit Product ✏️" : "Add New Product 🍰"}</h2>

            <form onSubmit={editing ? updateProduct : addProduct}>
              <label>Product Name</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Enter product name"
              />

              <label>Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option>Cakes</option>
                <option>Cupcakes</option>
                <option>Brownies</option>
                <option>Donuts</option>
                <option>Cookies</option>
              </select>

              <label>Price (LKR)</label>
              <input
                required
                type="number"
                min="1"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="Enter price"
              />

              <label>Stock Quantity</label>
              <input
                required
                type="number"
                min="0"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                placeholder="Enter stock"
              />

              <label>Product Image URL</label>
              <input
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="Paste image URL (optional)"
              />

              <div className="modal-actions">
                <button
                  type="submit"
                  style={{ background: "#E91E78", color: "white" }}
                >
                  💾 Save Product
                </button>

                <button
                  type="button"
                  onClick={closeForm}
                  style={{ background: "#F1E8ED", color: "#555" }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default MyProducts;

