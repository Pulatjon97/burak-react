import OrderCard from "./OrderCard"; // Brings a module or named value into this file so the code can use it.
import { pausedOrderSamples } from "./orderTypes"; // Brings a module or named value into this file so the code can use it.
import OrderEmptyState from "./OrderEmptyState"; // Brings a module or named value into this file so the code can use it.

export default function PausedOrders() { // Makes this the main value other files receive when they import this file.
  if (pausedOrderSamples.length === 0) return <OrderEmptyState /* Creates order empty state for this part of the page. */ status="paused" /* Sets status for this component. */ />;

  return ( // Sends this value back to the function caller.
    <div /* Groups page content. */ className="orders-list" /* Applies the CSS class used to style this element. */>
      {pausedOrderSamples.map((order) => (
        <OrderCard /* Creates order card for this part of the page. */ key={order.id} /* Gives this list item a stable identity for React. */ order={order} /* Sets order for this component. */ status="paused" /* Sets status for this component. */ />
      ))}
    </div /* Closes div after its child content. */>
  ); // Closes the current expression or group.
} // Closes the current function, condition, or object.
