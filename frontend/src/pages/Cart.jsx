import { useEffect, useState } from "react";
import API from "../api";

function Cart() {
  const [cart, setCart] = useState([]);
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash On Delivery");

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(items);
  }, []);

  const removeItem = (id) => {
    const updated = cart.filter((item) => item._id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const placeOrder = async () => {
    if (cart.length === 0) {
      alert("Cart is Empty");
      return;
    }

    if (!address) {
      alert("Enter Shipping Address");
      return;
    }

    const token = localStorage.getItem("token");

    try {
      const orderData = {
        products: cart.map((item) => ({
          product: item._id,
          quantity: item.quantity,
        })),
        totalAmount,
        shippingAddress: address,
        paymentMethod,
      };

      const res = await API.post("/orders", orderData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert(res.data.message);

      localStorage.removeItem("cart");

      setCart([]);
      setAddress("");

    } catch (err) {
      alert(err.response?.data?.message || "Order Failed");
    }
  };

  return (
    <div className="container mt-5">

      <h2 className="mb-4">Shopping Cart</h2>

      {cart.length === 0 ? (
        <h4>Your Cart is Empty</h4>
      ) : (
        <>
          {cart.map((item) => (
            <div className="card mb-3" key={item._id}>
              <div className="card-body">

                <div className="row align-items-center">

                  <div className="col-md-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="img-fluid"
                    />
                  </div>

                  <div className="col-md-4">
                    <h5>{item.name}</h5>
                    <p>₹ {item.price}</p>
                  </div>

                  <div className="col-md-2">
                    Qty : {item.quantity}
                  </div>

                  <div className="col-md-2">
                    ₹ {item.price * item.quantity}
                  </div>

                  <div className="col-md-2">
                    <button
                      className="btn btn-danger"
                      onClick={() => removeItem(item._id)}
                    >
                      Remove
                    </button>
                  </div>

                </div>

              </div>
            </div>
          ))}

          <div className="card mt-4">

            <div className="card-body">

              <h4>Total : ₹ {totalAmount}</h4>

              <textarea
                className="form-control mt-3"
                rows="3"
                placeholder="Shipping Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />

              <select
                className="form-control mt-3"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option>Cash On Delivery</option>
                <option>UPI</option>
                <option>Credit Card</option>
                <option>Debit Card</option>
              </select>

              <button
                className="btn btn-success mt-4 w-100"
                onClick={placeOrder}
              >
                Place Order
              </button>

            </div>

          </div>
        </>
      )}

    </div>
  );
}

export default Cart;