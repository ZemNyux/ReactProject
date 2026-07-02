import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { ProductList } from "./ProductList";
import { Product } from "../models/storeModels";

test("renders product list items from data", () => {
  render(<ProductList data={[new Product("1", "Logo tee", 38, "apparel", "Black tee")]} onAdd={() => {}} />);
  expect(screen.getByText(/Logo tee/i)).toBeInTheDocument();
});
