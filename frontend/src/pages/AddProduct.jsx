import { useState } from "react";
import API from "../api";

function AddProduct() {

  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    category: "",
    stock: "",
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const token = localStorage.getItem("token");

      const res = await API.post(
        "/products",
        product,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data.message);

      setProduct({
        name: "",
        description: "",
        price: "",
        image: "",
        category: "",
        stock: "",
      });

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Failed To Add Product"
      );

    }

  };

  return (
    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2 className="text-center mb-4">
          Add Product
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            className="form-control mb-3"
            name="name"
            placeholder="Product Name"
            value={product.name}
            onChange={handleChange}
            required
          />

          <textarea
            className="form-control mb-3"
            name="description"
            placeholder="Description"
            value={product.description}
            onChange={handleChange}
            required
          />

          <input
            className="form-control mb-3"
            type="number"
            name="price"
            placeholder="Price"
            value={product.price}
            onChange={handleChange}
            required
          />

          <input
            className="form-control mb-3"
            name="image"
            placeholder="Image URL"
            value={product.image}
            onChange={handleChange}
            required
          />

          <input
            className="form-control mb-3"
            name="category"
            placeholder="Category"
            value={product.category}
            onChange={handleChange}
            required
          />

          <input
            className="form-control mb-3"
            type="number"
            name="stock"
            placeholder="Stock"
            value={product.stock}
            onChange={handleChange}
            required
          />

          <button
            className="btn btn-primary w-100"
            type="submit"
          >
            Add Product
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddProduct;