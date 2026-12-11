import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, test } from "vitest";
import { PRODUCTS } from "../data/products";
import { ProductsProvider } from "../store/ProductsProvider";
import { StoreProvider } from "../store/StoreProvider";
import { Shop } from "./Shop";

afterEach(() => localStorage.clear());

test("shows only the category from the URL", async () => {
  render(
    <MemoryRouter initialEntries={["/?cat=jeans"]}>
      <StoreProvider>
        <ProductsProvider>
          <Shop />
        </ProductsProvider>
      </StoreProvider>
    </MemoryRouter>,
  );

  const cards = await screen.findAllByRole("article");
  const names = cards.map((card) => card.querySelector("h3")?.textContent);
  const jeans = PRODUCTS.filter((product) => product.category === "jeans");

  expect(names.sort()).toEqual(jeans.map((product) => product.name).sort());
});
