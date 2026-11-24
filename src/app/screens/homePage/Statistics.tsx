import React from "react"; // Brings a module or named value into this file so the code can use it.

import { Box, Container, Stack } from "@mui/material"; // Brings a module or named value into this file so the code can use it.
import Divider from "../../components/divider"; // Brings a module or named value into this file so the code can use it.

export default function Statistics() { // Makes this the main value other files receive when they import this file.
  return ( // Sends this value back to the function caller.
    <div /* Groups page content. */ className={"static-frame"} /* Applies the CSS class used to style this element. */>
      <Container /* Centers content within a page width. */>
        <Stack /* Arranges its children in a row or column. */ className="info" /* Applies the CSS class used to style this element. */>
          <Stack /* Arranges its children in a row or column. */ className="static-box" /* Applies the CSS class used to style this element. */>
            <Box /* Creates a styled layout container. */ className="static-num" /* Applies the CSS class used to style this element. */>12 {/* Shows this text to the user: 12 */}</Box /* Closes box after its child content. */>
            <Box /* Creates a styled layout container. */ className="static-text" /* Applies the CSS class used to style this element. */>Restaurants {/* Shows this text to the user: Restaurants */}</Box /* Closes box after its child content. */>
          </Stack /* Closes stack after its child content. */>
          <Divider /* Creates divider for this part of the page. */ height="64" /* Sets height for this component. */ width="2" /* Sets width for this component. */ bg="#E3C08D" /* Sets bg for this component. */ />

          <Stack /* Arranges its children in a row or column. */ className="static-box" /* Applies the CSS class used to style this element. */>
            <Box /* Creates a styled layout container. */ className="static-num" /* Applies the CSS class used to style this element. */>8 {/* Shows this text to the user: 8 */}</Box /* Closes box after its child content. */>
            <Box /* Creates a styled layout container. */ className="static-text" /* Applies the CSS class used to style this element. */>Experience {/* Shows this text to the user: Experience */}</Box /* Closes box after its child content. */>
          </Stack /* Closes stack after its child content. */>
                    <Divider /* Creates divider for this part of the page. */ height="64" /* Sets height for this component. */ width="2" /* Sets width for this component. */ bg="#E3C08D" /* Sets bg for this component. */ />


          <Stack /* Arranges its children in a row or column. */ className="static-box" /* Applies the CSS class used to style this element. */>
            <Box /* Creates a styled layout container. */ className="static-num" /* Applies the CSS class used to style this element. */>50+ {/* Shows this text to the user: 50+ */}</Box /* Closes box after its child content. */>
            <Box /* Creates a styled layout container. */ className="static-text" /* Applies the CSS class used to style this element. */>Menu {/* Shows this text to the user: Menu */}</Box /* Closes box after its child content. */>
          </Stack /* Closes stack after its child content. */>
                    <Divider /* Creates divider for this part of the page. */ height="64" /* Sets height for this component. */ width="2" /* Sets width for this component. */ bg="#E3C08D" /* Sets bg for this component. */ />


          <Stack /* Arranges its children in a row or column. */ className="static-box" /* Applies the CSS class used to style this element. */>
            <Box /* Creates a styled layout container. */ className="static-num" /* Applies the CSS class used to style this element. */>200+ {/* Shows this text to the user: 200+ */}</Box /* Closes box after its child content. */>
            <Box /* Creates a styled layout container. */ className="static-text" /* Applies the CSS class used to style this element. */>Clients {/* Shows this text to the user: Clients */}</Box /* Closes box after its child content. */>
          </Stack /* Closes stack after its child content. */>
        </Stack /* Closes stack after its child content. */>
      </Container /* Closes container after its child content. */>
    </div /* Closes div after its child content. */>
  ); // Closes the current expression or group.
} // Closes the current function, condition, or object.
