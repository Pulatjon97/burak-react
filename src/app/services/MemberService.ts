import axios from "axios"; // Brings a module or named value into this file so the code can use it.
import { serverApi } from "../../lib/config"; // Brings a module or named value into this file so the code can use it.
import { LoginInput, Member, MemberInput } from "../../lib/types/member"; // Brings a module or named value into this file so the code can use it.

// STEP 5: Keep the top-user API request separate from the ActiveUsers UI.
class MemberService { // Defines member service, a named data shape or group of allowed values.
  private readonly path: string; // Continues the current program step.

  constructor() { // Continues the current program step.
    // Reuse the same backend base URL as ProductService.
    this.path = serverApi; // Sets the value used by the following code.
  } // Closes the current function, condition, or object.

  public async getTopUsers(): Promise<Member[]> { // Defines the get top users method for this service or class.
    try { // Begins code that might fail; the catch block handles an error.
      // This public endpoint returns the members ranked by points.
      const url = this.path + "/member/top-users"; // Stores the API endpoint URL.
      // Axios wraps the JSON response; the array itself is in result.data.
      const result = await axios.get(url); // Stores the API response.
      console.log("getTopUsers:", result); // Writes a diagnostic message to the developer console.

      // Return the member array to HomePage, which dispatches it into Redux.
      return result.data; // Sends this value back to the function caller.
    } catch (err) { // Continues the current program step.
      // Preserve and rethrow the error so HomePage can log the failed request.
      console.log("Error, getTopUsers:", err); // Writes a diagnostic message to the developer console.
      throw err; // Stops this path and sends an error to the nearest catch block.
    } // Closes the current function, condition, or object.
  } // Closes the current function, condition, or object.

  public async getRestaurant(): Promise<Member> {  // Defines the get restaurant method for this service or class.
    try { // Begins code that might fail; the catch block handles an error.
      // Build the API URL for the restaurant profile shown on the product-detail page.
      const url = this.path + "/member/restaurant"; // Stores the API endpoint URL.
      // Request the restaurant record; Axios places the returned JSON in result.data.
      const result = await axios.get(url); // Stores the API response.
      // Log the response so the profile data can be inspected during development.
      console.log("getRestaurant:", result); // Writes a diagnostic message to the developer console.
      // Return the restaurant object to t he component so it can dispatch it into Redux.
      return result.data; // Sends this value back to the function caller.
    } catch (err) { // Continues the current program step.
      // Print the failure in the browser console for diagnosis.
      console.log("Error, getRestaurant:", err); // Writes a diagnostic message to the developer console.
      // Keep the promise rejected so the component can handle the failure too.
      throw err; // Stops this path and sends an error to the nearest catch block.
    } // Closes the current function, condition, or object.
  } // Closes the current function, condition, or object.

public async signup(input: MemberInput): Promise<Member> { // Defines the signup method for this service or class.
  try { // Begins code that might fail; the catch block handles an error.
    const url = this.path + "/member/signup"; // Stores the API endpoint URL.
    const result = await axios.post(url, input, { withCredentials: true }); // Stores the API response.
    console.log("signup:", result); // Writes a diagnostic message to the developer console.

    const member: Member = result.data.member; // Stores the member record returned by the server.
    console.log("member:", member);  // Writes a diagnostic message to the developer console.
    localStorage.setItem("memberData", JSON.stringify(member)); // Saves this value in the browser so it survives a page refresh.

    return member; // Sends this value back to the function caller.
  } catch (err) { // Continues the current program step.
    console.log("Error, signup:", err); // Writes a diagnostic message to the developer console.
    throw err; // Stops this path and sends an error to the nearest catch block.
  } // Closes the current function, condition, or object.
} // Closes the current function, condition, or object.


public async login(input: LoginInput): Promise<Member> { // Defines the login method for this service or class.
  try { // Begins code that might fail; the catch block handles an error.
    const url = this.path + "/member/login"; // Stores the API endpoint URL.
    const result = await axios.post(url, input, { withCredentials: true }); // Stores the API response.
    console.log("login:", result); // Writes a diagnostic message to the developer console.

    const member: Member = result.data.member; // Stores the member record returned by the server.
    console.log("member:", member);  // Writes a diagnostic message to the developer console.
    localStorage.setItem("memberData", JSON.stringify(member)); // Saves this value in the browser so it survives a page refresh.

    return member; // Sends this value back to the function caller.
  } catch (err) { // Continues the current program step.
    console.log("Error, login:", err); // Writes a diagnostic message to the developer console.
    throw err; // Stops this path and sends an error to the nearest catch block.
  } // Closes the current function, condition, or object.
} // Closes the current function, condition, or object.

public async logout(): Promise<void> { // Defines the logout method for this service or class.
  try { // Begins code that might fail; the catch block handles an error.
    const url = this.path + "/member/logout"; // Stores the API endpoint URL.
    const result = await axios.post(url, {}, { withCredentials: true }); // Stores the API response.
    console.log("logout:", result); // Writes a diagnostic message to the developer console.

    localStorage.removeItem("memberData"); // Deletes this saved value from the browser.

    // return result.data.logout;
  } catch (err) { // Continues the current program step.
    console.log("Error, logout:", err); // Writes a diagnostic message to the developer console.
    throw err; // Stops this path and sends an error to the nearest catch block.
  } // Closes the current function, condition, or object.
} // Closes the current function, condition, or object.

}  // Closes the current function, condition, or object.
 
export default MemberService;  // Makes this the main value other files receive when they import this file.
