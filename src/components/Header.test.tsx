import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, test } from "vitest";
import { ProductsProvider } from "../store/ProductsProvider";
import { StoreProvider } from "../store/StoreProvider";
import { Header } from "./Header";

afterEach(() => localStorage.clear());

test("closes the wishlist after opening a product from it", async () => {
  localStorage.setItem("fitfind:v1", JSON.stringify({ wishlist: ["p16"] }));
  render(
    <MemoryRouter>
      <StoreProvider>
        <ProductsProvider>
          <Header />
        </ProductsProvider>
      </StoreProvider>
    </MemoryRouter>,
  );

  const toggle = screen.getByRole("button", { name: /wishlist/ });
  fireEvent.click(toggle);
  expect(toggle.getAttribute("aria-expanded")).toBe("true");

  fireEvent.click(await screen.findByText("straight jeans"));

  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  expect(screen.queryByText("straight jeans")).toBeNull();
});
