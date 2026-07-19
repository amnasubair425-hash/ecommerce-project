import { useEffect, useState } from "react";
import API from "../api";

function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await API.get("/admin/orders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOrders(data);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load orders");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");

      await API.put(
        `/admin/orders/${id}`,
        { orderStatus: status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Order status updated successfully");
      fetchOrders();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update order status");
    }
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
          marginBottom: "30px",
        }}
      >
        All Orders
      </h1>

      <table
        border="1"
        cellPadding="10"
        cellSpacing="0"
        width="100%"
        style={{
          borderCollapse: "collapse",
          textAlign: "center",
        }}
      >
        <thead
          style={{
            background: "#f5f5f5",
          }}
        >
          <tr>
            <th>No</th>
            <th>Customer</th>
            <th>Email</th>
            <th>Products</th>
            <th>Total</th>
            <th>Payment</th>
            <th>Status</th>
            <th>Update</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order, index) => (
            <tr key={order._id}>
              <td>{index + 1}</td>

              <td>{order.user?.name}</td>

              <td>{order.user?.email}</td>

              <td>
                {order.products.map((item) => (
                  <div key={item.product?._id}>
                    {item.product?.name} × {item.quantity}
                  </div>
                ))}
              </td>

              <td>₹ {order.totalAmount}</td>

              <td>{order.paymentMethod}</td>

              <td>
                <select
                  value={order.orderStatus}
                  style={{
                    padding: "6px",
                    borderRadius: "5px",
                  }}
                  onChange={(e) => {
                    const updatedOrders = [...orders];
                    updatedOrders[index].orderStatus = e.target.value;
                    setOrders(updatedOrders);
                  }}
                >
                  <option value="Pending">Pending</option>
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </td>

              <td>
                <button
                  style={{
                    background: "green",
                    color: "white",
                    border: "none",
                    padding: "8px 15px",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                  onClick={() =>
                    updateStatus(order._id, order.orderStatus)
                  }
                >
                  Update
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminOrders;