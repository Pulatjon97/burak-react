import { useState } from "react"; // Brings a module or named value into this file so the code can use it.
import { Box, Container, Tab, Tabs } from "@mui/material"; // Brings a module or named value into this file so the code can use it.
import LocationOnIcon from "@mui/icons-material/LocationOn"; // Brings a module or named value into this file so the code can use it.
import FinishedOrders from "./FinishedOrders"; // Brings a module or named value into this file so the code can use it.
import PausedOrders from "./PausedOrders"; // Brings a module or named value into this file so the code can use it.
import ProcessOrders from "./ProcessOrders"; // Brings a module or named value into this file so the code can use it.
import "../../../css/Order.css"; // Brings a module or named value into this file so the code can use it.

type OrderStatus = "paused" | "process" | "finished"; // Defines order status, a named data shape or group of allowed values.

export default function OrdersPage() { // Makes this the main value other files receive when they import this file.
  const [status, setStatus] = useState<OrderStatus>("paused"); // Stores a React value and the function that updates it; changing it redraws the screen.

  return ( // Sends this value back to the function caller.
    <main /* Creates main for this part of the page. */ className="orders-page" /* Applies the CSS class used to style this element. */>
      <Container /* Centers content within a page width. */ className="orders-page-container" /* Applies the CSS class used to style this element. */>
        <section /* Creates section for this part of the page. */ className="orders-main-column" /* Applies the CSS class used to style this element. */ aria-label="Your orders" /* Gives assistive technology a clear name for this control. */>
          <Tabs /* Creates tabs for this part of the page. */
            value={status} /* Sets the value shown or submitted by this control. */
            onChange={(_, nextStatus: OrderStatus) => setStatus(nextStatus)} /* Runs this handler when the input changes. */
            className="orders-tabs" /* Applies the CSS class used to style this element. */
            aria-label="Order status" /* Gives assistive technology a clear name for this control. */
          >
            <Tab /* Creates tab for this part of the page. */ value="paused" /* Sets the value shown or submitted by this control. */ label="Paused Order" /* Sets the text shown for this input. */ />
            <Tab /* Creates tab for this part of the page. */ value="process" /* Sets the value shown or submitted by this control. */ label="Process Order" /* Sets the text shown for this input. */ />
            <Tab /* Creates tab for this part of the page. */ value="finished" /* Sets the value shown or submitted by this control. */ label="Finished Orders" /* Sets the text shown for this input. */ />
          </Tabs /* Closes tabs after its child content. */>

          <Box /* Creates a styled layout container. */ className="orders-content" /* Applies the CSS class used to style this element. */ role="tabpanel" /* Describes the element type for assistive technology. */ id={`${status}-orders-panel`} /* Gives the element a unique identifier. */>
            {status === "paused" && <PausedOrders /* Creates paused orders for this part of the page. */ />}
            {status === "process" && <ProcessOrders /* Creates process orders for this part of the page. */ />}
            {status === "finished" && <FinishedOrders /* Creates finished orders for this part of the page. */ />}
          </Box /* Closes box after its child content. */>
        </section /* Closes section after its child content. */>

        <aside /* Creates aside for this part of the page. */ className="orders-sidebar" /* Applies the CSS class used to style this element. */ aria-label="Account and payment details" /* Gives assistive technology a clear name for this control. */>
          <section /* Creates section for this part of the page. */ className="orders-profile-card" /* Applies the CSS class used to style this element. */>
            <div /* Groups page content. */ className="orders-profile-summary" /* Applies the CSS class used to style this element. */>
              <img /* Shows an image. */ className="orders-avatar" /* Applies the CSS class used to style this element. */ src="/img/justin.webp" /* Chooses the image source. */ alt="Justin" /* Describes the image for screen readers. */ />
              <strong /* Creates strong for this part of the page. */>Justin {/* Shows this text to the user: Justin */}</strong /* Closes strong after its child content. */>
              <span /* Groups a short piece of text. */>User {/* Shows this text to the user: User */}</span /* Closes span after its child content. */>
            </div /* Closes div after its child content. */>
            <div /* Groups page content. */ className="orders-address" /* Applies the CSS class used to style this element. */>
              <LocationOnIcon /* Creates location on icon for this part of the page. */ aria-hidden="true" /* Sets aria hidden for this component. */ />
              <span /* Groups a short piece of text. */>South Korea, Busan {/* Shows this text to the user: South Korea, Busan */}</span /* Closes span after its child content. */>
            </div /* Closes div after its child content. */>
          </section /* Closes section after its child content. */>

          <section /* Creates section for this part of the page. */ className="orders-payment-card" /* Applies the CSS class used to style this element. */ aria-label="Saved payment method" /* Gives assistive technology a clear name for this control. */>
            <div /* Groups page content. */ className="payment-fields" /* Applies the CSS class used to style this element. */>
              <div /* Groups page content. */ className="payment-field payment-field-wide" /* Applies the CSS class used to style this element. */>Card number: **** 4090 2002 7495 {/* Shows this text to the user: Card number: **** 4090 2002 7495 */}</div /* Closes div after its child content. */>
              <div /* Groups page content. */ className="payment-field" /* Applies the CSS class used to style this element. */>07 / 24 {/* Shows this text to the user: 07 / 24 */}</div /* Closes div after its child content. */>
              <div /* Groups page content. */ className="payment-field" /* Applies the CSS class used to style this element. */>CVV: 010 {/* Shows this text to the user: CVV: 010 */}</div /* Closes div after its child content. */>
              <div /* Groups page content. */ className="payment-field payment-field-wide" /* Applies the CSS class used to style this element. */>Justin Robertson {/* Shows this text to the user: Justin Robertson */}</div /* Closes div after its child content. */>
            </div /* Closes div after its child content. */>
            <div /* Groups page content. */ className="payment-logos" /* Applies the CSS class used to style this element. */ aria-label="Accepted payment methods" /* Gives assistive technology a clear name for this control. */>
              <img /* Shows an image. */ src="/icons/western-card.svg" /* Chooses the image source. */ alt="Western Union" /* Describes the image for screen readers. */ />
              <img /* Shows an image. */ src="/icons/master-card.svg" /* Chooses the image source. */ alt="Mastercard" /* Describes the image for screen readers. */ />
              <img /* Shows an image. */ src="/icons/paypal-card.svg" /* Chooses the image source. */ alt="PayPal" /* Describes the image for screen readers. */ />
              <img /* Shows an image. */ src="/icons/visa-card.svg" /* Chooses the image source. */ alt="Visa" /* Describes the image for screen readers. */ />
            </div /* Closes div after its child content. */>
          </section /* Closes section after its child content. */>
        </aside /* Closes aside after its child content. */>
      </Container /* Closes container after its child content. */>
    </main /* Closes main after its child content. */>
  ); // Closes the current expression or group.
} // Closes the current function, condition, or object.
