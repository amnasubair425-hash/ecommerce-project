import { useEffect, useState } from "react";
import API from "../api";

function Revenue() {
  const [revenue, setRevenue] = useState({
    totalOrders: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    loadRevenue();
  }, []);

  const loadRevenue = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await API.get("/admin/revenue", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setRevenue(data);
    } catch (error) {
      alert(
        error.response?.data?.message || "Failed to load revenue"
      );
    }
  };

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "50px auto",
        padding: "30px",
        textAlign: "center",
        border: "1px solid #ddd",
        borderRadius: "10px",
      }}
    >
      <h1>Revenue Report</h1>

      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          background: "#f8fafc",
          borderRadius: "10px",
        }}
      >
        <h2>Total Orders</h2>
        <h1>{revenue.totalOrders}</h1>
      </div>

      <div
        style={{
          marginTop: "20px",
          padding: "20px",
          background: "#ecfdf5",
          borderRadius: "10px",
        }}
      >
        <h2>Total Revenue</h2>
        <h1>₹ {revenue.totalRevenue}</h1>
      </div>
    </div>
  );
}

export default Revenue;
