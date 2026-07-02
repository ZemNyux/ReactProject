import { useEffect, useReducer, useState } from "react";
import { useProducts } from "../hooks/useProducts";

function adminReducer(state, action) {
  switch (action.type) {
    case "create":
      return [...state, { ...action.payload, id: crypto.randomUUID(), price: Number(action.payload.price) }];
    case "update":
      return state.map((product) => product.id === action.payload.id ? { ...product, ...action.payload } : product);
    case "delete":
      return state.filter((product) => product.id !== action.id);
    case "seed":
      return action.payload;
    default:
      return state;
  }
}

export function Admin() {
  const { data = [] } = useProducts();
  const [items, dispatch] = useReducer(adminReducer, []);
  const [form, setForm] = useState({ name: "", price: 10, categoryId: "apparel", description: "" });
  const [user, setUser] = useState({ name: "", email: "" });

  useEffect(() => {
    if (!items.length && data.length) dispatch({ type: "seed", payload: data });
  }, [data, items.length]);

  return (
    <section className="section admin">
      <h1>Admin panel</h1>
      <div className="admin-grid">
        <form onSubmit={(event) => { event.preventDefault(); dispatch({ type: "create", payload: form }); }}>
          <h2>CRUD product</h2>
          <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Product name" required />
          <input value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} placeholder="Price" type="number" />
          <select value={form.categoryId} onChange={(event) => setForm({ ...form, categoryId: event.target.value })}><option value="apparel">apparel</option><option value="music">music</option><option value="accessories">accessories</option></select>
          <textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="Description" />
          <button>Create product</button>
        </form>
        <form onSubmit={(event) => { event.preventDefault(); alert(`Registered ${user.name} with demo JWT`); }}>
          <h2>User registration</h2>
          <input value={user.name} onChange={(event) => setUser({ ...user, name: event.target.value })} placeholder="User name" required />
          <input value={user.email} onChange={(event) => setUser({ ...user, email: event.target.value })} placeholder="Email" required />
          <button>Register</button>
        </form>
      </div>
      <div className="admin-list">
        {items.map((product) => (
          <article key={product.id}>
            <strong>{product.name}</strong><span>${product.price}</span>
            <button onClick={() => dispatch({ type: "update", payload: { id: product.id, price: Number(product.price) + 1 } })}>+ $1</button>
            <button onClick={() => dispatch({ type: "delete", id: product.id })}>Delete</button>
          </article>
        ))}
      </div>
    </section>
  );
}
