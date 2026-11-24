import React, { useEffect, useState } from "react"; // Brings a module or named value into this file so the code can use it.
import Basket from "./Basket"; // Brings a module or named value into this file so the code can use it.
import { Box, Container, ListItemIcon, Menu, MenuItem, Stack } from "@mui/material"; // Brings a module or named value into this file so the code can use it.
import Button from "@mui/material/Button"; // Brings a module or named value into this file so the code can use it.
import { NavLink } from "react-router-dom"; // Brings a module or named value into this file so the code can use it.
import { CartItem } from "../../../lib/data/cart"; // Brings a module or named value into this file so the code can use it.
import { useGlobals } from "../../hooks/useGlobals"; // Brings a module or named value into this file so the code can use it.
import { serverApi } from "../../../lib/config"; // Brings a module or named value into this file so the code can use it.
import { Logout } from "@mui/icons-material"; // Brings a module or named value into this file so the code can use it.

interface HomeNavbarProps { // Defines home navbar props, a named data shape or group of allowed values.
  cartItems: CartItem[]; // Sets cart items to CartItem[].
  onAdd: (input: Omit<CartItem, "quantity">) => void; // Sets on add to (input: Omit<CartItem, "quantity">) => voi.
  onRemove: (item: CartItem) => void; // Sets on remove to (item: CartItem) => void.
  onDelete: (id: string) => void; // Sets on delete to (id: string) => void.
  onDeleteAll: () => void; // Sets on delete all to () => void.
  setSignupOpen: (isOpen: boolean) => void; // Sets set signup open to (isOpen: boolean) => void.
  setLoginOpen: (isOpen: boolean) => void; // Sets set login open to (isOpen: boolean) => void.
  handleLogoutClick: (e: React.MouseEvent<HTMLElement>) => void; // Sets handle logout click to (e: React.MouseEvent<HTMLElement>) => void.
  anchorEl: HTMLElement | null; // Sets anchor el to HTMLElement | null.
  handleCloseLogout: () => void; // Sets handle close logout to () => void.
  handleLogoutRequest: () => void; // Sets handle logout request to () => void.
} // Closes the current function, condition, or object.

export default function HomeNavbar(props: HomeNavbarProps) { // Makes this the main value other files receive when they import this file.
  const { // Continues the current program step.
    cartItems, // Displays “cartItems,” as page text.
    onAdd, // Displays “onAdd,” as page text.
    onRemove, // Displays “onRemove,” as page text.
    onDelete, // Displays “onDelete,” as page text.
    onDeleteAll, // Displays “onDeleteAll,” as page text.
    setSignupOpen, // Displays “setSignupOpen,” as page text.
    setLoginOpen, // Displays “setLoginOpen,” as page text.
    handleLogoutClick, // Displays “handleLogoutClick,” as page text.
    anchorEl, // Displays “anchorEl,” as page text.
    handleCloseLogout, // Displays “handleCloseLogout,” as page text.
    handleLogoutRequest, // Displays “handleLogoutRequest,” as page text.
  } = props; // Sets the value used by the following code.
  const { authMember } = useGlobals(); // Sets the value used by the following code.
  /** HANDLERS */

  return ( // Sends this value back to the function caller.
    <div /* Groups page content. */ className="home-navbar" /* Applies the CSS class used to style this element. */>
      <Container /* Centers content within a page width. */ className="navbar-container" /* Applies the CSS class used to style this element. */>
        <Stack /* Arranges its children in a row or column. */ className="menu" /* Applies the CSS class used to style this element. */>
          <Box /* Creates a styled layout container. */>
            <NavLink /* Creates a link handled by the app router. */ to="/" /* Chooses the destination page for this link. */>
              <img /* Shows an image. */ className="brand-logo" /* Applies the CSS class used to style this element. */ src="/icons/burak.svg" /* Chooses the image source. */ />
            </NavLink /* Closes nav link after its child content. */>
          </Box /* Closes box after its child content. */>
          <Stack /* Arranges its children in a row or column. */ className="links" /* Applies the CSS class used to style this element. */>
            <Box /* Creates a styled layout container. */ className={"hover-line"} /* Applies the CSS class used to style this element. */>
              <NavLink /* Creates a link handled by the app router. */ to="/" /* Chooses the destination page for this link. */ activeClassName="underline" /* Sets active class name for this component. */>
                Home
               {/* Shows this text to the user: Home */}</NavLink /* Closes nav link after its child content. */>
            </Box /* Closes box after its child content. */>
            <Box /* Creates a styled layout container. */ className={"hover-line"} /* Applies the CSS class used to style this element. */>
              <NavLink /* Creates a link handled by the app router. */ to="/products" /* Chooses the destination page for this link. */ activeClassName="underline" /* Sets active class name for this component. */>
                Products
               {/* Shows this text to the user: Products */}</NavLink /* Closes nav link after its child content. */>
            </Box /* Closes box after its child content. */>
            {authMember ? (
              <Box /* Creates a styled layout container. */ className={"hover-line"} /* Applies the CSS class used to style this element. */>
                <NavLink /* Creates a link handled by the app router. */ to="/orders" /* Chooses the destination page for this link. */ activeClassName="underline" /* Sets active class name for this component. */>
                  Orders
                 {/* Shows this text to the user: Orders */}</NavLink /* Closes nav link after its child content. */>
              </Box /* Closes box after its child content. */>
            ) : null}

            {authMember ? (
              <Box /* Creates a styled layout container. */ className={"hover-line"} /* Applies the CSS class used to style this element. */>
                <NavLink /* Creates a link handled by the app router. */ to="/member-page" /* Chooses the destination page for this link. */ activeClassName="underline" /* Sets active class name for this component. */>
                  My Page
                 {/* Shows this text to the user: My Page */}</NavLink /* Closes nav link after its child content. */>
              </Box /* Closes box after its child content. */>
            ) : null}
            <Box /* Creates a styled layout container. */ className={"hover-line"} /* Applies the CSS class used to style this element. */>
              <NavLink /* Creates a link handled by the app router. */ to="/help" /* Chooses the destination page for this link. */ activeClassName="underline" /* Sets active class name for this component. */>
                Help
               {/* Shows this text to the user: Help */}</NavLink /* Closes nav link after its child content. */>
            </Box /* Closes box after its child content. */>
            {/* {BASKET} */}
            <Basket /* Creates basket for this part of the page. */
              cartItems={cartItems} /* Sets cart items for this component. */
              onAdd={onAdd} /* Sets on add for this component. */
              onRemove={onRemove} /* Sets on remove for this component. */
              onDelete={onDelete} /* Sets on delete for this component. */
              onDeleteAll={onDeleteAll} /* Sets on delete all for this component. */
            />

            {!authMember ? (
              <Box /* Creates a styled layout container. */>
                <Button /* Creates a clickable button. */
                  variant="contained" /* Chooses the visual style of the control. */
                  className="login-button" /* Applies the CSS class used to style this element. */
                  onClick={() => setLoginOpen(true)} /* Runs this handler when the user clicks. */
                >
                  Login
                 {/* Shows this text to the user: Login */}</Button /* Closes button after its child content. */>
              </Box /* Closes box after its child content. */>
            ) : (
              <img /* Shows an image. */
                className="user-avatar" /* Applies the CSS class used to style this element. */
                src={
                  authMember?.memberImage
                    ? `${serverApi}/${authMember?.memberImage}`
                    : "/icons/default-user.svg"
                } /* Chooses the image source. */
                aria-haspopup={"true"} /* Sets aria haspopup for this component. */
                onClick={handleLogoutClick} /* Runs this handler when the user clicks. */
              />
            )}

 
<Menu /* Creates a popup menu. */
anchorEl={anchorEl} /* Tells the menu which element it should open beside. */
	id="account-menu" /* Gives the element a unique identifier. */
  open={Boolean(anchorEl)} /* Controls whether this popup or menu is visible. */
  onClose={handleCloseLogout} /* Runs this handler when the popup closes. */
  onClick={handleCloseLogout} /* Runs this handler when the user clicks. */
  slotProps={{
    paper: {
		elevation: 0, 
		sx: {
			overflow: 'visible',
			filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
			mt: 1.5,
			'& .MuiAvatar-root': {
				width: 32,
				height: 32,
				ml: -0.5,
				mr: 1,
			},
			'&:before': {
				content: '""',
				display: 'block',
				position: 'absolute',
				top: 0,
				right: 14,
				width: 10,
				height: 10,
				bgcolor: 'background.paper',
				transform: 'translateY(-50%) rotate(45deg)',
				zIndex: 0,
			},
		},
    },
	}} /* Passes settings to a nested Material UI part. */
	transformOrigin={{ horizontal: 'right', vertical: 'top' }} /* Chooses the corner used to line up the menu. */
	anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }} /* Chooses the point where the menu attaches to its anchor. */
>
	<MenuItem /* Creates one selectable menu row. */ onClick={handleLogoutRequest} /* Runs this handler when the user clicks. */>
		<ListItemIcon /* Creates list item icon for this part of the page. */>
			<Logout /* Creates logout for this part of the page. */ fontSize="small" /* Sets font size for this component. */ style={{ color: 'blue' }} /* Sets style for this component. */ />
		</ListItemIcon /* Closes list item icon after its child content. */>
		Logout
	 {/* Shows this text to the user: Logout */}</MenuItem /* Closes menu item after its child content. */>
</Menu /* Closes menu after its child content. */>

 


          </Stack /* Closes stack after its child content. */>
        </Stack /* Closes stack after its child content. */>
        <Stack /* Arranges its children in a row or column. */ className={"header-frame"} /* Applies the CSS class used to style this element. */>
          <Stack /* Arranges its children in a row or column. */ className={"detail"} /* Applies the CSS class used to style this element. */>
            <Box /* Creates a styled layout container. */ className={"head-main-txt"} /* Applies the CSS class used to style this element. */>
              World's the Most Delicious Cousine
             {/* Shows this text to the user: World's the Most Delicious Cousine */}</Box /* Closes box after its child content. */>
            <Box /* Creates a styled layout container. */ className={"wel-txt"} /* Applies the CSS class used to style this element. */>The Choice, not just a choice! {/* Shows this text to the user: The Choice, not just a choice! */}</Box /* Closes box after its child content. */>
            <Box /* Creates a styled layout container. */ className={"service-txt"} /* Applies the CSS class used to style this element. */>24 hours service {/* Shows this text to the user: 24 hours service */}</Box /* Closes box after its child content. */>
            <Box /* Creates a styled layout container. */ className={"signup"} /* Applies the CSS class used to style this element. */>
              {!authMember ? (
                <Button /* Creates a clickable button. */
                  variant={"contained"} /* Chooses the visual style of the control. */
                  className="signup-button" /* Applies the CSS class used to style this element. */
                  onClick={() => setSignupOpen(true)} /* Runs this handler when the user clicks. */
                >
                  SIGN UP
                 {/* Shows this text to the user: SIGN UP */}</Button /* Closes button after its child content. */>
              ) : null}
            </Box /* Closes box after its child content. */>
          </Stack /* Closes stack after its child content. */>

          <Box /* Creates a styled layout container. */ className="logo-frame" /* Applies the CSS class used to style this element. */>
            <div /* Groups page content. */ className="logo-img" /* Applies the CSS class used to style this element. */></div /* Closes div after its child content. */>
          </Box /* Closes box after its child content. */>
        </Stack /* Closes stack after its child content. */>
      </Container /* Closes container after its child content. */>
    </div /* Closes div after its child content. */>
  ); // Closes the current expression or group.
} // Closes the current function, condition, or object.
