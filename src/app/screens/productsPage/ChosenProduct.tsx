import { useEffect, useRef, useState } from "react"; // React hooks hold page state, run API requests, and keep a reference to the photo slider.
import { Box, Button, Container, Stack } from "@mui/material"; // Layout and button components used to build the details screen.
import { Link, useParams } from "react-router-dom"; // Link returns to the menu; useParams reads the product ID from the URL.
import { Swiper, SwiperSlide } from "swiper/react"; // Swiper displays each product photo as a slide.
import Rating from "@mui/material/Rating"; // Shows the product's rating stars.
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye"; // Icon displayed beside the product view count.
import { useDispatch, useSelector } from "react-redux"; // Redux hooks dispatch loaded data and read stored data.
import type { CartItem } from "../../../lib/data/cart"; // Shared cart item type used by the basket hook.
import { serverApi } from "../../../lib/config"; // Backend base URL used to build uploaded-photo URLs.
import ProductService from "../../services/ProductService"; // Makes requests for product data.
import MemberService from "../../services/MemberService"; // Makes requests for restaurant/member data.
import { setChosenProduct, setRestaurant } from "./slice"; // Redux actions that save the product and restaurant responses.
import { // Brings a module or named value into this file so the code can use it.
  retrieveChosenProduct, // Brings a module or named value into this file so the code can use it.
  retrieveProducts, // Brings a module or named value into this file so the code can use it.
  retrieveRestaurant, // Brings a module or named value into this file so the code can use it.
} from "./selector"; // Selectors read the product, menu products, and restaurant from Redux.
import "swiper/css"; // Loads Swiper's base styles so slides and controls display correctly.

// This is the small part of Swiper's API that this page uses for its custom arrows.
type SwiperInstance = { // Defines swiper instance, a named data shape or group of allowed values.
  slidePrev: () => void; // Move the gallery to the previous photo.
  slideNext: () => void; // Move the gallery to the next photo.
}; // Closes the current function, condition, or object.

interface ChosenProductProps { // Defines chosen product props, a named data shape or group of allowed values.
  onAdd: (input: Omit<CartItem, "quantity">) => void; // Sets on add to (input: Omit<CartItem, "quantity">) => voi.
} // Closes the current function, condition, or object.

export default function ChosenProduct({ onAdd }: ChosenProductProps) { // Makes this the main value other files receive when they import this file.
  const { productId } = useParams<{ productId: string }>(); // Read the chosen product's ID from a URL such as /products/abc123.
  const [added, setAdded] = useState(false); // Tracks whether this page has added this product to the basket.
  const [loading, setLoading] = useState(true); // Prevents a premature "Product not found" message while the API request is pending.
  const swiperRef = useRef<SwiperInstance | null>(null); // Keeps the slider instance available to the custom arrow buttons.
  const dispatch = useDispatch(); // Provides the function used to save API results in Redux.
  const chosenProduct = useSelector(retrieveChosenProduct); // Reads the last product detail saved in Redux.
  const products = useSelector(retrieveProducts); // Reads the current menu results, useful immediately after navigating from the menu.
  // Use the matching detail record first; otherwise use the matching menu result.
  const product = // Stores the selected product data.
    chosenProduct?._id === productId // Sets the value used by the following code.
      ? chosenProduct // Continues the current program step.
      : products.find((item) => item._id === productId) ?? null; // Looks for the first list item that matches this check.
  const restaurant = useSelector(retrieveRestaurant); // Reads the restaurant name and phone number saved in Redux.

  useEffect(() => { // Sets the value used by the following code.
    // A missing ID means there is no product URL to request.
    if (!productId) { // Checks this condition and enters the next block when it is true.
      setLoading(false); // Updates React state so the screen can redraw with the new value.
      return; // Sends this value back to the function caller.
    } // Closes the current function, condition, or object.

    setLoading(true); // Mark this product request as in progress.

    const productService = new ProductService(); // Create the service that talks to the product API.
    productService // Displays “productService” as page text.
      .getProduct(productId) // Fetch this product by ID; this also works after a browser refresh clears Redux.
      .then((data) => { // Runs the next step after this promise succeeds.
        dispatch(setChosenProduct(data)); // Put the returned product into Redux so the page can render its fields.
      }) // Closes the current block and finishes the surrounding call.
      .catch((err) => { // Runs the next step if this promise fails.
        console.log(err); // Show request failures in the browser console for diagnosis.
      }) // Closes the current block and finishes the surrounding call.
      .finally(() => setLoading(false)); // Stop showing the loading state whether the request succeeds or fails.

    const memberService = new MemberService(); // Create the service that loads the restaurant profile.
    memberService // Displays “memberService” as page text.
      .getRestaurant() // Request restaurant name and phone number from the backend.
      .then((data) => dispatch(setRestaurant(data))) // Save that response in Redux for the detail panel.
      .catch((err) => console.log(err)); // Log restaurant lookup errors without blocking the product details.
  }, [productId, dispatch]); // Re-run these requests if the URL product ID changes.

  // Show this while no cached product exists and the backend is still responding.
  if (!product && loading) { // Checks this condition and enters the next block when it is true.
    return ( // Sends this value back to the function caller.
      <div /* Groups page content. */ className="chosen-product" /* Applies the CSS class used to style this element. */>
        <Box /* Creates a styled layout container. */ className="title" /* Applies the CSS class used to style this element. */>Loading product details… {/* Shows this text to the user: Loading product details… */}</Box /* Closes box after its child content. */>
      </div /* Closes div after its child content. */>
    ); // Closes the current expression or group.
  } // Closes the current function, condition, or object.

  // Show a fallback only after loading has finished and there is still no matching product.
  if (!product) { // Checks this condition and enters the next block when it is true.
    return ( // Sends this value back to the function caller.
      <div /* Groups page content. */ className="chosen-product" /* Applies the CSS class used to style this element. */>
        <Box /* Creates a styled layout container. */ className="title" /* Applies the CSS class used to style this element. */>Product not found {/* Shows this text to the user: Product not found */}</Box /* Closes box after its child content. */>
        <Link /* Creates a link to another page. */ to="/products" /* Chooses the destination page for this link. */>Back to menu {/* Shows this text to the user: Back to menu */}</Link /* Closes link after its child content. */>
      </div /* Closes div after its child content. */>
    ); // Closes the current expression or group.
  } // Closes the current function, condition, or object.

  // Convert each stored image path into a browser URL; absolute URLs are already usable.
  const productPhotos = (product.productImages ?? []).map((image) => // Stores the selected product image URLs.
    image.startsWith("http") // Continues the current program step.
      ? image // Continues the current program step.
      : `${serverApi}/${image.replace(/^\/+/, "")}`, // Continues the current program step.
  ); // Closes the current expression or group.
  const mainImage = productPhotos[0] ?? ""; // Use the first photo as the basket thumbnail, or an empty string if there are no photos.

  return ( // Sends this value back to the function caller.
    <div /* Groups page content. */ className="chosen-product" /* Applies the CSS class used to style this element. */>
      {/* Page heading and two-column product detail layout. */}
      <Box /* Creates a styled layout container. */ className="title" /* Applies the CSS class used to style this element. */>Product Detail {/* Shows this text to the user: Product Detail */}</Box /* Closes box after its child content. */>
      <Container /* Centers content within a page width. */ className="product-container" /* Applies the CSS class used to style this element. */>
        <Stack /* Arranges its children in a row or column. */ className="chosen-product-slider" /* Applies the CSS class used to style this element. */>
          <Swiper /* Creates a swipeable image gallery. */
            loop={productPhotos.length > 1} /* Lets the photo slider wrap around. */
            className="swiper-area" /* Applies the CSS class used to style this element. */
            onSwiper={(swiper) => {
              swiperRef.current = swiper; // Save Swiper so the external arrow buttons can control it.
            }} /* Runs when the photo slider is ready. */
          >
            {/* Turn each image stored for this product into one slide. */}
            {productPhotos.map((photo, index) => (
              <SwiperSlide /* Shows one gallery image. */ key={`${photo}-${index}`} /* Gives this list item a stable identity for React. */>
                <img /* Shows an image. */
                  className="slider-image" /* Applies the CSS class used to style this element. */
                  src={photo} /* Chooses the image source. */
                  alt={`${product.productName}, view ${index + 1}`} /* Describes the image for screen readers. */
                />
              </SwiperSlide /* Closes swiper slide after its child content. */>
            ))}
          </Swiper /* Closes swiper after its child content. */>
          {productPhotos.length > 1 && (
            <>{/* Groups these children without adding a new HTML element. */}
              {/* Arrows are useful only when the product has multiple photos. */}
              <button /* Creates button for this part of the page. */
                type="button" /* Chooses the kind of input or element. */
                className="product-photo-arrow product-photo-arrow-prev" /* Applies the CSS class used to style this element. */
                aria-label="Previous photo" /* Gives assistive technology a clear name for this control. */
                onClick={() => swiperRef.current?.slidePrev()} /* Runs this handler when the user clicks. */
              >
                ‹
               {/* Shows this text to the user: ‹ */}</button /* Closes button after its child content. */>
              <button /* Creates button for this part of the page. */
                type="button" /* Chooses the kind of input or element. */
                className="product-photo-arrow product-photo-arrow-next" /* Applies the CSS class used to style this element. */
                aria-label="Next photo" /* Gives assistive technology a clear name for this control. */
                onClick={() => swiperRef.current?.slideNext()} /* Runs this handler when the user clicks. */
              >
                ›
               {/* Shows this text to the user: › */}</button /* Closes button after its child content. */>
            </>
          )}
        </Stack /* Closes stack after its child content. */>
        <Stack /* Arranges its children in a row or column. */ className="chosen-product-info" /* Applies the CSS class used to style this element. */>
          <Box /* Creates a styled layout container. */ className="info-box" /* Applies the CSS class used to style this element. */>
            {/* Product and restaurant values below come from API data, not hardcoded product records. */}
            <strong /* Creates strong for this part of the page. */ className="product-name" /* Applies the CSS class used to style this element. */>{product.productName}</strong /* Closes strong after its child content. */>
            <span /* Groups a short piece of text. */ className="resto-name" /* Applies the CSS class used to style this element. */>
              {restaurant?.memberNick ?? "Burak Restaurant"}
            </span /* Closes span after its child content. */>
            {restaurant?.memberPhone && (
              <a /* Creates a for this part of the page. */ className="resto-phone" /* Applies the CSS class used to style this element. */ href={`tel:${restaurant.memberPhone}`} /* Sets href for this component. */>
                {restaurant.memberPhone}
              </a /* Closes a after its child content. */>
            )}
            <Box /* Creates a styled layout container. */ className="rating-box" /* Applies the CSS class used to style this element. */>
              <Rating /* Creates rating for this part of the page. */
                name="product-rating" /* Sets name for this component. */
                defaultValue={2.5} /* Sets default value for this component. */
                precision={0.5} /* Sets the step size used by the rating control. */
                readOnly /* Shows the rating without allowing edits. */
              />
              {/* Show the database view count; use zero if the API omitted it. */}
              <div /* Groups page content. */ className="evaluation-box" /* Applies the CSS class used to style this element. */>
                <div /* Groups page content. */ className="product-view" /* Applies the CSS class used to style this element. */>
                  <RemoveRedEyeIcon /* Creates remove red eye icon for this part of the page. */ sx={{ mr: "10px" }} /* Sets the inline Material UI styles. */ />
                  <span /* Groups a short piece of text. */>{product.productViews ?? 0}</span /* Closes span after its child content. */>
                </div /* Closes div after its child content. */>
              </div /* Closes div after its child content. */>
            </Box /* Closes box after its child content. */>
            {/* Prefer the product's own description, with a readable fallback if it is blank. */}
            <p /* Shows paragraph text. */ className="product-desc" /* Applies the CSS class used to style this element. */>
              {product.productDesc ||
                `A delicious ${product.productName.toLowerCase()} made fresh by Burak Restaurant.`}
            </p /* Closes p after its child content. */>
            {/* Price and basket action use the same product record loaded above. */}
            <div /* Groups page content. */ className="product-divider" /* Applies the CSS class used to style this element. */ />
            <div /* Groups page content. */ className="product-price" /* Applies the CSS class used to style this element. */>
              <span /* Groups a short piece of text. */>Price: {/* Shows this text to the user: Price: */}</span /* Closes span after its child content. */>
              <span /* Groups a short piece of text. */>$ {/* Shows this text to the user: $ */}{product.productPrice}</span /* Closes span after its child content. */>
            </div /* Closes div after its child content. */>
            <div /* Groups page content. */ className="button-box" /* Applies the CSS class used to style this element. */>
              <Button /* Creates a clickable button. */
                variant="contained" /* Chooses the visual style of the control. */
                onClick={() => {
                  onAdd({
                    id: product._id,
                    name: product.productName,
                    price: product.productPrice,
                    image: mainImage,
                  });
                  setAdded(true);
                }} /* Runs this handler when the user clicks. */
              >
                {added ? "Added to Basket" : "Add To Basket"}
              </Button /* Closes button after its child content. */>
            </div /* Closes div after its child content. */>
          </Box /* Closes box after its child content. */>
        </Stack /* Closes stack after its child content. */>
      </Container /* Closes container after its child content. */>
    </div /* Closes div after its child content. */>
  ); // Closes the current expression or group.
} // Closes the current function, condition, or object.
