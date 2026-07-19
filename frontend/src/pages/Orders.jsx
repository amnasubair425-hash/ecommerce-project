import { useEffect, useState } from "react";
import API from "../api";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrders();
  }, []);

  const getOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/orders/myorders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOrders(res.data);
    } catch (error) {
      alert(error.response?.data?.message || "Failed To Load Orders");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <h2>Loading Orders...</h2>
      </div>
    );
  }

  return (
    <div className="container mt-5">

      <h2 className="mb-4">My Orders</h2>

      {orders.length === 0 ? (
        <h4>No Orders Found</h4>
      ) : (
        orders.map((order) => (
          <div className="card mb-4 shadow" key={order._id}>
            <div className="card-body">

              <h5>Order ID</h5>
              <p>{order._id}</p>

              <h5>Total Amount</h5>
              <p>₹ {order.totalAmount}</p>

              <h5>Status</h5>
              <span className="badge bg-primary">
                {order.orderStatus}
              </span>

              <hr />

              <h5>Shipping Address</h5>

              <p>{order.shippingAddress}</p>

              <hr />

              <h5>Payment Method</h5>

              <p>{order.paymentMethod}</p>

              <hr />

              <h5>Products</h5>

              {order.products.map((item) => (
                <div
                  className="d-flex justify-content-between border-bottom py-2"
                  key={item.product._id}
                >
                  <div>
                    <strong>{item.product.name}</strong>
                  </div>

                  <div>
                    Qty : {item.quantity}
                  </div>
                </div>
              ))}

            </div>
          </div>
        ))
      )}

    </div>
  );
}

export default Orders;