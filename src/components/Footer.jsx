function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-logo">
          Omni<span className="logo-accent">Store</span>
        </p>
        <p className="footer-text">
          A modern e-commerce store built with React — product grid, cart,
          live data, routing and checkout, one week at a time.
        </p>
        <p className="footer-copy">
          © {new Date().getFullYear()} OmniStore. Built by Outman Elbouhali.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
