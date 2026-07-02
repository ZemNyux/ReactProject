import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../api/mockServer";
import { db } from "../db/cache";

export function useProducts() {
  const query = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const products = await apiFetch("/products");
      await db.products.bulkPut(products.map((product) => ({ ...product })));
      return products;
    },
  });

  useEffect(() => {
    let alive = true;
    if (query.isError) {
      db.products.toArray().then((cached) => {
        if (alive && cached.length) console.info("cached products available", cached.length);
      });
    }
    return () => {
      alive = false;
    };
  }, [query.isError]);

  return query;
}
