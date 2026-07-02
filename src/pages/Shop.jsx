import { useEffect, useMemo, useRef, useState } from "react";
import { categories } from "../data/catalog";
import { ProductList } from "../components/ProductList";
import { useCart, useCategory } from "../state/contexts";
import { useProducts } from "../hooks/useProducts";

export function Shop() {
  const { data = [], isLoading, isError, error } = useProducts();
  const { dispatch } = useCart();
  const { currentCategory, setCurrentCategory } = useCategory();
  const [visible, setVisible] = useState(6);
  const sentinelRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible((value) => Math.min(value + 3, data.length));
    });
    if (sentinelRef.current) observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [data.length]);

  const filtered = useMemo(() => {
    const list = currentCategory === "all" ? data : data.filter((product) => product.categoryId === currentCategory);
    return list.slice(0, visible);
  }, [currentCategory, data, visible]);

  return (
    <section className="section">
      <h1 className="uppercase">Merch catalog</h1>
      <div className="filters">
        <button className={currentCategory === "all" ? "active" : ""} onClick={() => setCurrentCategory("all")}>All</button>
        {categories.map((category) => (
          <button key={category.id} className={currentCategory === category.id ? "active" : ""} onClick={() => setCurrentCategory(category.id)}>{category.name}</button>
        ))}
      </div>
      {isLoading && <p className="loader">Loading products from REST mock...</p>}
      {isError && <p className="error">Error: {error.message}</p>}
      <ProductList data={filtered} onAdd={(product) => dispatch({ type: "add", product })} />
      <div ref={sentinelRef} className="sentinel">scroll for more</div>
    </section>
  );
}
