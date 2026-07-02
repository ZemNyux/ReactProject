import { Link } from "react-router-dom";
import { useCart } from "../state/contexts";

export function CartPage() {
  const { cart, dispatch } = useCart();

  return (
    <section className="section">
      <h1>Cart</h1>
      {cart.items.length === 0 ? <p>Your cart is empty.</p> : cart.items.map((item) => (
        <article className="cart-row" key={item.id}>
          <div><strong>{item.name}</strong><small>${item.price}</small></div>
          <input type="number" min="1" value={item.quantity} onChange={(event) => dispatch({ type: "quantity", id: item.id, quantity: Number(event.target.value) })} />
          <button onClick={() => dispatch({ type: "remove", id: item.id })}>Remove</button>
        </article>
      ))}
      <h2>Total: ${cart.total()}</h2>
      <Link className="button-link" to="/checkout">Checkout</Link>
    </section>
  );
}
