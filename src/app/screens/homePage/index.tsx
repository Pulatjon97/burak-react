import React, { useEffect } from "react"; // Brings a module or named value into this file so the code can use it.
import Statistics from "./Statistics"; // Brings a module or named value into this file so the code can use it.
import PopularDishes from "./PopularDishes"; // Brings a module or named value into this file so the code can use it.
import NewDishes from "./NewDishes"; // Brings a module or named value into this file so the code can use it.
import Advertisement from "./Advertisement"; // Brings a module or named value into this file so the code can use it.
import ActiveUsers from "./ActiveUsers"; // Brings a module or named value into this file so the code can use it.
import Events from "./Events"; // Brings a module or named value into this file so the code can use it.


import { useDispatch } from "react-redux"; // Brings a module or named value into this file so the code can use it.
import { Dispatch } from "@reduxjs/toolkit"; // Brings a module or named value into this file so the code can use it.
import { setPopularDishes, setNewDishes, setTopUsers } from "./slice"; // Brings a module or named value into this file so the code can use it.
import { Product } from "../../../lib/types/product"; // Brings a module or named value into this file so the code can use it.
import ProductService from "../../services/ProductService"; // Brings a module or named value into this file so the code can use it.
import { ProductCollection } from "../../../lib/enums/product.enum"; // Brings a module or named value into this file so the code can use it.
import { Member } from "../../../lib/types/member"; // Brings a module or named value into this file so the code can use it.
import MemberService from "../../services/MemberService"; // Brings a module or named value into this file so the code can use it.



/** REDUX SLICE & SELECTOR */
// Convert Redux dispatch into named functions that accept typed API results.
const actionDispatch = (dispatch: Dispatch) => ({ // Creates action dispatch so the next steps can use this value.
  setPopularDishes: (data: Product[]) => dispatch(setPopularDishes(data)), // Sends an action to Redux to update shared state.
  setNewDishes: (data: Product[]) => dispatch(setNewDishes(data)), // Sends an action to Redux to update shared state.
  setTopUsers: (data: Member[]) => dispatch(setTopUsers(data)) // Sends an action to Redux to update shared state.
}); // Closes the current block and finishes the surrounding call.

export default function HomePage() { // Makes this the main value other files receive when they import this file.
  // Get the dispatch helpers used to save each backend response in Redux.
  const { setPopularDishes, setNewDishes, setTopUsers } = actionDispatch(useDispatch()); // Sets the value used by the following code.
  // Selectors: Store => Data
  console.log(process.env.REACT_APP_API_URL); // Writes a diagnostic message to the developer console.

 // STEP 4: When HomePage mounts, request the data used by the home-page sections.
 useEffect(() => { // Sets the value used by the following code.
  // ProductService centralizes the product API URL and Axios request.
  const product = new ProductService(); // Stores the selected product data.

  // STEP 4a: Ask for four DISH products, sorted by their view counts.
  product // Displays “product” as page text.
    .getProducts({ // Continues the current program step.
      page: 1, // Sets page to 1.
      limit: 4, // Sets limit to 4.
      order: "productViews", // Sets order to "productViews".
      productCollection: ProductCollection.DISH, // Stores the product category. Its value comes from ProductCollection.DISH.
    }) // Closes the current block and finishes the surrounding call.
    .then((data) => { // Runs the next step after this promise succeeds.
      // STEP 8: Save the returned array in Redux for PopularDishes.tsx.
      setPopularDishes(data); // Updates React state so the screen can redraw with the new value.
    }) // Closes the current block and finishes the surrounding call.
    .catch((err) => console.log(err)); // Runs the next step if this promise fails.

  // STEP 4b: Ask for the four newest products for the Fresh Menu section.
  product // Displays “product” as page text.
    .getProducts({ // Continues the current program step.
      page: 1, // Sets page to 1.
      limit: 4, // Sets limit to 4.
      order: "createdAt", // Sets order to "createdAt".
    }) // Closes the current block and finishes the surrounding call.
    // STEP 8: Save the returned array in Redux for NewDishes.tsx.
    .then((data) => setNewDishes(data)) // Runs the next step after this promise succeeds.
    .catch((err) => console.log(err)); // Runs the next step if this promise fails.

  // STEP 4c: Create the service that retrieves the current top-user list.
  const member = new MemberService(); // Stores the member API helper.
  member // Displays “member” as page text.
    .getTopUsers() // Continues the current program step.
    // STEP 8: Save the returned member array for ActiveUsers.tsx.
    .then((data) => setTopUsers(data)) // Runs the next step after this promise succeeds.
    .catch((err) => console.log(err)); // Runs the next step if this promise fails.
// An empty dependency list means this fetch effect runs on mount (twice in React StrictMode development).
}, []); // Continues the current program step.
  // Render the page sections; data-driven cards read their arrays from Redux.
  return ( // Sends this value back to the function caller.
    <div /* Groups page content. */ className={"homepage"} /* Applies the CSS class used to style this element. */>
      <Statistics /* Creates statistics for this part of the page. */ />
      <PopularDishes /* Creates popular dishes for this part of the page. */ />
      <NewDishes /* Creates new dishes for this part of the page. */ />
      <div /* Groups page content. */ className="advertisement-gap" /* Applies the CSS class used to style this element. */ aria-hidden="true" /* Sets aria hidden for this component. */ />
      <Advertisement /* Creates advertisement for this part of the page. */ />
      <ActiveUsers /* Creates active users for this part of the page. */ />
      <Events /* Creates events for this part of the page. */ />
    </div /* Closes div after its child content. */>
  ); // Closes the current expression or group.
} // Closes the current function, condition, or object.
