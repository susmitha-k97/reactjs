import "./FlipkartNavbar.css";

function FlipkartNavbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Flipkart</h2>

      <input
        className="search"
        type="text"
        placeholder="Search for products, brands and more"
      />

      <button className="login-btn">Login</button>
    </nav>
  );
}

export default FlipkartNavbar;
