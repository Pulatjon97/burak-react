import { createSlice } from "@reduxjs/toolkit"; // Brings a module or named value into this file so the code can use it.
import { HomePageState } from "../../../lib/types/screen"; // Brings a module or named value into this file so the code can use it.

// STEP 8: Start with empty lists; HomePage fills them after API responses arrive.
const initialState: HomePageState = { // Creates initial state so the next steps can use this value.
  popularDishes: [], // Sets popular dishes to [].
  newDishes: [], // Sets new dishes to [].
  topUsers: [], // Sets top users to [].
}; // Closes the current function, condition, or object.

const homePageSlice = createSlice({ // Creates home page slice so the next steps can use this value.
  // The slice name becomes part of Redux action names, e.g. homePage/setNewDishes.
  name: "homePage", // Stores the name shown to the user. Its value comes from "homePage".
  initialState, // Displays “initialState,” as page text.
  reducers: { // Opens the nested reducers settings.
    // Store the most-viewed dish array returned by the backend.
    setPopularDishes: (state, action) => { // Sets set popular dishes to (state, action) => {.
      state.popularDishes = action.payload; // Sets the value used by the following code.
    }, // Closes the current function, condition, or object.
    // Store the newest-products array returned by the backend.
    setNewDishes: (state, action) => { // Sets set new dishes to (state, action) => {.
      state.newDishes = action.payload; // Sets the value used by the following code.
    },   // Closes the current function, condition, or object.
    // Store the top-users array returned by the backend.
    setTopUsers: (state, action) => { // Sets set top users to (state, action) => {.
      state.topUsers = action.payload; // Sets the value used by the following code.
    }, // Closes the current function, condition, or object.
  }, // Closes the current function, condition, or object.
}); // Closes the current block and finishes the surrounding call.

export const { setPopularDishes, setNewDishes, setTopUsers } = // Sets the value used by the following code.
  homePageSlice.actions; // Continues the current program step.

// Register this reducer under the homePage key in store.ts.
  const HomePageReducer = homePageSlice.reducer; // Creates home page reducer so the next steps can use this value.
  export default HomePageReducer; // Makes this the main value other files receive when they import this file.
