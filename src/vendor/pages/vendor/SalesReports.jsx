import React, { useState } from "react";

function SalesReports() {
  const [period, setPeriod] = useState("Weekly");

  const weeklySales = [
    { day: "Mon", sales: 4500 },
    { day: "Tue", sales: 6500 },
    { day: "Wed", sales: 3500 },
    { day: "Thu", sales: 8000 },
    { day: "Fri", sales: 5500 },
    { day: "Sat", sales: 9500 },
    { day: "Sun", sales: 7000 },
  ];

  const monthlySales = [
    { day: "Week 1", sales: 18000 },
    { day: "Week 2", sales: 25000 },
    { day: "Week 3", sales: 22000 },
    { day: "Week 4", sales: 32000 },
  ];

  const salesData =
    period === "Weekly" ? weeklySales : monthlySales;

  const searchedProducts = [
    { name: "Chocolate Cake", searches: 850, percentage: 95 },
    { name: "Strawberry Cupcakes", searches: 720, percentage: 80 },
    { name: "Red Velvet Cake", searches: 610, percentage: 68 },
    { name: "Chocolate Brownies", searches: 450, percentage: 50 },
    { name: "Vanilla Donuts", searches: 320, percentage: 36 },
  ];

  const popularProducts = [
    {
      name: "Chocolate Cake",
      sold: 85,
      revenue: 212500,
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300",
    },
    {
      name: "Strawberry Cupcakes",
      sold: 72,
      revenue: 86400,
      image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=300",
    },
    {
      name: "Red Velvet Cake",
      sold: 61,
      revenue: 183000,
      image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=300",
    },
    {
      name: "Chocolate Brownies",
      sold: 48,
      revenue: 72000,
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=300",
    },
  ];

  const demandProducts = [
    { name: "Chocolate Cake", demand: "High", stock: "Available", icon: "🎂" },
    { name: "Strawberry Cupcakes", demand: "High", stock: "Available", icon: "🧁" },
    { name: "Chocolate Brownies", demand: "Medium", stock: "Low Stock", icon: "🍫" },
    { name: "Vanilla Donuts", demand: "Medium", stock: "Out of Stock", icon: "🍩" },
  ];

  const summaryCards = [
    {
      title: "Total Revenue",
      value: "Rs. 85,500",
      icon: "💰",
      change: "+15% this month",
      color: "#E91E78",
      bg: "#FCE0EF",
    },
    {
      title: "Total Sales",
      value: "125",
      icon: "📦",
      change: "+12 this week",
      color: "#D78A16",
      bg: "#FFF0DC",
    },
    {
      title: "Products Sold",
      value: "266",
      icon: "🍰",
      change: "+18% this month",
      color: "#8055CE",
      bg: "#F0E3FF",
    },
    {
      title: "Customer Searches",
      value: "2,950",
      icon: "🔍",
      change: "+20% this month",
      color: "#159B58",
      bg: "#E0F8E8",
    },
  ];

  const maxSales = Math.max(...salesData.map((item) => item.sales));

  return (
    <div className="deserto-reports">

      <style>{`
        .deserto-reports {
          min-height: 100vh;
          padding: 30px 4%;
          background: #FFF0F6;
          font-family: 'Segoe UI', sans-serif;
          color: #42142C;
        }

        .report-heading {
          margin-bottom: 25px;
        }

        .report-heading h1 {
          color: #C94F72;
          font-size: 28px;
          margin: 0 0 8px;
        }

        .report-heading p {
          color: #777;
          margin: 0;
        }

        .report-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 22px;
        }

        .report-stat {
          background: white;
          border: 1px solid #F9D5E5;
          border-radius: 19px;
          padding: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 4px 15px #e9b6c733;
        }

        .report-stat p {
          color: #777;
          margin: 0 0 8px;
        }

        .report-stat h2 {
          margin: 0;
          font-size: 25px;
        }

        .report-change {
          font-size: 12px;
          margin-top: 9px;
        }

        .report-card {
          background: white;
          border: 1px solid #F9D5E5;
          border-radius: 20px;
          padding: 22px;
          margin-bottom: 22px;
          box-shadow: 0 4px 15px #e9b6c733;
        }

        .report-card h2 {
          color: #C94F72;
          margin: 0 0 10px;
          font-size: 21px;
        }

        .report-card p {
          color: #888;
          font-size: 13px;
        }

        .report-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .report-card-header select {
          padding: 10px 14px;
          border: 1px solid #F8C8D4;
          border-radius: 9px;
          background: white;
          color: #C94F72;
          outline: none;
        }

        .sales-chart {
          height: 235px;
          display: flex;
          align-items: end;
          justify-content: space-around;
          gap: 12px;
          margin-top: 30px;
          border-bottom: 1px solid #F3D5DE;
          background: repeating-linear-gradient(
            to bottom,
            transparent 0,
            transparent 43px,
            #FCE8F1 44px
          );
        }

        .sales-bar-item {
          height: 100%;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: end;
          align-items: center;
          gap: 8px;
        }

        .sales-bar {
          width: 55%;
          max-width: 60px;
          min-height: 10px;
          background: #E989A8;
          border-radius: 9px 9px 0 0;
          transition: .3s;
        }

        .sales-bar:hover {
          background: #E91E78;
        }

        .sales-label {
          font-size: 12px;
          color: #777;
          white-space: nowrap;
        }

        .sales-value {
          font-size: 11px;
          color: #C94F72;
        }

        .search-product {
          margin-bottom: 20px;
        }

        .search-product-info {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 8px;
          font-size: 13px;
        }

        .search-product-info strong {
          color: #C94F72;
        }

        .search-progress {
          height: 10px;
          background: #FCE1E9;
          border-radius: 10px;
          overflow: hidden;
        }

        .search-progress-fill {
          height: 100%;
          background: #E989A8;
          border-radius: 10px;
        }

        .popular-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px;
          margin-top: 18px;
        }

        .popular-product {
          border: 1px solid #F8D5E5;
          border-radius: 15px;
          overflow: hidden;
          text-align: center;
          background: #FFF7FA;
        }

        .popular-product img {
          width: 100%;
          height: 145px;
          object-fit: cover;
        }

        .popular-product h3 {
          font-size: 14px;
          margin: 10px 5px 5px;
          color: #50152F;
        }

        .popular-product .sold {
          color: #E91E78;
          font-size: 12px;
          font-weight: 700;
          margin: 5px 0 10px;
        }

        .popular-product .revenue {
          color: #777;
          font-size: 12px;
          margin-bottom: 12px;
        }

        .report-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          min-width: 550px;
        }

        .report-table th {
          background: #FCE8F1;
          color: #A51B55;
          padding: 14px;
          font-size: 13px;
        }

        .report-table td {
          padding: 14px;
          border-bottom: 1px solid #F8E6EE;
          font-size: 13px;
        }

        .demand-badge {
          padding: 7px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
        }

        .business-tip {
          background: #F8C8D4;
          color: #8D3D58;
          padding: 16px 20px;
          border-radius: 13px;
          font-size: 13px;
        }

        @media(max-width: 900px) {
          .report-stats {
            grid-template-columns: repeat(2, 1fr);
          }

          .popular-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media(max-width: 550px) {
          .deserto-reports {
            padding: 20px 3%;
          }

          .report-heading h1 {
            font-size: 23px;
          }

          .report-stat {
            padding: 13px;
          }

          .report-stat h2 {
            font-size: 19px;
          }

          .report-card {
            padding: 15px;
          }

          .popular-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .popular-product img {
            height: 110px;
          }

          .sales-label {
            font-size: 10px;
          }
        }
      `}</style>

      {/* Heading */}

      <div className="report-heading">
        <h1>Sales & Reports 📊</h1>
        <p>
          Monitor your sales, revenue, popular products and customer demand.
        </p>
      </div>

      {/* Summary Cards */}

      <div className="report-stats">
        {summaryCards.map((item, index) => (
          <div className="report-stat" key={index}>
            <div>
              <p>{item.title}</p>

              <h2 style={{ color: item.color }}>
                {item.value}
              </h2>

              <div
                className="report-change"
                style={{ color: item.color }}
              >
                {item.change}
              </div>
            </div>

            <span style={{
              background: item.bg,
              width: 55,
              height: 55,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
            }}>
              {item.icon}
            </span>
          </div>
        ))}
      </div>

      {/* Sales Overview */}

      <div className="report-card">
        <div className="report-card-header">
          <div>
            <h2>Sales Overview 📈</h2>
            <p>Track your sales performance.</p>
          </div>

          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >
            <option value="Weekly">Weekly Sales</option>
            <option value="Monthly">Monthly Sales</option>
          </select>
        </div>

        <div className="sales-chart">
          {salesData.map((item, index) => (
            <div className="sales-bar-item" key={index}>
              <span className="sales-value">
                {(item.sales / 1000).toFixed(1)}k
              </span>

              <div
                className="sales-bar"
                style={{
                  height: `${(item.sales / maxSales) * 65}%`,
                }}
                title={`Rs. ${item.sales.toLocaleString("en-LK")}`}
              />

              <span className="sales-label">
                {item.day}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Frequently Searched Products */}

      <div className="report-card">
        <h2>Frequently Searched Products 🔍</h2>

        <p>Products customers search for most frequently.</p>

        {searchedProducts.map((product, index) => (
          <div className="search-product" key={index}>
            <div className="search-product-info">
              <span>{product.name}</span>
              <strong>{product.searches.toLocaleString()} searches</strong>
            </div>

            <div className="search-progress">
              <div
                className="search-progress-fill"
                style={{ width: `${product.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Best Selling Products */}

      <div className="report-card">
        <h2>🏆 Best Selling Products</h2>

        <div className="popular-grid">
          {popularProducts.map((product, index) => (
            <div className="popular-product" key={index}>
              <img src={product.image} alt={product.name} />

              <h3>{product.name}</h3>

              <div className="sold">
                🛒 {product.sold} sold
              </div>

              <div className="revenue">
                Rs. {product.revenue.toLocaleString("en-LK")}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Product Demand Analysis */}

      <div className="report-card">
        <h2>Product Demand Analysis 📈</h2>

        <p>
          Understand customer demand and product stock availability.
        </p>

        <div style={{ overflowX: "auto" }}>
          <table className="report-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Demand Level</th>
                <th>Stock Status</th>
              </tr>
            </thead>

            <tbody>
              {demandProducts.map((product, index) => (
                <tr key={index}>
                  <td>
                    {product.icon} {product.name}
                  </td>

                  <td>
                    <span
                      className="demand-badge"
                      style={{
                        background:
                          product.demand === "High"
                            ? "#FFE3E3"
                            : "#FFF0D6",
                        color:
                          product.demand === "High"
                            ? "#D64545"
                            : "#B87916",
                      }}
                    >
                      {product.demand} Demand
                    </span>
                  </td>

                  <td>{product.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Business Tip */}

      <div className="business-tip">
        💡 <b>Business Tip:</b> Monitor highly searched products and maintain
        sufficient stock to meet customer demand.
      </div>

    </div>
  );
}

export default SalesReports;