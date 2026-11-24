import { Route, Switch, useLocation } from "react-router-dom"; // Brings a module or named value into this file so the code can use it.
import HomePage from "./screens/homePage"; // Brings a module or named value into this file so the code can use it.
import ProductsPage from "./screens/productsPage"; // Brings a module or named value into this file so the code can use it.
import OrdersPage from "./screens/ordersPage"; // Brings a module or named value into this file so the code can use it.
import UserPage from "./screens/userPage"; // Brings a module or named value into this file so the code can use it.
import HelpPage from "./screens/helpPage"; // Brings a module or named value into this file so the code can use it.
import HomeNavbar from "./components/headers/HomeNavbar"; // Brings a module or named value into this file so the code can use it.
import OtherNavbar from "./components/headers/OtherNavbar"; // Brings a module or named value into this file so the code can use it.
import Footer from "./components/footer"; // Brings a module or named value into this file so the code can use it.
import Test from "./screens/Test"; // Brings a module or named value into this file so the code can use it.
import useBasket from "./hooks/useBasket"; // Brings a module or named value into this file so the code can use it.
import AuthenticationModal from "./components/auth"; // Brings a module or named value into this file so the code can use it.
import "../css/app.css"; // Brings a module or named value into this file so the code can use it.
import "../css/navbar.css"; // Brings a module or named value into this file so the code can use it.
import "../css/footer.css"; // Brings a module or named value into this file so the code can use it.
import "../css/home.css"; // Brings a module or named value into this file so the code can use it.
import { useState } from "react"; // Brings a module or named value into this file so the code can use it.
import { AnchorOutlined } from "@mui/icons-material"; // Brings a module or named value into this file so the code can use it.
import { T } from "../lib/types/common"; // Brings a module or named value into this file so the code can use it.
import { sweetErrorHandling, sweetTopSuccessAlert } from "../lib/sweetAlert"; // Brings a module or named value into this file so the code can use it.
import { Messages } from "../lib/config"; // Brings a module or named value into this file so the code can use it.
import MemberService from "./services/MemberService"; // Brings a module or named value into this file so the code can use it.
import { useGlobals } from "./hooks/useGlobals"; // Brings a module or named value into this file so the code can use it.

function App() { // Defines app; other code calls it to run this step.
  const location = useLocation(); // Creates location so the next steps can use this value.
  const {setAuthMember} = useGlobals(); // Sets the value used by the following code.
  const { cartItems, onAdd, onRemove, onDelete, onDeleteAll } = useBasket(); // Sets the value used by the following code.
  const [signupOpen, setSignupOpen] = useState<boolean>(false); // Stores a React value and the function that updates it; changing it redraws the screen.
  const [loginOpen, setLoginOpen] = useState<boolean>(false); // Stores a React value and the function that updates it; changing it redraws the screen.
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null); // Stores a React value and the function that updates it; changing it redraws the screen.
  /** HANDLERS **/

  const handleSignupClose = () => setSignupOpen(false); // Defines an event handler that responds to signup close.
  const handleLoginClose = () => setLoginOpen(false); // Defines an event handler that responds to login close.

  const handleLogoutClick = (e: React.MouseEvent<HTMLElement>) => { // Defines an event handler that responds to logout click.
    setAnchorEl(e.currentTarget); // Updates React state so the screen can redraw with the new value.
  }; // Closes the current function, condition, or object.
  const handleCloseLogout = () => setAnchorEl(null); // Defines an event handler that responds to close logout.

const handleLogoutRequest = async () => { // Defines an event handler that responds to logout request.
  try { // Begins code that might fail; the catch block handles an error.
    const member = new MemberService(); // Stores the member API helper.
    await member.logout(); // Waits for this asynchronous work to finish before continuing.
    
    await sweetTopSuccessAlert("Success!", 700); // Waits for this asynchronous work to finish before continuing.
    setAuthMember(null); // Updates React state so the screen can redraw with the new value.

  } catch (err) { // Continues the current program step.
    console.log(err); // Writes a diagnostic message to the developer console.
    sweetErrorHandling(Messages.error1); // Continues the current program step.
  } // Closes the current function, condition, or object.
}; // Closes the current function, condition, or object.


  return ( // Sends this value back to the function caller.
    <>{/* Groups these children without adding a new HTML element. */}
      {location.pathname === "/" ? (
        <HomeNavbar /* Creates home navbar for this part of the page. */
          cartItems={cartItems} /* Sets cart items for this component. */
          onAdd={onAdd} /* Sets on add for this component. */
          onRemove={onRemove} /* Sets on remove for this component. */
          onDelete={onDelete} /* Sets on delete for this component. */
          onDeleteAll={onDeleteAll} /* Sets on delete all for this component. */
          setSignupOpen={setSignupOpen} /* Sets set signup open for this component. */
          setLoginOpen={setLoginOpen} /* Sets set login open for this component. */
          anchorEl={anchorEl} /* Tells the menu which element it should open beside. */
          handleLogoutClick={handleLogoutClick} /* Sets handle logout click for this component. */
          handleCloseLogout={handleCloseLogout} /* Sets handle close logout for this component. */
          handleLogoutRequest={handleLogoutRequest} /* Sets handle logout request for this component. */
        />
      ) : (
        <OtherNavbar /* Creates other navbar for this part of the page. */
          cartItems={cartItems} /* Sets cart items for this component. */
          onAdd={onAdd} /* Sets on add for this component. */
          onRemove={onRemove} /* Sets on remove for this component. */
          onDelete={onDelete} /* Sets on delete for this component. */
          onDeleteAll={onDeleteAll} /* Sets on delete all for this component. */
          setSignupOpen={setSignupOpen} /* Sets set signup open for this component. */
          setLoginOpen={setLoginOpen} /* Sets set login open for this component. */
          anchorEl={anchorEl} /* Tells the menu which element it should open beside. */
          handleLogoutClick={handleLogoutClick} /* Sets handle logout click for this component. */
          handleCloseLogout={handleCloseLogout} /* Sets handle close logout for this component. */
          handleLogoutRequest={handleLogoutRequest} /* Sets handle logout request for this component. */
        />
      )}
      <Switch /* Shows the first route that matches the URL. */>
        <Route /* Connects a URL path to page content. */ path="/products" /* Chooses the route that this page matches. */>
          <ProductsPage /* Creates products page for this part of the page. */ onAdd={onAdd} /* Sets on add for this component. */ />
        </Route /* Closes route after its child content. */>
        <Route /* Connects a URL path to page content. */ path="/orders" /* Chooses the route that this page matches. */>
          <OrdersPage /* Creates orders page for this part of the page. */ />
        </Route /* Closes route after its child content. */>
        <Route /* Connects a URL path to page content. */ path="/member-page" /* Chooses the route that this page matches. */>
          <UserPage /* Creates user page for this part of the page. */ />
        </Route /* Closes route after its child content. */>
        <Route /* Connects a URL path to page content. */ path="/help" /* Chooses the route that this page matches. */>
          <HelpPage /* Creates help page for this part of the page. */ />
        </Route /* Closes route after its child content. */>
        <Route /* Connects a URL path to page content. */ path="/" /* Chooses the route that this page matches. */>
          <Test /* Creates test for this part of the page. */ />
          <HomePage /* Creates home page for this part of the page. */ />
        </Route /* Closes route after its child content. */>
      </Switch /* Closes switch after its child content. */>
      <Footer /* Creates footer for this part of the page. */ />

      <AuthenticationModal /* Creates authentication modal for this part of the page. */
        signupOpen={signupOpen} /* Sets signup open for this component. */
        loginOpen={loginOpen} /* Sets login open for this component. */
        handleLoginClose={handleLoginClose} /* Sets handle login close for this component. */
        handleSignupClose={handleSignupClose} /* Sets handle signup close for this component. */
      />
    </> // Continues the current program step.
  ); // Closes the current expression or group.
} // Closes the current function, condition, or object.

export default App; // Makes this the main value other files receive when they import this file.

// For test purposes!
// Test 2
