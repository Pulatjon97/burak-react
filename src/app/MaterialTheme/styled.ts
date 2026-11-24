import { styled } from "@mui/material/styles"; // Brings a module or named value into this file so the code can use it.
import Badge from "@mui/material/Badge"; // Brings a module or named value into this file so the code can use it.

export const RippleBadge = styled(Badge)(({ theme }) => ({ // Creates ripple badge so the next steps can use this value.
  "& .MuiBadge-badge": { // Continues the current program step.
    color: "#44b700", // Sets the text color. Its value comes from "#44b700".
    background: "white", // Sets the background. Its value comes from "white".
    "&::after": { // Continues the current program step.
      position: "absolute", // Chooses how the element is positioned. Its value comes from "absolute".
      top: "-2px", // Sets top to "-2px".
      left: "-2px", // Sets left to "-2px".
      width: "120%", // Sets the width. Its value comes from "120%".
      height: "120%", // Sets the height. Its value comes from "120%".
      borderRadius: "50%", // Sets border radius to "50%".
      animation: "ripple 1.2s infinite ease-in-out", // Sets animation to "ripple 1.2s infinite ease-in-out".
      border: "2px solid currentColor", // Sets the outline. Its value comes from "2px solid currentColor".
      content: '""', // Sets generated content. Its value comes from '""'.
    }, // Closes the current function, condition, or object.
  }, // Closes the current function, condition, or object.
  "@keyframes ripple": { // Continues the current program step.
    "0%": { // Continues the current program step.
      transform: "scale(.8)", // Sets a visual movement or scale. Its value comes from "scale(.8)".
      opacity: 1, // Sets how transparent the element is. Its value comes from 1.
    }, // Closes the current function, condition, or object.
    "100%": { // Continues the current program step.
      transform: "scale(2.4)", // Sets a visual movement or scale. Its value comes from "scale(2.4)".
      opacity: 0, // Sets how transparent the element is. Its value comes from 0.
    }, // Closes the current function, condition, or object.
  }, // Closes the current function, condition, or object.
})); // Closes the current block and finishes the surrounding call.
