import React from "react"; // Brings a module or named value into this file so the code can use it.
import { Box, Container, Stack, Tabs } from "@mui/material"; // Brings a module or named value into this file so the code can use it.
import Typography from "@mui/material/Typography"; // Brings a module or named value into this file so the code can use it.
import Tab from "@mui/material/Tab"; // Brings a module or named value into this file so the code can use it.
import Accordion from "@mui/material/Accordion"; // Brings a module or named value into this file so the code can use it.
import AccordionSummary from "@mui/material/AccordionSummary"; // Brings a module or named value into this file so the code can use it.
import AccordionDetails from "@mui/material/AccordionDetails"; // Brings a module or named value into this file so the code can use it.
import ExpandMoreIcon from "@mui/icons-material/ExpandMore"; // Brings a module or named value into this file so the code can use it.
import Button from "@mui/material/Button"; // Brings a module or named value into this file so the code can use it.
import TabContext from "@mui/lab/TabContext"; // Brings a module or named value into this file so the code can use it.
import TabPanel from "@mui/lab/TabPanel"; // Brings a module or named value into this file so the code can use it.
import "../../../css/help.css"; // Brings a module or named value into this file so the code can use it.
import { faq } from "../../../lib/data/faq"; // Brings a module or named value into this file so the code can use it.
import { terms } from "../../../lib/data/terms"; // Brings a module or named value into this file so the code can use it.

export default function HelpPage() { // Makes this the main value other files receive when they import this file.
  const [value, setValue] = React.useState("1"); // Stores a React value and the function that updates it; changing it redraws the screen.

  /** HANDLERS **/
  const handleChange = (e: React.SyntheticEvent, newValue: string) => { // Defines an event handler that responds to change.
    setValue(newValue); // Updates React state so the screen can redraw with the new value.
  }; // Closes the current function, condition, or object.

  return ( // Sends this value back to the function caller.
    <div /* Groups page content. */ className={"help-page"} /* Applies the CSS class used to style this element. */>
      <Container /* Centers content within a page width. */ className={"help-container"} /* Applies the CSS class used to style this element. */>
        <TabContext /* Creates tab context for this part of the page. */ value={value} /* Sets the value shown or submitted by this control. */>
          <Box /* Creates a styled layout container. */ className={"help-menu"} /* Applies the CSS class used to style this element. */>
            <Box /* Creates a styled layout container. */ sx={{ borderBottom: 1, borderColor: "divider" }} /* Sets the inline Material UI styles. */>
              <Tabs /* Creates tabs for this part of the page. */
                value={value} /* Sets the value shown or submitted by this control. */
                onChange={handleChange} /* Runs this handler when the input changes. */
                aria-label="Help topics" /* Gives assistive technology a clear name for this control. */
                className={"table_list"} /* Applies the CSS class used to style this element. */
              >
                <Tab /* Creates tab for this part of the page. */
                  id="help-tab-1" /* Gives the element a unique identifier. */
                  aria-controls="help-tabpanel-1" /* Sets aria controls for this component. */
                  label="TERMS" /* Sets the text shown for this input. */
                  value="1" /* Sets the value shown or submitted by this control. */
                />
                <Tab /* Creates tab for this part of the page. */
                  id="help-tab-2" /* Gives the element a unique identifier. */
                  aria-controls="help-tabpanel-2" /* Sets aria controls for this component. */
                  label="FAQ" /* Sets the text shown for this input. */
                  value="2" /* Sets the value shown or submitted by this control. */
                />
                <Tab /* Creates tab for this part of the page. */
                  id="help-tab-3" /* Gives the element a unique identifier. */
                  aria-controls="help-tabpanel-3" /* Sets aria controls for this component. */
                  label="CONTACT" /* Sets the text shown for this input. */
                  value="3" /* Sets the value shown or submitted by this control. */
                />
              </Tabs /* Closes tabs after its child content. */>
            </Box /* Closes box after its child content. */>
          </Box /* Closes box after its child content. */>
          <Stack /* Arranges its children in a row or column. */>
            <Stack /* Arranges its children in a row or column. */ className={"help-main-content"} /* Applies the CSS class used to style this element. */>
              <TabPanel /* Creates tab panel for this part of the page. */
                className="help-panel" /* Applies the CSS class used to style this element. */
                value="1" /* Sets the value shown or submitted by this control. */
                id="help-tabpanel-1" /* Gives the element a unique identifier. */
                aria-labelledby="help-tab-1" /* Connects this control to its visible title. */
              >
                <Stack /* Arranges its children in a row or column. */ className={"rules-box"} /* Applies the CSS class used to style this element. */>
                  <Box /* Creates a styled layout container. */ className={"rules-frame"} /* Applies the CSS class used to style this element. */>
                    {terms.map((value, number) => {
                      return <p /* Shows paragraph text. */ key={number} /* Gives this list item a stable identity for React. */>{value}</p /* Closes p after its child content. */>;
                    })}
                  </Box /* Closes box after its child content. */>
                </Stack /* Closes stack after its child content. */>
              </TabPanel /* Closes tab panel after its child content. */>
              <TabPanel /* Creates tab panel for this part of the page. */
                className="help-panel" /* Applies the CSS class used to style this element. */
                value="2" /* Sets the value shown or submitted by this control. */
                id="help-tabpanel-2" /* Gives the element a unique identifier. */
                aria-labelledby="help-tab-2" /* Connects this control to its visible title. */
              >
                <Stack /* Arranges its children in a row or column. */ className={"accordion-menu"} /* Applies the CSS class used to style this element. */>
                  {faq.map((value, number) => {
                    return (
                      <Accordion /* Creates accordion for this part of the page. */ key={number} /* Gives this list item a stable identity for React. */>
                        <AccordionSummary /* Creates accordion summary for this part of the page. */
                          expandIcon={<ExpandMoreIcon /* Creates expand more icon for this part of the page. */ />} /* Sets expand icon for this component. */
                          aria-controls={`faq-panel-${number}`} /* Sets aria controls for this component. */
                          id={`faq-header-${number}`} /* Gives the element a unique identifier. */
                        >
                          <Typography /* Creates typography for this part of the page. */>{value.question}</Typography /* Closes typography after its child content. */>
                        </AccordionSummary /* Closes accordion summary after its child content. */>
                        <AccordionDetails /* Creates accordion details for this part of the page. */
                          id={`faq-panel-${number}`} /* Gives the element a unique identifier. */
                          aria-labelledby={`faq-header-${number}`} /* Connects this control to its visible title. */
                        >
                          <Typography /* Creates typography for this part of the page. */>{value.answer}</Typography /* Closes typography after its child content. */>
                        </AccordionDetails /* Closes accordion details after its child content. */>
                      </Accordion /* Closes accordion after its child content. */>
                    );
                  })}
                </Stack /* Closes stack after its child content. */>
              </TabPanel /* Closes tab panel after its child content. */>
              <TabPanel /* Creates tab panel for this part of the page. */
                className="help-panel" /* Applies the CSS class used to style this element. */
                value="3" /* Sets the value shown or submitted by this control. */
                id="help-tabpanel-3" /* Gives the element a unique identifier. */
                aria-labelledby="help-tab-3" /* Connects this control to its visible title. */
              >
                <Stack /* Arranges its children in a row or column. */ className={"admin-letter-box"} /* Applies the CSS class used to style this element. */>
                  <Stack /* Arranges its children in a row or column. */ className={"admin-letter-container"} /* Applies the CSS class used to style this element. */>
                    <Box /* Creates a styled layout container. */ className={"admin-letter-frame"} /* Applies the CSS class used to style this element. */>
                      <span /* Groups a short piece of text. */>Contact us! {/* Shows this text to the user: Contact us! */}</span /* Closes span after its child content. */>
                      <p /* Shows paragraph text. */>Fill out below form to send a message! {/* Shows this text to the user: Fill out below form to send a message! */}</p /* Closes p after its child content. */>
                    </Box /* Closes box after its child content. */>
                    <form /* Groups input fields and their submit action. */
                      action={"#"} /* Sets action for this component. */
                      method={"POST"} /* Sets method for this component. */
                      className={"admin-letter-frame"} /* Applies the CSS class used to style this element. */
                    >
                      <div /* Groups page content. */ className={"admin-input-box"} /* Applies the CSS class used to style this element. */>
                        <label /* Names a form input. */ htmlFor="help-name" /* Sets html for for this component. */>Your name {/* Shows this text to the user: Your name */}</label /* Closes label after its child content. */>
                        <input /* Creates an input field. */
                          id="help-name" /* Gives the element a unique identifier. */
                          type={"text"} /* Chooses the kind of input or element. */
                          name={"memberNick"} /* Sets name for this component. */
                          placeholder={"Type your name here"} /* Sets placeholder for this component. */
                          autoComplete="name" /* Sets auto complete for this component. */
                          required /* Sets required for this component. */
                        />
                      </div /* Closes div after its child content. */>
                      <div /* Groups page content. */ className={"admin-input-box"} /* Applies the CSS class used to style this element. */>
                        <label /* Names a form input. */ htmlFor="help-email" /* Sets html for for this component. */>Your email {/* Shows this text to the user: Your email */}</label /* Closes label after its child content. */>
                        <input /* Creates an input field. */
                          id="help-email" /* Gives the element a unique identifier. */
                          type="email" /* Chooses the kind of input or element. */
                          name={"memberEmail"} /* Sets name for this component. */
                          placeholder={"Type your email here"} /* Sets placeholder for this component. */
                          autoComplete="email" /* Sets auto complete for this component. */
                          required /* Sets required for this component. */
                        />
                      </div /* Closes div after its child content. */>
                      <div /* Groups page content. */ className={"admin-input-box"} /* Applies the CSS class used to style this element. */>
                        <label /* Names a form input. */ htmlFor="help-message" /* Sets html for for this component. */>Message {/* Shows this text to the user: Message */}</label /* Closes label after its child content. */>
                        <textarea /* Creates textarea for this part of the page. */
                          id="help-message" /* Gives the element a unique identifier. */
                          name={"memberMsg"} /* Sets name for this component. */
                          placeholder={"Your message"} /* Sets placeholder for this component. */
                          required /* Sets required for this component. */
                        ></textarea /* Closes textarea after its child content. */>
                      </div /* Closes div after its child content. */>
                      <Box /* Creates a styled layout container. */
                        sx={{
                          mt: "30px",
                          display: "flex",
                          justifyContent: "flex-end",
                        }} /* Sets the inline Material UI styles. */
                      >
                        <Button /* Creates a clickable button. */ type={"submit"} /* Chooses the kind of input or element. */ variant="contained" /* Chooses the visual style of the control. */>
                          Send
                         {/* Shows this text to the user: Send */}</Button /* Closes button after its child content. */>
                      </Box /* Closes box after its child content. */>
                    </form /* Closes form after its child content. */>
                  </Stack /* Closes stack after its child content. */>
                </Stack /* Closes stack after its child content. */>
              </TabPanel /* Closes tab panel after its child content. */>
            </Stack /* Closes stack after its child content. */>
          </Stack /* Closes stack after its child content. */>
        </TabContext /* Closes tab context after its child content. */>
      </Container /* Closes container after its child content. */>
    </div /* Closes div after its child content. */>
  ); // Closes the current expression or group.
} // Closes the current function, condition, or object.
