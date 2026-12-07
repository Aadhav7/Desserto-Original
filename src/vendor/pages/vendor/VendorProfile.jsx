import React, { useState } from "react";

function VendorProfile({ account }) {
  const [profile, setProfile] = useState({
    shopName: "Sweet Dessert House",
    ownerName: account?.fullName || "Vendor Name",
    email: account?.email || "",
    phone: "0771234567",
    address: "Jaffna, Sri Lanka",
    description: "Fresh and delicious homemade desserts.",
    businessType: "Dessert Shop",
  });

  React.useEffect(() => {
    if (account) setProfile(previous => ({ ...previous, ownerName: account.fullName, email: account.email }));
  }, [account]);

  const [editMode, setEditMode] = useState(false);

  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });

    setSaved(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setEditMode(false);
    setSaved(true);
  };

  const cardStyle = {
    backgroundColor: "#FFFFFF",
    borderRadius: "15px",
    padding: "25px",
    boxShadow: "0 3px 12px rgba(201, 79, 114, 0.08)",
    marginBottom: "25px",
  };

  const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    padding: "12px",
    marginTop: "8px",
    marginBottom: "18px",
    border: "1px solid #F8C8D4",
    borderRadius: "9px",
    outline: "none",
    fontFamily: "Segoe UI, sans-serif",
  };

  const labelStyle = {
    color: "#555",
    fontWeight: "600",
    fontSize: "14px",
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
          Vendor Profile & Settings 👤
        </h2>

        <p style={{ color: "#777", margin: 0 }}>
          Manage your shop information and vendor account details.
        </p>
      </div>

      {/* Profile Header */}
      <div style={{
        ...cardStyle,
        display: "flex",
        alignItems: "center",
        gap: "20px",
        flexWrap: "wrap",
      }}>
        <div style={{
          width: "90px",
          height: "90px",
          backgroundColor: "#F8C8D4",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "42px",
        }}>
          🧁
        </div>

        <div>
          <h2 style={{ color: "#C94F72", margin: "0 0 7px" }}>
            {profile.shopName}
          </h2>

          <p style={{ color: "#777", margin: "0 0 5px" }}>
            {profile.ownerName}
          </p>

          <span style={{
            backgroundColor: "#E1F5E8",
            color: "#26834A",
            padding: "6px 12px",
            borderRadius: "15px",
            fontSize: "12px",
          }}>
            Active Vendor
          </span>
        </div>
      </div>

      {/* Profile Information */}
      <div style={cardStyle}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}>
          <h3 style={{ color: "#C94F72", marginTop: 0 }}>
            Business Information 🏪
          </h3>

          {!editMode && (
            <button
              onClick={() => setEditMode(true)}
              style={buttonStyle}
            >
              ✏️ Edit Profile
            </button>
          )}
        </div>

        {saved && (
          <p style={{ color: "#26834A" }}>
            ✅ Profile updated successfully!
          </p>
        )}

        <form onSubmit={handleSave}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: "20px",
          }}>
            <div>
              <label style={labelStyle}>Shop Name</label>

              <input
                name="shopName"
                value={profile.shopName}
                onChange={handleChange}
                disabled={!editMode}
                style={inputStyle}
                required
              />
            </div>

            <div>
              <label style={labelStyle}>Owner Name</label>

              <input
                name="ownerName"
                value={profile.ownerName}
                onChange={handleChange}
                disabled={!editMode}
                style={inputStyle}
                required
              />
            </div>

            <div>
              <label style={labelStyle}>Email Address</label>

              <input
                name="email"
                type="email"
                value={profile.email}
                onChange={handleChange}
                disabled={!editMode}
                style={inputStyle}
                required
              />
            </div>

            <div>
              <label style={labelStyle}>Phone Number</label>

              <input
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                disabled={!editMode}
                style={inputStyle}
                required
              />
            </div>

            <div>
              <label style={labelStyle}>Business Type</label>

              <select
                name="businessType"
                value={profile.businessType}
                onChange={handleChange}
                disabled={!editMode}
                style={inputStyle}
              >
                <option>Dessert Shop</option>
                <option>Home Bakery</option>
                <option>Cake Shop</option>
                <option>Sweet Shop</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label style={labelStyle}>Business Address</label>

              <input
                name="address"
                value={profile.address}
                onChange={handleChange}
                disabled={!editMode}
                style={inputStyle}
                required
              />
            </div>
          </div>

          <label style={labelStyle}>Shop Description</label>

          <textarea
            name="description"
            value={profile.description}
            onChange={handleChange}
            disabled={!editMode}
            rows="4"
            style={{
              ...inputStyle,
              resize: "vertical",
            }}
          />

          {editMode && (
            <div style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
            }}>
              <button type="submit" style={buttonStyle}>
                💾 Save Changes
              </button>

              <button
                type="button"
                onClick={() => setEditMode(false)}
                style={{
                  ...buttonStyle,
                  backgroundColor: "#EEEEEE",
                  color: "#555",
                }}
              >
                Cancel
              </button>
            </div>
          )}
        </form>
      </div>

      {/* Account Settings */}
      <div style={cardStyle}>
        <h3 style={{ color: "#C94F72", marginTop: 0 }}>
          Account Settings ⚙️
        </h3>

        {[
          {
            title: "Account Status",
            value: "Active",
            icon: "✅",
          },
          {
            title: "Vendor Role",
            value: "Seller / Vendor",
            icon: "👤",
          },
          {
            title: "Platform",
            value: "DESERTO Marketplace",
            icon: "🍰",
          },
        ].map((item, index) => (
          <div key={index} style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "15px 0",
            borderBottom: "1px solid #F5E1E7",
            gap: "10px",
          }}>
            <span style={{ color: "#555" }}>
              {item.icon} {item.title}
            </span>

            <b style={{ color: "#C94F72" }}>
              {item.value}
            </b>
          </div>
        ))}
      </div>

      <div style={{
        backgroundColor: "#F8C8D4",
        padding: "15px 20px",
        borderRadius: "12px",
        color: "#8D3D58",
        fontSize: "13px",
      }}>
        💡 Keep your business information updated so customers can contact
        your shop easily.
      </div>

    </div>
  );
}

const buttonStyle = {
  backgroundColor: "#E989A8",
  color: "white",
  border: "none",
  padding: "11px 18px",
  borderRadius: "9px",
  cursor: "pointer",
  fontWeight: "bold",
};

export default VendorProfile;