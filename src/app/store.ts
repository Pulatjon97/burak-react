import { configureStore, ThunkAction, Action } from '@reduxjs/toolkit'; // Brings a module or named value into this file so the code can use it.
import HomePageReducer from './screens/homePage/slice'; // Brings a module or named value into this file so the code can use it.
import ProductsPageReducer from './screens/productsPage/slice'; // Brings a module or named value into this file so the code can use it.
import reduxLogger from 'redux-logger'; // Brings a module or named value into this file so the code can use it.

// STEP 8: Build the app-wide Redux store from the home-page reducer.
export const store = configureStore({ // Creates store so the next steps can use this value.
  //@ts-ignore
  // Log each dispatched action and the state change in the browser console.
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(reduxLogger), // Sets middleware to (getDefaultMiddleware) => getDefaultMiddle.
  // State is available to selectors at state.homePage.
  reducer: { // Opens the nested reducer settings.
    homePage: HomePageReducer, // Sets home page to HomePageReducer.
    productsPage: ProductsPageReducer, // Sets products page to ProductsPageReducer.
  }, // Closes the current function, condition, or object.
}); // Closes the current block and finishes the surrounding call.

export type AppDispatch = typeof store.dispatch; // Defines app dispatch, a named data shape or group of allowed values.
// Infer the complete Redux state type from the configured reducers.
export type RootState = ReturnType<typeof store.getState>; // Defines root state, a named data shape or group of allowed values.
export type AppThunk<ReturnType = void> = ThunkAction< // Defines app thunk, a named data shape or group of allowed values.
  ReturnType, // Displays “ReturnType,” as page text.
  RootState, // Displays “RootState,” as page text.
  unknown, // Displays “unknown,” as page text.
  Action<string> // Continues the current program step.
>; // Continues the current program step.
