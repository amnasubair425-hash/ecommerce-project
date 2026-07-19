import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const navigate = useNavigate();

  const [cartCount, setCartCount] = useState(0);
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadData();

    window.addEventListener("storage", loadData);

    return () => {
      window.removeEventListener("storage", loadData);
    };
  }, []);

  const loadData = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const loggedUser = JSON.parse(localStorage.getItem("user"));

    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);

    setCartCount(totalQty);
    setUser(loggedUser);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Logout Successful");

    navigate("/login");

    window.location.reload();
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#60a5fa",
        padding: "15px 30px",
      }}
    >
      <h2 style={{ color: "white" }}>E-Commerce</h2>

      <div
        style={{
          display: "flex",
          gap: "12px",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <Link className="btn btn-primary" to="/">
          Home
        </Link>

        <Link className="btn btn-primary" to="/products">
          Products
        </Link>

        <Link className="btn btn-primary" to="/cart">
          Cart ({cartCount})
        </Link>

        {user ? (
          <>
            <span
              style={{
                color: "white",
                fontWeight: "bold",
              }}
            >
              Hi, {user.name}
            </span>

            <Link className="btn btn-success" to="/orders">
              Orders
            </Link>

            <button
              className="btn btn-danger"
              onClick={logout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="btn btn-primary" to="/login">
              Login
            </Link>

            <Link className="btn btn-success" to="/register">
              Register
            </Link>
          </>
        )}

        <Link className="btn btn-dark" to="/admin-login">
          Admin
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;