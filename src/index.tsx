import React from "react"; // Brings a module or named value into this file so the code can use it.
import { createRoot } from "react-dom/client"; // Brings a module or named value into this file so the code can use it.
import { Provider } from "react-redux"; // Brings a module or named value into this file so the code can use it.
import { CssVarsProvider } from "@mui/joy/styles"; // Brings a module or named value into this file so the code can use it.
import { store } from "./app/store"; // Brings a module or named value into this file so the code can use it.
import App from "./app/App"; // Brings a module or named value into this file so the code can use it.
import reportWebVitals from "./reportWebVitals"; // Brings a module or named value into this file so the code can use it.
import CssBaseline from "@mui/material/CssBaseline"; // Brings a module or named value into this file so the code can use it.
import { // Brings a module or named value into this file so the code can use it.
  THEME_ID as MATERIAL_THEME_ID, // Brings a module or named value into this file so the code can use it.
  ThemeProvider, // Brings a module or named value into this file so the code can use it.
} from "@mui/material/styles"; // Brings a module or named value into this file so the code can use it.
import { BrowserRouter as Router } from "react-router-dom"; // Brings a module or named value into this file so the code can use it.
import theme from "./app/MaterialTheme"; // Brings a module or named value into this file so the code can use it.
import "./css/index.css"; // Brings a module or named value into this file so the code can use it.
import ContextProvider from "./app/context/ContextProvider"; // Brings a module or named value into this file so the code can use it.

const container = document.getElementById("root"); // Creates container so the next steps can use this value.

// STEP 2: Find the HTML mount point where the React application will appear.
if (!container) { // Checks this condition and enters the next block when it is true.
  throw new Error('Root element "#root" was not found.'); // Stops this path and sends an error to the nearest catch block.
} // Closes the current function, condition, or object.

// Create the React 18 root before rendering the application tree.
const root = createRoot(container); // Creates root so the next steps can use this value.

// STEP 3: Provide Redux, Material/Joy themes, and routing to every screen.
root.render( // Continues the current program step.
  <React.StrictMode /* Creates strict mode for this part of the page. */>
    {/* Redux Provider makes the shared store available to components. */}
    <Provider /* Shares state with child components. */ store={store} /* Sets store for this component. */>
      <ContextProvider /* Creates context provider for this part of the page. */>
<ThemeProvider /* Creates theme provider for this part of the page. */ theme={{ [MATERIAL_THEME_ID]: theme }} /* Sets theme for this component. */>
        <CssVarsProvider /* Creates css vars provider for this part of the page. */>
          <CssBaseline /* Creates css baseline for this part of the page. */ />
          <Router /* Creates router for this part of the page. */>
            <App /* Creates app for this part of the page. */ />
          </Router /* Closes router after its child content. */>
        </CssVarsProvider /* Closes css vars provider after its child content. */>
      </ThemeProvider /* Closes theme provider after its child content. */>
      </ContextProvider /* Closes context provider after its child content. */>
      {/* Theme providers and router wrap the complete application. */}
      
    </Provider /* Closes provider after its child content. */>
  </React.StrictMode /* Closes strict mode after its child content. */>
); // Closes the current expression or group.

// Collect optional performance metrics after the app has been mounted.
reportWebVitals(); // Continues the current program step.
