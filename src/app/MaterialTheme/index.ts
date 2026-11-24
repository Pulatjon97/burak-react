// Sets shared visual theme values for Material-UI components across the application.
import { createTheme } from "@mui/material/styles"; // Factory function to construct an MUI Theme object.
import { common } from "@mui/material/colors"; // Common color constants (black, white).
import shadow from "./shadow"; // Custom 25-level elevation box-shadow array.
import typography from "./typography"; // Custom typography scales and font-weight presets.
import { maxWidth } from "@mui/system"; // Style utility from MUI system.

/**
 * LIGHT THEME CONFIGURATION (DEFAULT)
 */
const light = {
  palette: {
    type: "light", // Base light mode setting.
    background: {
      default: "#f8f8ff", // App background canvas tint.
      paper: common.white, // Surface color for cards, dialogs, and popovers.
    },
    primary: {
      contrastText: "#d7b586", // Text/icon color on primary button background (gold/tan).
      main: "#343434", // Brand primary dark charcoal color.
    },
    secondary: {
      contrastText: "#343434", // Text color on secondary background.
      main: "#d7b586", // Brand accent golden-tan color.
    },
    text: {
      primary: "#343434", // Primary body text color.
      secondary: "#d7b586", // Secondary muted gold text color.
      dark: common.black, // Darkest heading text color.
    },
  },
  components: {
    MuiContainer: {
      styleOverrides: {
        root: {
          height: "100%", // Makes container elements fill parent height.
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        html: { height: "100%" }, // Sets full viewport height on html tag.
        body: { background: "#f4f6f8", height: "100%", minHeight: "100%" }, // Sets body background and full height.
      },
    },
  },
  shadow, // Injects customized shadow elevations.
  typography, // Injects customized heading and body font scales.
};

// Generates the initial custom MUI theme.
let theme = createTheme(light);

// Extends theme with customized breakpoint overrides.
theme = createTheme(theme, {
  components: {
    MuiContainer: {
      styleOverrides: {
        maxWidthLg: {
          [theme.breakpoints.up("lg")]: {
            maxWidth: "1300px", // Sets maximum layout width to 1300px on large viewports.
          },
        },
      },
    },
  },
});

export default theme; // Exports customized theme for ThemeProvider.
