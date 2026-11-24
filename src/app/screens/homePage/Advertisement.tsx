import React from "react"; // Brings a module or named value into this file so the code can use it.

export default function Advertisement() { // Makes this the main value other files receive when they import this file.
  return ( // Sends this value back to the function caller.
    <div /* Groups page content. */ className="ads-restaurant-frame" /* Applies the CSS class used to style this element. */>
      <video /* Creates video for this part of the page. */
        className={"ads-video"} /* Applies the CSS class used to style this element. */
        autoPlay={true} /* Sets auto play for this component. */
        loop /* Lets the photo slider wrap around. */
        muted /* Sets muted for this component. */
        playsInline /* Sets plays inline for this component. */
        data-video-media="" /* Sets data video media for this component. */
      >
        <source /* Creates source for this part of the page. */ type="video/mp4" /* Chooses the kind of input or element. */ src="video/burak-ads.mp4" /* Chooses the image source. */ />
      </video /* Closes video after its child content. */>
    </div /* Closes div after its child content. */>
  ); // Closes the current expression or group.
} // Closes the current function, condition, or object.