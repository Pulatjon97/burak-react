/** SweetAlertHandling **/
import Swal from "sweetalert2"; // Brings a module or named value into this file so the code can use it.
import { Messages } from "./config"; // Brings a module or named value into this file so the code can use it.

export const sweetErrorHandling = async (err: any) => { // Creates sweet error handling so the next steps can use this value.
  const error = err.response?.data ?? err; // Creates error so the next steps can use this value.
  // Previous behavior retained for comparison: const message = error?.message ?? Messages.error1;
  const message = // Creates message so the next steps can use this value.
    (typeof error?.error === "string" && error.error) || // Sets the value used by the following code.
    error?.message || // Displays “error?.message ||” as page text.
    (typeof error?.error?.message === "string" && error.error.message) || // Sets the value used by the following code.
    Messages.error1; // Continues the current program step.
  await Swal.fire({ // Waits for this asynchronous work to finish before continuing.
    icon: "error", // Sets icon to "error".
    text: message, // Sets text to message.
    showConfirmButton: false, // Sets show confirm button to false.
  }); // Closes the current block and finishes the surrounding call.
}; // Closes the current function, condition, or object.

export const sweetTopSuccessAlert = async ( // Creates sweet top success alert so the next steps can use this value.
  msg: string, // Declares msg with type string.
  duration: number = 2000 // Sets duration to number = 2000.
) => { // Sets the value used by the following code.
  await Swal.fire({ // Waits for this asynchronous work to finish before continuing.
    position: "top-end", // Chooses how the element is positioned. Its value comes from "top-end".
    icon: "success", // Sets icon to "success".
    title: msg, // Sets title to msg.
    showConfirmButton: false, // Sets show confirm button to false.
    timer: duration, // Sets timer to duration.
  }); // Closes the current block and finishes the surrounding call.
}; // Closes the current function, condition, or object.

export const sweetTopSmallSuccessAlert = async ( // Creates sweet top small success alert so the next steps can use this value.
  msg: string, // Declares msg with type string.
  duration: number = 2000 // Sets duration to number = 2000.
) => { // Sets the value used by the following code.
  const Toast = Swal.mixin({ // Creates toast so the next steps can use this value.
    toast: true, // Sets toast to true.
    position: "top-end", // Chooses how the element is positioned. Its value comes from "top-end".
    showConfirmButton: false, // Sets show confirm button to false.
    timer: duration, // Sets timer to duration.
    timerProgressBar: true, // Sets timer progress bar to true.
  }); // Closes the current block and finishes the surrounding call.

  Toast.fire({ // Continues the current program step.
    icon: "success", // Sets icon to "success".
    title: msg, // Sets title to msg.
  }).then(); // Runs the next step after this promise succeeds.
}; // Closes the current function, condition, or object.

export const sweetFailureProvider = ( // Creates sweet failure provider so the next steps can use this value.
  msg: string, // Declares msg with type string.
  show_button: boolean = false, // Sets show button to boolean = false.
  forward_url: string = "" // Sets forward url to string = "".
) => { // Sets the value used by the following code.
  Swal.fire({ // Continues the current program step.
    icon: "error", // Sets icon to "error".
    title: msg, // Sets title to msg.
    showConfirmButton: show_button, // Sets show confirm button to show_button.
    confirmButtonText: "OK", // Sets confirm button text to "OK".
  }).then(() => { // Runs the next step after this promise succeeds.
    if (forward_url !== "") { // Checks this condition and enters the next block when it is true.
      window.location.replace(forward_url); // Continues the current program step.
    } // Closes the current function, condition, or object.
  }); // Closes the current block and finishes the surrounding call.
}; // Closes the current function, condition, or object.
