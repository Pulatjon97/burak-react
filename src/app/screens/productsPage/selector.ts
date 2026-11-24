import { createSelector } from "@reduxjs/toolkit"; // Brings a module or named value into this file so the code can use it.
import { AppRootState } from "../../../lib/types/screen"; // Brings a module or named value into this file so the code can use it.

const selectProductsPage = (state: AppRootState) => state.productsPage; // Creates select products page so the next steps can use this value.

export const retrieveRestaurant = createSelector( // Creates retrieve restaurant so the next steps can use this value.
  selectProductsPage, // Displays “selectProductsPage,” as page text.
  (ProductsPage) => ProductsPage.restaurant, // Sets the value used by the following code.
); // Closes the current expression or group.
export const retrieveChosenProduct = createSelector( // Creates retrieve chosen product so the next steps can use this value.
  selectProductsPage, // Displays “selectProductsPage,” as page text.
  (ProductsPage) => ProductsPage.chosenProduct, // Sets the value used by the following code.
); // Closes the current expression or group.
export const retrieveProducts = createSelector( // Creates retrieve products so the next steps can use this value.
  selectProductsPage, // Displays “selectProductsPage,” as page text.
  (ProductsPage) => ProductsPage.products, // Sets the value used by the following code.
); // Closes the current expression or group.
