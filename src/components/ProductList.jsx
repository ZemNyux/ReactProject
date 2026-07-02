import { ShoppingCart } from "lucide-react";

export function ProductListItem({ product, onAdd }) {
  return (
    <article className="product-card">
      <span className="tag">{product.kind}</span>
      <h3>{product.getLabel ? product.getLabel() : product.name}</h3>
      <p>{product.description}</p>
      <div className="product-actions">
        <strong>${product.price}</strong>
        <button onClick={() => onAdd(product)} aria-label={`Add ${product.name}`}>
          <ShoppingCart size={18} /> Add
        </button>
      </div>
    </article>
  );
}

export function ProductList({ data, onAdd }) {
  return (
    <div className="product-grid">
      {data.map((product) => (
        <ProductListItem key={product.id} product={product} onAdd={onAdd} />
      ))}
    </div>
  );
}
