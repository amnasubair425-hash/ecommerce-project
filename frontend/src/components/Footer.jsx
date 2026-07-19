function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#1f2937",
        color: "white",
        padding: "40px 20px",
        marginTop: "50px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "auto",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "30px",
        }}
      >
        <div>
          <h2>E-Commerce</h2>
          <p>Your trusted online shopping destination.</p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <p>Home</p>
          <p>Products</p>
          <p>Cart</p>
          <p>Login</p>
        </div>

        <div>
          <h3>Customer Support</h3>
          <p>Email: support@ecommerce.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Kerala, India</p>
        </div>

        <div>
          <h3>Follow Us</h3>
          <p>Facebook</p>
          <p>Instagram</p>
          <p>Twitter</p>
          <p>LinkedIn</p>
        </div>
      </div>

      <hr style={{ margin: "25px 0", borderColor: "#555" }} />

      <p
        style={{
          textAlign: "center",
          margin: 0,
        }}
      >
        © 2026 E-Commerce Website | All Rights Reserved
      </p>
    </footer>
  );
}

export default Footer;