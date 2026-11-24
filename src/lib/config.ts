// STEP 3: Read the backend base URL from the React project's .env file.
// Services and image components add their endpoint or file path to this value.
export const serverApi: string = `${process.env.REACT_APP_API_URL}`; // Creates server api so the next steps can use this value.

// Shared user-facing error messages used by React components and services.
export const Messages = { // Creates messages so the next steps can use this value.
  error1: "Something went wrong!", // Stores a shared error message. Its value comes from "Something went wrong!".
  error2: "Please login first!", // Sets error2 to "Please login first!".
  error3: "Please fulfill all inputs!", // Sets error3 to "Please fulfill all inputs!".
  error4: "Message is empty!", // Sets error4 to "Message is empty!".
  error5: "Only images with jpeg, jpg, png format allowed!", // Sets error5 to "Only images with jpeg, jpg, png format al.
}; // Closes the current function, condition, or object.
