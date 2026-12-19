function ProductCard({ product }) {
  const { title, price, category, image, onSale } = product;

  const formattedPrice = price.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img className="product-image" src={image} alt={title} loading="lazy" />
        {onSale && <span className="sale-badge">Sale</span>}
      </div>
      <div className="product-info">
        <p className="product-category">{category}</p>
        <h3 className="product-title">{title}</h3>
        <p className="product-price">{formattedPrice}</p>
      </div>
    </article>
  );
}

export default ProductCard;
