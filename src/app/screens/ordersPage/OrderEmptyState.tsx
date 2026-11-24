type OrderEmptyStateProps = { // Defines order empty state props, a named data shape or group of allowed values.
  status: "paused" | "process" | "finished"; // Sets status to "paused" | "process" | "finished".
}; // Closes the current function, condition, or object.

const statusLabels = { // Creates status labels so the next steps can use this value.
  paused: "paused", // Sets paused to "paused".
  process: "in process", // Sets process to "in process".
  finished: "finished", // Sets finished to "finished".
}; // Closes the current function, condition, or object.

export default function OrderEmptyState({ status }: OrderEmptyStateProps) { // Makes this the main value other files receive when they import this file.
  return ( // Sends this value back to the function caller.
    <div /* Groups page content. */ className="order-empty-state" /* Applies the CSS class used to style this element. */>
      <img /* Shows an image. */ src="/icons/noimage-list.svg" /* Chooses the image source. */ alt={`No ${statusLabels[status]} orders`} /* Describes the image for screen readers. */ />
    </div /* Closes div after its child content. */>
  ); // Closes the current expression or group.
} // Closes the current function, condition, or object.
