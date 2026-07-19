import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      {/* Hero Section */}

      <div
        className="container-fluid text-white"
        style={{
          background: "linear-gradient(to right,#0d6efd,#6610f2)",
          padding: "80px 0",
        }}
      >
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6">

              <h1
                style={{
                  fontSize: "55px",
                  fontWeight: "bold",
                }}
              >
                Welcome to
                <br />
                E-Commerce Store
              </h1>

              <p
                style={{
                  fontSize: "20px",
                  marginTop: "20px",
                }}
              >
                Buy Mobiles, Laptops, Accessories &
                Premium Electronics at Amazing Prices.
              </p>

              <div className="mt-4">

                <Link to="/products">
                  <button className="btn btn-warning btn-lg me-3">
                    Shop Now
                  </button>
                </Link>

                <Link to="/register">
                  <button className="btn btn-light btn-lg">
                    Register
                  </button>
                </Link>

              </div>

            </div>

            <div className="col-lg-6 text-center">

              <img
                src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=900"
                alt="Shopping"
                className="img-fluid rounded shadow"
              />

            </div>

          </div>
        </div>
      </div>

      {/* Search */}

      <div className="container mt-5">

        <div className="row justify-content-center">

          <div className="col-md-8">

            <div className="input-group input-group-lg">

              <input
                type="text"
                className="form-control"
                placeholder="Search Products..."
              />

              <button className="btn btn-primary">
                Search
              </button>

            </div>

          </div>

        </div>

      </div>

    </>
  );
}

export default Home;