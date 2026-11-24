import React, { useState } from "react"; // Brings a module or named value into this file so the code can use it.
import { makeStyles } from "@material-ui/core/styles"; // Brings a module or named value into this file so the code can use it.
import Modal from "@material-ui/core/Modal"; // Brings a module or named value into this file so the code can use it.
import Backdrop from "@material-ui/core/Backdrop"; // Brings a module or named value into this file so the code can use it.
import Fade from "@material-ui/core/Fade"; // Brings a module or named value into this file so the code can use it.
import { Fab, Stack, TextField } from "@mui/material"; // Brings a module or named value into this file so the code can use it.
import styled from "styled-components"; // Brings a module or named value into this file so the code can use it.
import LoginIcon from "@mui/icons-material/Login"; // Brings a module or named value into this file so the code can use it.
import { T } from "../../../lib/types/common"; // Brings a module or named value into this file so the code can use it.
import { Messages } from "../../../lib/config"; // Brings a module or named value into this file so the code can use it.
import { LoginInput, MemberInput } from "../../../lib/types/member"; // Brings a module or named value into this file so the code can use it.
import MemberService from "../../services/MemberService"; // Brings a module or named value into this file so the code can use it.
import { sweetErrorHandling } from "../../../lib/sweetAlert"; // Brings a module or named value into this file so the code can use it.
import { useGlobals } from "../../hooks/useGlobals"; // Brings a module or named value into this file so the code can use it.

const useStyles = makeStyles((theme) => ({ // Defines the use styles hook for reusable React behavior.
  modal: { // Opens the nested modal settings.
    display: "flex", // Chooses the layout mode. Its value comes from "flex".
    alignItems: "center", // Sets align items to "center".
    justifyContent: "center", // Sets justify content to "center".
  }, // Closes the current function, condition, or object.
  paper: { // Opens the nested paper settings.
    backgroundColor: theme.palette.background.paper, // Sets background color to theme.palette.background.paper.
    border: "2px solid #000", // Sets the outline. Its value comes from "2px solid #000".
    boxShadow: theme.shadows[5], // Sets box shadow to theme.shadows[5].
    padding: theme.spacing(2, 2, 2), // Sets the inside spacing. Its value comes from theme.spacing(2, 2, 2).
  }, // Closes the current function, condition, or object.
})); // Closes the current block and finishes the surrounding call.

const ModalImg = styled.img` // Creates modal img so the next steps can use this value.
  width: 62%; /* Sets the width for this styled element. */
  height: 100%; /* Sets the height for this styled element. */
  border-radius: 10px; /* Sets the border radius for this styled element. */
  background: #000; /* Sets the background for this styled element. */
  margin-top: 9px; /* Sets the margin top for this styled element. */
  margin-left: 10px; /* Sets the margin left for this styled element. */
`; // Continues the current program step.

interface AuthenticationModalProps { // Defines authentication modal props, a named data shape or group of allowed values.
  signupOpen: boolean; // Declares signup open with type boolean.
  loginOpen: boolean; // Declares login open with type boolean.
  handleSignupClose: () => void; // Sets handle signup close to () => void.
  handleLoginClose: () => void; // Sets handle login close to () => void.
} // Closes the current function, condition, or object.

export default function AuthenticationModal(props: AuthenticationModalProps) { // Makes this the main value other files receive when they import this file.
  const { signupOpen, loginOpen, handleSignupClose, handleLoginClose } = props; // Sets the value used by the following code.
  const classes = useStyles(); // Stores the styles for this component.
  const [memberNick, setMemberNick] = useState<string>(""); // Stores a React value and the function that updates it; changing it redraws the screen.
  const [memberPhone, setMemberPhone] = useState<string>(""); // Stores a React value and the function that updates it; changing it redraws the screen.
  const [memberPassword, setMemberPassword] = useState<string>(""); // Stores a React value and the function that updates it; changing it redraws the screen.
  const { setAuthMember } = useGlobals(); // Sets the value used by the following code.

  /** HANDLERS **/

  const handleUsername = (e: T) => { // Defines an event handler that responds to username.
    console.log(e.target.value); // Writes a diagnostic message to the developer console.
    setMemberNick(e.target.value); // Updates React state so the screen can redraw with the new value.
  }; // Closes the current function, condition, or object.

  const handlePhone = (e: T) => { // Defines an event handler that responds to phone.
    setMemberPhone(e.target.value); // Updates React state so the screen can redraw with the new value.
  }; // Closes the current function, condition, or object.

  const handlePassword = (e: T) => { // Defines an event handler that responds to password.
    setMemberPassword(e.target.value); // Updates React state so the screen can redraw with the new value.
  }; // Closes the current function, condition, or object.
  const handlePasswordKeyDown = (e: T) => { // Defines an event handler that responds to password key down.
    if (e.key === "Enter" && signupOpen) { // Checks this condition and enters the next block when it is true.
      handleSignupRequest().then(); // Runs the next step after this promise succeeds.
    } else if (e.key === "Enter" && loginOpen) { // Closes the previous block and starts the alternate path.
      handleLoginRequest().then(); // Runs the next step after this promise succeeds.
    } // Closes the current function, condition, or object.
  }; // Closes the current function, condition, or object.

  const handleSignupRequest = async () => { // Defines an event handler that responds to signup request.
    try { // Begins code that might fail; the catch block handles an error.
      const isFullfill = // Stores whether required fields are filled.
        memberNick !== "" && memberPhone !== "" && memberPassword !== ""; // Sets the value used by the following code.
      if (!isFullfill) throw new Error(Messages.error3); // Checks this condition and enters the next block when it is true.

      const signupInput: MemberInput = { // Stores the values sent to signup.
        memberNick: memberNick, // Stores the member username.
        memberPhone: memberPhone, // Stores the member phone number.
        memberPassword: memberPassword, // Stores the member password.
      }; // Closes the current function, condition, or object.

      const member = new MemberService(); // Stores the member API helper.
      const result = await member.signup(signupInput); // Stores the API response.

      //  Saving Authenticated User
      setAuthMember(result); // Updates React state so the screen can redraw with the new value.
      handleSignupClose(); // Continues the current program step.
    } catch (err) { // Continues the current program step.
      console.log(err); // Writes a diagnostic message to the developer console.
      handleSignupClose(); // Continues the current program step.
      sweetErrorHandling(err).then(); // Runs the next step after this promise succeeds.
    } // Closes the current function, condition, or object.
  }; // Closes the current function, condition, or object.

  // Previous handler name retained for comparison: handleLoginupRequest
  const handleLoginRequest = async () => { // Defines an event handler that responds to login request.
    try { // Begins code that might fail; the catch block handles an error.
      const isFullfill = memberNick !== "" && memberPassword !== ""; // Stores whether required fields are filled.
      if (!isFullfill) throw new Error(Messages.error3); // Checks this condition and enters the next block when it is true.

      // Previous variable name retained for comparison: const loginupInput: LoginInput = {
      const loginInput: LoginInput = { // Stores the credentials sent to login.
        memberNick: memberNick, // Stores the member username.
        memberPassword: memberPassword, // Stores the member password.
      }; // Closes the current function, condition, or object.

      const member = new MemberService(); // Stores the member API helper.
      // Previous call retained for comparison: const result = await member.login(loginupInput);
      const result = await member.login(loginInput); // Stores the API response.

      //  Saving Authenticated User
      setAuthMember(result); // Updates React state so the screen can redraw with the new value.

      handleLoginClose(); // Continues the current program step.
    } catch (err) { // Continues the current program step.
      console.log(err); // Writes a diagnostic message to the developer console.
      handleSignupClose(); // Continues the current program step.
      sweetErrorHandling(err).then(); // Runs the next step after this promise succeeds.
    } // Closes the current function, condition, or object.
  }; // Closes the current function, condition, or object.
  return ( // Sends this value back to the function caller.
    <div /* Groups page content. */>
      {/* Previous stray JSX text retained as a comment: f{" "} */}
      <Modal /* Creates a popup dialog. */
        aria-labelledby="transition-modal-title" /* Connects this control to its visible title. */
        aria-describedby="transition-modal-description" /* Connects this control to its help description. */
        className={classes.modal} /* Applies the CSS class used to style this element. */
        open={signupOpen} /* Controls whether this popup or menu is visible. */
        onClose={handleSignupClose} /* Runs this handler when the popup closes. */
        closeAfterTransition /* Closes the popup after its exit animation. */
        BackdropComponent={Backdrop} /* Chooses the dimmed background behind the popup. */
        BackdropProps={{
          timeout: 500,
        }} /* Passes settings to the dimmed background. */
      >
        <Fade /* Animates content as it appears or disappears. */ in={signupOpen} /* Sets in for this component. */>
          <Stack /* Arranges its children in a row or column. */
            className={classes.paper} /* Applies the CSS class used to style this element. */
            direction={"row"} /* Chooses the direction for the child layout. */
            sx={{ width: "800px" }} /* Sets the inline Material UI styles. */
          >
            <ModalImg /* Creates modal img for this part of the page. */ src={"/img/auth.webp"} /* Chooses the image source. */ alt="camera" /* Describes the image for screen readers. */ />
            <Stack /* Arranges its children in a row or column. */ sx={{ marginLeft: "69px", alignItems: "center" }} /* Sets the inline Material UI styles. */>
              <h2 /* Shows a section heading. */>Signup Form {/* Shows this text to the user: Signup Form */}</h2 /* Closes h2 after its child content. */>
              {/* Previous ID retained for comparison: id="outlined-basic" */}
              <TextField /* Creates a text input. */
                sx={{ marginTop: "7px" }} /* Sets the inline Material UI styles. */
                id="signup-username" /* Gives the element a unique identifier. */
                label="username" /* Sets the text shown for this input. */
                variant="outlined" /* Chooses the visual style of the control. */
                onChange={handleUsername} /* Runs this handler when the input changes. */
              />
              {/* Previous ID retained for comparison: id="outlined-basic" */}
              <TextField /* Creates a text input. */
                sx={{ my: "17px" }} /* Sets the inline Material UI styles. */
                id="signup-phone" /* Gives the element a unique identifier. */
                label="phone number" /* Sets the text shown for this input. */
                variant="outlined" /* Chooses the visual style of the control. */
                onChange={handlePhone} /* Runs this handler when the input changes. */
              />
              {/* Previous ID retained for comparison: id="outlined-basic" */}
              <TextField /* Creates a text input. */
                id="signup-password" /* Gives the element a unique identifier. */
                label="password" /* Sets the text shown for this input. */
                variant="outlined" /* Chooses the visual style of the control. */
                onChange={handlePassword} /* Runs this handler when the input changes. */
                onKeyDown={handlePasswordKeyDown} /* Runs this handler when the user presses a key. */
              />
              <Fab /* Creates a prominent action button. */
                sx={{ marginTop: "30px", width: "120px" }} /* Sets the inline Material UI styles. */
                variant="extended" /* Chooses the visual style of the control. */
                color="primary" /* Sets color for this component. */
                onClick={handleSignupRequest} /* Runs this handler when the user clicks. */
              >
                <LoginIcon /* Creates login icon for this part of the page. */ sx={{ mr: 1 }} /* Sets the inline Material UI styles. */ />
                Signup
               {/* Shows this text to the user: Signup */}</Fab /* Closes fab after its child content. */>
            </Stack /* Closes stack after its child content. */>
          </Stack /* Closes stack after its child content. */>
        </Fade /* Closes fade after its child content. */>
      </Modal /* Closes modal after its child content. */>
      <Modal /* Creates a popup dialog. */
        aria-labelledby="transition-modal-title" /* Connects this control to its visible title. */
        aria-describedby="transition-modal-description" /* Connects this control to its help description. */
        className={classes.modal} /* Applies the CSS class used to style this element. */
        open={loginOpen} /* Controls whether this popup or menu is visible. */
        onClose={handleLoginClose} /* Runs this handler when the popup closes. */
        closeAfterTransition /* Closes the popup after its exit animation. */
        BackdropComponent={Backdrop} /* Chooses the dimmed background behind the popup. */
        BackdropProps={{
          timeout: 500,
        }} /* Passes settings to the dimmed background. */
      >
        <Fade /* Animates content as it appears or disappears. */ in={loginOpen} /* Sets in for this component. */>
          <Stack /* Arranges its children in a row or column. */
            className={classes.paper} /* Applies the CSS class used to style this element. */
            direction={"row"} /* Chooses the direction for the child layout. */
            sx={{ width: "700px" }} /* Sets the inline Material UI styles. */
          >
            <ModalImg /* Creates modal img for this part of the page. */ src={"/img/auth.webp"} /* Chooses the image source. */ alt="camera" /* Describes the image for screen readers. */ />
            <Stack /* Arranges its children in a row or column. */
              sx={{
                marginLeft: "65px",
                marginTop: "25px",
                alignItems: "center",
              }} /* Sets the inline Material UI styles. */
            >
              <h2 /* Shows a section heading. */>Login Form {/* Shows this text to the user: Login Form */}</h2 /* Closes h2 after its child content. */>
              {/* Previous ID retained for comparison: id="outlined-basic" */}
              <TextField /* Creates a text input. */
                id="login-username" /* Gives the element a unique identifier. */
                label="username" /* Sets the text shown for this input. */
                variant="outlined" /* Chooses the visual style of the control. */
                sx={{ my: "10px" }} /* Sets the inline Material UI styles. */
                onChange={handleUsername} /* Runs this handler when the input changes. */
              />
              {/* Previous ID retained for comparison: id={"outlined-basic"} */}
              <TextField /* Creates a text input. */
                id="login-password" /* Gives the element a unique identifier. */
                label={"password"} /* Sets the text shown for this input. */
                variant={"outlined"} /* Chooses the visual style of the control. */
                type={"password"} /* Chooses the kind of input or element. */
                onChange={handlePassword} /* Runs this handler when the input changes. */
                onKeyDown={handlePasswordKeyDown} /* Runs this handler when the user presses a key. */
              />
              <Fab /* Creates a prominent action button. */
                sx={{ marginTop: "27px", width: "120px" }} /* Sets the inline Material UI styles. */
                variant={"extended"} /* Chooses the visual style of the control. */
                color={"primary"} /* Sets color for this component. */
                onClick={handleLoginRequest} /* Runs this handler when the user clicks. */
              >
                <LoginIcon /* Creates login icon for this part of the page. */ sx={{ mr: 1 }} /* Sets the inline Material UI styles. */ />
                Login
               {/* Shows this text to the user: Login */}</Fab /* Closes fab after its child content. */>
            </Stack /* Closes stack after its child content. */>
          </Stack /* Closes stack after its child content. */>
        </Fade /* Closes fade after its child content. */>
      </Modal /* Closes modal after its child content. */>
    </div /* Closes div after its child content. */>
  ); // Closes the current expression or group.
} // Closes the current function, condition, or object.
