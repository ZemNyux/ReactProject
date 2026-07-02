import { categories, products } from "../data/catalog";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function apiFetch(path, options = {}) {
  try {
    await wait(450);
    const response = await fetch(`data:application/json,${encodeURIComponent(JSON.stringify({ ok: true }))}`);
    if (!response.ok) throw new Error("Network failed");

    if (path === "/products") return [...products];
    if (path === "/categories") return [...categories];
    if (path === "/orders" && options.method === "POST") {
      return { ok: true, id: crypto.randomUUID(), payload: JSON.parse(options.body) };
    }
    throw new Error(`Unknown endpoint: ${path}`);
  } catch (error) {
    throw new Error(error.message || "Server unavailable");
  } finally {
    console.info("mock api finished", path);
  }
}
