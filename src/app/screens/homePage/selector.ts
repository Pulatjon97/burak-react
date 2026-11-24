import { createSelector } from "reselect"; // Brings a module or named value into this file so the code can use it.
import { AppRootState } from "../../../lib/types/screen"; // Brings a module or named value into this file so the code can use it.
import HomePage from "."; // Brings a module or named value into this file so the code can use it.

const selectHomePage = (state: AppRootState) => state.homePage; // Creates select home page so the next steps can use this value.

// STEP 9: Select the stored popular products for PopularDishes.tsx.
export const retrievePopularDishes = createSelector( // Creates retrieve popular dishes so the next steps can use this value.
  selectHomePage, // Displays “selectHomePage,” as page text.
  (HomePage) => HomePage.popularDishes, // Sets the value used by the following code.
); // Closes the current expression or group.

// Select the stored newest products for NewDishes.tsx.
export const retrieveNewDishes = createSelector( // Creates retrieve new dishes so the next steps can use this value.
  selectHomePage, // Displays “selectHomePage,” as page text.
  (HomePage) => HomePage.newDishes, // Sets the value used by the following code.
); // Closes the current expression or group.

// Select the stored ranked members for ActiveUsers.tsx.
export const retrieveTopUsers = createSelector( // Creates retrieve top users so the next steps can use this value.
  selectHomePage, // Displays “selectHomePage,” as page text.
  (HomePage) => HomePage.topUsers, // Sets the value used by the following code.
); // Closes the current expression or group.
