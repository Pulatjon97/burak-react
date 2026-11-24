import { Box, Button } from "@mui/material"; // Brings a module or named value into this file so the code can use it.
import moment from "moment"; // Brings a module or named value into this file so the code can use it.
import type { Order } from "./orderTypes"; // Brings a module or named value into this file so the code can use it.

type OrderCardProps = { // Defines order card props, a named data shape or group of allowed values.
  order: Order; // Sets order to Order.
  status: "paused" | "process" | "finished"; // Sets status to "paused" | "process" | "finished".
}; // Closes the current function, condition, or object.

export default function OrderCard({ order, status }: OrderCardProps) { // Makes this the main value other files receive when they import this file.
  const subtotal = order.products.reduce( // Creates subtotal so the next steps can use this value.
    (sum, product) => sum + product.unitPrice * product.quantity, // Sets the value used by the following code.
    0, // Continues the current program step.
  ); // Closes the current expression or group.
  const orderTime = moment(order.placedAt).format("YY-MM-DD HH:mm"); // Creates order time so the next steps can use this value.

  return ( // Sends this value back to the function caller.
    <Box /* Creates a styled layout container. */ className="order-card" /* Applies the CSS class used to style this element. */ aria-label={`Order ${order.id}`} /* Gives assistive technology a clear name for this control. */>
      <div /* Groups page content. */ className="order-product-list" /* Applies the CSS class used to style this element. */>
        {order.products.map((product) => (
          <div /* Groups page content. */ className="order-product-row" /* Applies the CSS class used to style this element. */ key={`${order.id}-${product.name}`} /* Gives this list item a stable identity for React. */>
            <img /* Shows an image. */ src={product.image} /* Chooses the image source. */ alt={product.name} /* Describes the image for screen readers. */ className="order-product-image" /* Applies the CSS class used to style this element. */ />
            <span /* Groups a short piece of text. */ className="order-product-name" /* Applies the CSS class used to style this element. */>{product.name}</span /* Closes span after its child content. */>
            <span /* Groups a short piece of text. */ className="order-product-calculation" /* Applies the CSS class used to style this element. */>
              $ {/* Shows this text to the user: $ */}{product.unitPrice} <span /* Groups a short piece of text. */ aria-hidden="true" /* Sets aria hidden for this component. */>× {/* Shows this text to the user: × */}</span /* Closes span after its child content. */> {product.quantity}{" "}
              <span /* Groups a short piece of text. */ aria-hidden="true" /* Sets aria hidden for this component. */>= {/* Shows this text to the user: = */}</span /* Closes span after its child content. */> $ {/* Shows this text to the user: $ */}{product.unitPrice * product.quantity}
            </span /* Closes span after its child content. */>
          </div /* Closes div after its child content. */>
        ))}
      </div /* Closes div after its child content. */>

      <div /* Groups page content. */ className="order-card-footer" /* Applies the CSS class used to style this element. */>
        <div /* Groups page content. */ className="order-totals" /* Applies the CSS class used to style this element. */>
          <span /* Groups a short piece of text. */>Product price {/* Shows this text to the user: Product price */}</span /* Closes span after its child content. */>
          <span /* Groups a short piece of text. */>$ {/* Shows this text to the user: $ */}{subtotal}</span /* Closes span after its child content. */>
          <span /* Groups a short piece of text. */ className="total-symbol" /* Applies the CSS class used to style this element. */ aria-hidden="true" /* Sets aria hidden for this component. */>+ {/* Shows this text to the user: + */}</span /* Closes span after its child content. */>
          <span /* Groups a short piece of text. */>Delivery cost {/* Shows this text to the user: Delivery cost */}</span /* Closes span after its child content. */>
          <span /* Groups a short piece of text. */>$ {/* Shows this text to the user: $ */}{order.deliveryCost}</span /* Closes span after its child content. */>
          <span /* Groups a short piece of text. */ className="total-symbol" /* Applies the CSS class used to style this element. */ aria-hidden="true" /* Sets aria hidden for this component. */>= {/* Shows this text to the user: = */}</span /* Closes span after its child content. */>
          <strong /* Creates strong for this part of the page. */>Total {/* Shows this text to the user: Total */}</strong /* Closes strong after its child content. */>
          <strong /* Creates strong for this part of the page. */>$ {/* Shows this text to the user: $ */}{subtotal + order.deliveryCost}</strong /* Closes strong after its child content. */>
        </div /* Closes div after its child content. */>

        <time /* Creates time for this part of the page. */ className="order-time" /* Applies the CSS class used to style this element. */ dateTime={moment(order.placedAt).toISOString()} /* Sets date time for this component. */>
          {orderTime}
        </time /* Closes time after its child content. */>

        {status === "paused" && (
          <div /* Groups page content. */ className="order-actions" /* Applies the CSS class used to style this element. */>
            <Button /* Creates a clickable button. */ className="order-cancel-button" /* Applies the CSS class used to style this element. */ variant="contained" /* Chooses the visual style of the control. */>Cancel {/* Shows this text to the user: Cancel */}</Button /* Closes button after its child content. */>
            <Button /* Creates a clickable button. */ className="order-payment-button" /* Applies the CSS class used to style this element. */ variant="contained" /* Chooses the visual style of the control. */>Payment {/* Shows this text to the user: Payment */}</Button /* Closes button after its child content. */>
          </div /* Closes div after its child content. */>
        )}
        {status === "process" && (
          <div /* Groups page content. */ className="order-actions" /* Applies the CSS class used to style this element. */>
            <Button /* Creates a clickable button. */ className="order-verify-button" /* Applies the CSS class used to style this element. */ variant="contained" /* Chooses the visual style of the control. */>Verify to fulfil {/* Shows this text to the user: Verify to fulfil */}</Button /* Closes button after its child content. */>
          </div /* Closes div after its child content. */>
        )}
      </div /* Closes div after its child content. */>
    </Box /* Closes box after its child content. */>
  ); // Closes the current expression or group.
} // Closes the current function, condition, or object.
