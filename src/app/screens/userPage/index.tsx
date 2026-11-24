import { useState } from "react"; // Brings a module or named value into this file so the code can use it.
import { Box, Container, Stack } from "@mui/material"; // Brings a module or named value into this file so the code can use it.
import FacebookIcon from "@mui/icons-material/Facebook"; // Brings a module or named value into this file so the code can use it.
import InstagramIcon from "@mui/icons-material/Instagram"; // Brings a module or named value into this file so the code can use it.
import TelegramIcon from "@mui/icons-material/Telegram"; // Brings a module or named value into this file so the code can use it.
import YouTubeIcon from "@mui/icons-material/YouTube"; // Brings a module or named value into this file so the code can use it.
import { Settings } from "./Settings"; // Brings a module or named value into this file so the code can use it.
import { // Brings a module or named value into this file so the code can use it.
  defaultMemberProfile, // Brings a module or named value into this file so the code can use it.
  loadMemberProfile, // Brings a module or named value into this file so the code can use it.
  saveMemberProfile, // Brings a module or named value into this file so the code can use it.
  type MemberProfile, // Brings a module or named value into this file so the code can use it.
} from "./profile"; // Brings a module or named value into this file so the code can use it.
import "../../../css/userPage.css"; // Brings a module or named value into this file so the code can use it.

export default function UserPage() { // Makes this the main value other files receive when they import this file.
  const [profile, setProfile] = useState<MemberProfile>(() => // Stores a React value and the function that updates it; changing it redraws the screen.
    typeof window === "undefined" ? defaultMemberProfile : loadMemberProfile(), // Sets the value used by the following code.
  ); // Closes the current expression or group.

  const handleSaveProfile = (updatedProfile: MemberProfile) => { // Defines an event handler that responds to save profile.
    setProfile(updatedProfile); // Updates React state so the screen can redraw with the new value.
    saveMemberProfile(updatedProfile); // Continues the current program step.
  }; // Closes the current function, condition, or object.

  return ( // Sends this value back to the function caller.
    <div /* Groups page content. */ className={"user-page"} /* Applies the CSS class used to style this element. */>
      <Container /* Centers content within a page width. */>
        <Stack /* Arranges its children in a row or column. */ className={"my-page-frame"} /* Applies the CSS class used to style this element. */>
          <Stack /* Arranges its children in a row or column. */ className={"my-page-left"} /* Applies the CSS class used to style this element. */>
              <Box /* Creates a styled layout container. */ sx={{ display: "flex", flexDirection: "column" }} /* Sets the inline Material UI styles. */>
              <Box /* Creates a styled layout container. */ className={"menu-name"} /* Applies the CSS class used to style this element. */>Modify Member Details {/* Shows this text to the user: Modify Member Details */}</Box /* Closes box after its child content. */>
              <Box /* Creates a styled layout container. */ className={"menu-content"} /* Applies the CSS class used to style this element. */>
                <Settings /* Creates settings for this part of the page. */ profile={profile} /* Sets profile for this component. */ onSave={handleSaveProfile} /* Sets on save for this component. */ />
              </Box /* Closes box after its child content. */>
            </Box /* Closes box after its child content. */>
          </Stack /* Closes stack after its child content. */>

          <Stack /* Arranges its children in a row or column. */ className={"my-page-right"} /* Applies the CSS class used to style this element. */>
            <Box /* Creates a styled layout container. */ className={"order-info-box"} /* Applies the CSS class used to style this element. */>
              <Box /* Creates a styled layout container. */ sx={{ display: "flex", flexDirection: "column", alignItems: "center" }} /* Sets the inline Material UI styles. */>
                <div /* Groups page content. */ className={"order-user-img"} /* Applies the CSS class used to style this element. */>
                  <img /* Shows an image. */
                    src={profile.image} /* Chooses the image source. */
                    className={"order-user-avatar"} /* Applies the CSS class used to style this element. */
                    alt="Member profile" /* Describes the image for screen readers. */
                  />
                  <div /* Groups page content. */ className={"order-user-icon-box"} /* Applies the CSS class used to style this element. */>
                    <img /* Shows an image. */ src={"/icons/user-badge.svg"} /* Chooses the image source. */ alt="Member badge" /* Describes the image for screen readers. */ />
                  </div /* Closes div after its child content. */>
                </div /* Closes div after its child content. */>
                <span /* Groups a short piece of text. */ className={"order-user-name"} /* Applies the CSS class used to style this element. */>{profile.name}</span /* Closes span after its child content. */>
                <span /* Groups a short piece of text. */ className={"order-user-prof"} /* Applies the CSS class used to style this element. */>User {/* Shows this text to the user: User */}</span /* Closes span after its child content. */>
                <span /* Groups a short piece of text. */ className={"order-user-prof"} /* Applies the CSS class used to style this element. */>{profile.address}</span /* Closes span after its child content. */>
              </Box /* Closes box after its child content. */>
              <Box /* Creates a styled layout container. */ className={"user-media-box"} /* Applies the CSS class used to style this element. */>
                <FacebookIcon /* Creates facebook icon for this part of the page. */ />
                <InstagramIcon /* Creates instagram icon for this part of the page. */ />
                <TelegramIcon /* Creates telegram icon for this part of the page. */ />
                <YouTubeIcon /* Creates you tube icon for this part of the page. */ />
              </Box /* Closes box after its child content. */>
              <p /* Shows paragraph text. */ className={"user-desc"} /* Applies the CSS class used to style this element. */>{profile.description}</p /* Closes p after its child content. */>
            </Box /* Closes box after its child content. */>
          </Stack /* Closes stack after its child content. */>
        </Stack /* Closes stack after its child content. */>
      </Container /* Closes container after its child content. */>
    </div /* Closes div after its child content. */>
  ); // Closes the current expression or group.
} // Closes the current function, condition, or object.
