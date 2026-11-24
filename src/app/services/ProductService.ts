import axios from "axios"; // Brings a module or named value into this file so the code can use it.
import { serverApi } from "../../lib/config"; // Brings a module or named value into this file so the code can use it.
import { Product, ProductInquiry } from "../../lib/types/product"; // Brings a module or named value into this file so the code can use it.
import { Member } from "../../lib/types/member"; // Brings a module or named value into this file so the code can use it.

// STEP 5: Keep product API requests in one service instead of inside UI cards.
class ProductService { // Defines product service, a named data shape or group of allowed values.
  private readonly path: string; // Continues the current program step.
  constructor() { // Continues the current program step.
    // Start all product endpoint URLs from the shared backend base address.
    this.path = serverApi; // Sets the value used by the following code.
  } // Closes the current function, condition, or object.

  public async getProducts(input: ProductInquiry): Promise<Product[]> { // Defines the get products method for this service or class.
    try { // Begins code that might fail; the catch block handles an error.
      // Build the list endpoint with pagination and sort order from HomePage.
      let url = `${this.path}/product/all/?order=${input.order}&page=${input.page}&limit=${input.limit}`; // Stores the API endpoint URL.

      // Add an optional category filter, such as DISH for Popular Dishes.
      if (input.productCollection) // Checks this condition and enters the next block when it is true.
        url += `&productCollection=${input.productCollection}`; // Sets the value used by the following code.
      // Add optional search text when another caller requests it.
      if (input.search) url += `&search=${input.search}`; // Checks this condition and enters the next block when it is true.

      // Send the GET request; Axios places the backend JSON body in result.data.
      const result = await axios.get(url); // Stores the API response.
      console.log("getProducts:", result); // Writes a diagnostic message to the developer console.

      // Backend responds with a raw Product[] array, which the UI maps into cards.
      return result.data; // Sends this value back to the function caller.
    } catch (err) { // Continues the current program step.
      // Log the network/API failure and let HomePage's catch handler see it too.
      console.log("Error, getProduct: ", err); // Writes a diagnostic message to the developer console.
      throw err; // Stops this path and sends an error to the nearest catch block.
    } // Closes the current function, condition, or object.
  } // Closes the current function, condition, or object.

  public async getProduct(productId: string): Promise<Product> { // Defines the get product method for this service or class.
    try { // Begins code that might fail; the catch block handles an error.
      // Add the selected product ID to the API route so a refresh can reload details from the database.
      const url = `${this.path}/product/${productId}`; // Stores the API endpoint URL.
      // Include the browser session cookie so the backend can associate this view with a signed-in member.
      const result = await axios.get(url, { withCredentials: true }); // Stores the API response.
      // Log the full response while developing; Axios stores the JSON response body in result.data.
      console.log("getProduct:", result); // Writes a diagnostic message to the developer console.
      // Return the product body to the component, which saves it in Redux.
      return result.data; // Sends this value back to the function caller.
    } catch (err) { // Continues the current program step.
      // Log the network or server error before passing it back to the component's catch handler.
      console.log("Error, getProduct: ", err); // Writes a diagnostic message to the developer console.
      // Re-throw so the caller can decide how to display or handle the failure.
      throw err; // Stops this path and sends an error to the nearest catch block.
    } // Closes the current function, condition, or object.
  } // Closes the current function, condition, or object.

  public async getRestaurant(productId: string): Promise<Member> { // Defines the get restaurant method for this service or class.
    try { // Begins code that might fail; the catch block handles an error.
      // This endpoint returns the restaurant profile shown beside a product's details.
      const url = `${this.path}/product/restaurant`; // Stores the API endpoint URL.
      // Send the request with the browser session cookie, matching the detail request behavior.
      const result = await axios.get(url, { withCredentials: true }); // Stores the API response.
      // Keep the response visible in the developer console during development.
      console.log("getRestaurant:", result); // Writes a diagnostic message to the developer console.
      // Return the restaurant JSON body to the caller.
      return result.data; // Sends this value back to the function caller.
    } catch (err) { // Continues the current program step.
      // Record the failed profile request so it can be diagnosed.
      console.log("Error, getProduct: ", err); // Writes a diagnostic message to the developer console.
      // Let the component handle the rejected request as well.
      throw err; // Stops this path and sends an error to the nearest catch block.
    } // Closes the current function, condition, or object.
  } // Closes the current function, condition, or object.
} // Closes the current function, condition, or object.

export default ProductService; // Makes this the main value other files receive when they import this file.
