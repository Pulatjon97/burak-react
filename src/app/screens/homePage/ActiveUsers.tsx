import React from "react"; // Brings a module or named value into this file so the code can use it.
import { Box, Container, Stack } from "@mui/material"; // Brings a module or named value into this file so the code can use it.
import AspectRatio from "@mui/joy/AspectRatio"; // Brings a module or named value into this file so the code can use it.
import Card from "@mui/joy/Card"; // Brings a module or named value into this file so the code can use it.
import CardOverflow from "@mui/joy/CardOverflow"; // Brings a module or named value into this file so the code can use it.
import Typography from "@mui/joy/Typography"; // Brings a module or named value into this file so the code can use it.
import { CssVarsProvider } from "@mui/joy/styles"; // Brings a module or named value into this file so the code can use it.

import { useSelector } from "react-redux"; // Brings a module or named value into this file so the code can use it.
import { createSelector } from "reselect"; // Brings a module or named value into this file so the code can use it.
import { retrieveTopUsers } from "./selector"; // Brings a module or named value into this file so the code can use it.
import { serverApi } from "../../../lib/config"; // Brings a module or named value into this file so the code can use it.
import { Member } from "../../../lib/types/member"; // Brings a module or named value into this file so the code can use it.

/** REDUX SLICE & SELECTOR */

// Memoize the topUsers selection so this section only follows that Redux list.
const topUsersRetriever = createSelector( // Creates top users retriever so the next steps can use this value.
  retrieveTopUsers, // Displays “retrieveTopUsers,” as page text.
  (topUsers) => ({ topUsers }), // Sets the value used by the following code.
); // Closes the current expression or group.




export default function ActiveUsers() { // Makes this the main value other files receive when they import this file.
  // STEP 10: Read the members saved by HomePage's setTopUsers action.
  const { topUsers } = useSelector(topUsersRetriever); // Sets the value used by the following code.

  return ( // Sends this value back to the function caller.
    <div /* Groups page content. */ className="active-users-frame" /* Applies the CSS class used to style this element. */>
      <Container /* Centers content within a page width. */>
        <Stack /* Arranges its children in a row or column. */ className="main" /* Applies the CSS class used to style this element. */>
          <Box /* Creates a styled layout container. */ className="category-title" /* Applies the CSS class used to style this element. */>Active User {/* Shows this text to the user: Active User */}</Box /* Closes box after its child content. */>

          <Stack /* Arranges its children in a row or column. */ className="cards-frame" /* Applies the CSS class used to style this element. */>
            <CssVarsProvider /* Creates css vars provider for this part of the page. */>
              {/* Render one member card per API result, or an empty-state message. */}
              {topUsers.length !== 0 ? (
                topUsers.map((member: Member) => {
                  // STEP 11: Use absolute image URLs as-is; prefix backend paths otherwise.
                  const imagePath = member.memberImage
                    ? member.memberImage.startsWith("http")
                      ? member.memberImage
                      : `${serverApi}/${member.memberImage}`
                    : "";

                  // The database record supplies both the nickname and photo path.
                  return (
                    <Card /* Creates card for this part of the page. */
                      key={member._id} /* Gives this list item a stable identity for React. */
                      variant="outlined" /* Chooses the visual style of the control. */
                      className="card" /* Applies the CSS class used to style this element. */
                    >
                      <CardOverflow /* Creates card overflow for this part of the page. */ className="member-image" /* Applies the CSS class used to style this element. */>
                        <AspectRatio /* Creates aspect ratio for this part of the page. */ ratio={1.1} /* Sets ratio for this component. */>
                          {/* This portrait gets a small crop adjustment for alignment. */}
                          <img /* Shows an image. */
                            src={imagePath} /* Chooses the image source. */
                            alt={member.memberNick} /* Describes the image for screen readers. */
                            style={
                              member.memberImage?.endsWith(
                                "a2d30a6e-9d25-4e5b-be15-e83792b6353d.jpeg",
                              )
                                ? { objectPosition: "center 35%" }
                                : undefined
                            } /* Sets style for this component. */
                          />
                        </AspectRatio /* Closes aspect ratio after its child content. */>
                      </CardOverflow /* Closes card overflow after its child content. */>

                      <CardOverflow /* Creates card overflow for this part of the page. */ className="member-nickname" /* Applies the CSS class used to style this element. */>
                        <Typography /* Creates typography for this part of the page. */ level="body-sm" /* Sets level for this component. */>
                          {member.memberNick}
                        </Typography /* Closes typography after its child content. */>
                      </CardOverflow /* Closes card overflow after its child content. */>
                    </Card /* Closes card after its child content. */>
                  );
                })
              ) : (
                <Box /* Creates a styled layout container. */ className="no-data" /* Applies the CSS class used to style this element. */>No Active Users! {/* Shows this text to the user: No Active Users! */}</Box /* Closes box after its child content. */>
              )}
            </CssVarsProvider /* Closes css vars provider after its child content. */>
          </Stack /* Closes stack after its child content. */>
        </Stack /* Closes stack after its child content. */>
      </Container /* Closes container after its child content. */>
    </div /* Closes div after its child content. */>
  ); // Closes the current expression or group.
} // Closes the current function, condition, or object.
