export default function ProductCard({ product }) {
  const discount = product.original_price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : 0;

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image_url} alt={product.name} className="product-image" />
        {discount > 0 && (
          <span className="discount-badge">-{discount}%</span>
        )}
      </div>
      <div className="product-info">
        <span className="product-brand">{product.brand}</span>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-rating">
          <span className="stars">{'★'.repeat(Math.floor(product.rating || 0))}</span>
          <span className="rating-value">{product.rating}</span>
        </div>
        <div className="price-container">
          {product.original_price && (
            <span className="original-price">
              R$ {product.original_price.toFixed(2)}
            </span>
          )}
          <span className="current-price">
            R$ {product.price.toFixed(2)}
          </span>
        </div>
        <span className="store-name">{product.store}</span>
      </div>
    </div>
  );
}
