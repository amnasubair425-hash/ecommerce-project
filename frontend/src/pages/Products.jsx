import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <h3>Loading Products...</h3>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Our Products</h2>

      <div className="row">
        {products.map((product) => (
          <div className="col-md-4 mb-4" key={product._id}>
            <div className="card shadow h-100">

              <img
                src={product.image}
                className="card-img-top"
                alt={product.name}
                style={{
                  height: "250px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body">

                <h5>{product.name}</h5>

                <p>{product.description}</p>

                <h4 className="text-success">
                  ₹{product.price}
                </h4>

                <p>
                  <strong>Category :</strong> {product.category}
                </p>

                <p>
                  <strong>Stock :</strong> {product.stock}
                </p>

                <Link
                  to={`/product/${product._id}`}
                  className="btn btn-primary w-100"
                >
                  View Details
                </Link>

              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;