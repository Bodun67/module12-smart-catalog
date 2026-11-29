import type { Product } from "../types/product";

interface ProductCardProps {
  product: Product;
}

const money = new Intl.NumberFormat("uk-UA");

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className={`product-visual visual-${product.id}`} aria-hidden="true">
        <span>{product.symbol}</span>
        <small>SMART / 0{product.id}</small>
        {product.previousPrice && product.previousPrice > product.price && (
          <b className="sale-badge">АКЦІЯ</b>
        )}
      </div>
      <div className="product-info">
        <div className="product-meta">
          <span className="category-label">{product.category}</span>
          <span className={product.inStock ? "stock-label in-stock" : "stock-label out-stock"}>
            <i />{product.inStock ? "Є в наявності" : "Немає"}
          </span>
        </div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-bottom">
          <div className="price-group">
            <strong>{money.format(product.price)} <small>₴</small></strong>
            {product.previousPrice && product.previousPrice > product.price && (
              <del>{money.format(product.previousPrice)} ₴</del>
            )}
          </div>
          <button type="button" className="card-action" aria-label={`Дізнатися про ${product.name}`}>↗</button>
        </div>
      </div>
    </article>
  );
}
