import { createSlice } from "@reduxjs/toolkit"; // Brings a module or named value into this file so the code can use it.
import { ProductsPageState } from "../../../lib/types/screen"; // Brings a module or named value into this file so the code can use it.

const initialState: ProductsPageState = { // Creates initial state so the next steps can use this value.
  restaurant: null, // Sets restaurant to null.
  chosenProduct: null, // Sets chosen product to null.
  products: [], // Sets products to [].
}; // Closes the current function, condition, or object.

const productsPageSlice = createSlice({ // Creates products page slice so the next steps can use this value.
  name: "productsPage", // Stores the name shown to the user. Its value comes from "productsPage".
  initialState, // Displays “initialState,” as page text.
  reducers: { // Opens the nested reducers settings.
    setRestaurant: (state, action) => { // Sets set restaurant to (state, action) => {.
      state.restaurant = action.payload; // Sets the value used by the following code.
    }, // Closes the current function, condition, or object.
    setChosenProduct: (state, action) => { // Sets set chosen product to (state, action) => {.
      state.chosenProduct = action.payload; // Sets the value used by the following code.
    }, // Closes the current function, condition, or object.
    setProducts: (state, action) => { // Sets set products to (state, action) => {.
      state.products = action.payload; // Sets the value used by the following code.
    }, // Closes the current function, condition, or object.
  }, // Closes the current function, condition, or object.
}); // Closes the current block and finishes the surrounding call.

export const { setRestaurant,setChosenProduct,setProducts } = productsPageSlice.actions; // Sets the value used by the following code.

const ProductsPageReducer = productsPageSlice.reducer; // Creates products page reducer so the next steps can use this value.
export default ProductsPageReducer; // Makes this the main value other files receive when they import this file.