import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    users: 0,
    products: 0,
    orders: 0,
    revenue: 0,
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await API.get("/admin/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStats(data);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load dashboard");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Admin Logout Successful");

    navigate("/admin-login");
  };

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "40px auto",
        padding: "20px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "40px",
        }}
      >
        Admin Dashboard
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
        }}
      >
        <div
          style={{
            background: "#dbeafe",
            padding: "20px",
            borderRadius: "10px",
            textAlign: "center",
          }}
        >
          <h2>{stats.products}</h2>
          <p>Total Products</p>
        </div>

        <div
          style={{
            background: "#dcfce7",
            padding: "20px",
            borderRadius: "10px",
            textAlign: "center",
          }}
        >
          <h2>{stats.orders}</h2>
          <p>Total Orders</p>
        </div>

        <div
          style={{
            background: "#fef3c7",
            padding: "20px",
            borderRadius: "10px",
            textAlign: "center",
          }}
        >
          <h2>{stats.users}</h2>
          <p>Total Users</p>
        </div>

        <div
          style={{
            background: "#fee2e2",
            padding: "20px",
            borderRadius: "10px",
            textAlign: "center",
          }}
        >
          <h2>₹ {stats.revenue}</h2>
          <p>Total Revenue</p>
        </div>
      </div>

      <div
        style={{
          marginTop: "40px",
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "15px",
        }}
      >
        <Link to="/add-product">
          <button>Add Product</button>
        </Link>

        <Link to="/view-products">
          <button>View Products</button>
        </Link>

        <Link to="/admin-orders">
          <button>View Orders</button>
        </Link>

        <Link to="/users">
          <button>View Users</button>
        </Link>

        <Link to="/revenue">
          <button>Revenue Report</button>
        </Link>

        <button
          onClick={logout}
          style={{
            background: "red",
            color: "white",
            border: "none",
            padding: "10px 20px",
            cursor: "pointer",
            borderRadius: "5px",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default AdminDashboard;