import { useForm } from "react-hook-form";
import { apiFetch } from "../api/mockServer";
import { useCart } from "../state/contexts";
import { Order } from "../models/storeModels";

export function Checkout() {
  const { cart, dispatch } = useCart();
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm({ defaultValues: { country: "US", agree: false } });

  async function onSubmit(values) {
    const order = new Order(values, cart.items);
    const result = await apiFetch("/orders", { method: "POST", body: JSON.stringify(order) });
    localStorage.setItem("lastOrder", JSON.stringify(result));
    dispatch({ type: "clear" });
    reset();
    alert(`Order ${result.id} created`);
  }

  return (
    <section className="section form-section">
      <h1>Checkout</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input placeholder="Name" {...register("name", { required: "Name required" })} />
        {errors.name && <small>{errors.name.message}</small>}
        <input placeholder="Email" {...register("email", { required: "Email required", pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email" } })} />
        {errors.email && <small>{errors.email.message}</small>}
        <input placeholder="Phone" {...register("phone", { required: "Phone required", pattern: { value: /^[+\d\s()-]{7,}$/, message: "Invalid phone" } })} />
        {errors.phone && <small>{errors.phone.message}</small>}
        <select {...register("country")}><option value="US">United States</option><option value="UA">Ukraine</option><option value="EU">Europe</option></select>
        <label className="check"><input type="checkbox" {...register("agree", { required: true })} /> I agree to demo store rules</label>
        <button disabled={isSubmitting || !cart.items.length}>{isSubmitting ? "Sending..." : "POST order"}</button>
      </form>
    </section>
  );
}
