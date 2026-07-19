import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProduct();
  }, []);

  const loadProduct = async () => {
    try {
      const res = await API.get(`/products/${id}`);
      setProduct(res.data);
    } catch (error) {
      console.log(error);
      alert("Product Not Found");
    } finally {
      setLoading(false);
    }
  };

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find((item) => item._id === product._id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        ...product,
        quantity: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product Added To Cart");
  };

  const buyNow = () => {
    addToCart();
    window.location.href = "/cart";
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <h3>Loading...</h3>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mt-5 text-center">
        <h2>Product Not Found</h2>

        <Link to="/products" className="btn btn-primary mt-3">
          Back To Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container mt-5">

      <div className="row">

        <div className="col-md-6">

          <img
            src={product.image}
            alt={product.name}
            className="img-fluid rounded shadow"
          />

        </div>

        <div className="col-md-6">

          <h2>{product.name}</h2>

          <h3 className="text-success">
            ₹ {product.price}
          </h3>

          <p>{product.description}</p>

          <p>
            <strong>Category :</strong> {product.category}
          </p>

          <p>
            <strong>Stock :</strong> {product.stock}
          </p>

          <div className="mt-4">

            <button
              className="btn btn-success me-3"
              onClick={addToCart}
            >
              Add To Cart
            </button>

            <button
              className="btn btn-warning"
              onClick={buyNow}
            >
              Buy Now
            </button>

          </div>

          <br />

          <Link
            to="/products"
            className="btn btn-primary"
          >
            Back To Products
          </Link>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;