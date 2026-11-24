import React, { useEffect, useMemo, useState } from "react"; // Brings a module or named value into this file so the code can use it.
import { useHistory } from "react-router-dom"; // Brings a module or named value into this file so the code can use it.
import { // Brings a module or named value into this file so the code can use it.
  Badge, // Brings a module or named value into this file so the code can use it.
  Box, // Brings a module or named value into this file so the code can use it.
  Button, // Brings a module or named value into this file so the code can use it.
  Pagination, // Brings a module or named value into this file so the code can use it.
  PaginationItem, // Brings a module or named value into this file so the code can use it.
  Stack, // Brings a module or named value into this file so the code can use it.
} from "@mui/material"; // Brings a module or named value into this file so the code can use it.
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn"; // Brings a module or named value into this file so the code can use it.
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye"; // Brings a module or named value into this file so the code can use it.
import ArrowBackIcon from "@mui/icons-material/ArrowBack"; // Brings a module or named value into this file so the code can use it.
import ArrowForwardIcon from "@mui/icons-material/ArrowForward"; // Brings a module or named value into this file so the code can use it.
import type { CartItem } from "../../../lib/data/cart"; // Brings a module or named value into this file so the code can use it.
import "../../../css/products.css"; // Brings a module or named value into this file so the code can use it.

import { useDispatch, useSelector } from "react-redux"; // Brings a module or named value into this file so the code can use it.
import { Dispatch } from "@reduxjs/toolkit"; // Brings a module or named value into this file so the code can use it.
import { setProducts } from "./slice"; // Brings a module or named value into this file so the code can use it.
import { createSelector } from "reselect"; // Brings a module or named value into this file so the code can use it.
import { retrieveProducts } from "./selector"; // Brings a module or named value into this file so the code can use it.
import { Product, ProductInquiry } from "../../../lib/types/product"; // Brings a module or named value into this file so the code can use it.
import ProductService from "../../services/ProductService"; // Brings a module or named value into this file so the code can use it.
import { ProductCollection } from "../../../lib/enums/product.enum"; // Brings a module or named value into this file so the code can use it.
import { serverApi } from "../../../lib/config"; // Brings a module or named value into this file so the code can use it.

/** REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({ // Creates action dispatch so the next steps can use this value.
  setProducts: (data: Product[]) => dispatch(setProducts(data)), // Sends an action to Redux to update shared state.
}); // Closes the current block and finishes the surrounding call.

const productsRetriever = createSelector(retrieveProducts, (products) => ({ // Creates products retriever so the next steps can use this value.
  products, // Displays “products,” as page text.
})); // Closes the current block and finishes the surrounding call.

const familyBrands = [ // Creates family brands so the next steps can use this value.
  { name: "CZN Burak Gurme", image: "/img/gurme.webp" }, // Continues the current program step.
  { name: "CZN Burak Seafood", image: "/img/seafood.webp" }, // Continues the current program step.
  { name: "CZN Burak Sweets", image: "/img/sweets.webp" }, // Continues the current program step.
  { name: "CZN Burak Doner", image: "/img/doner.webp" }, // Continues the current program step.
]; // Closes the current expression or group.
interface ProductsProps { // Defines products props, a named data shape or group of allowed values.
  onAdd: (input: Omit<CartItem, "quantity">) => void; // Sets on add to (input: Omit<CartItem, "quantity">) => voi.
} // Closes the current function, condition, or object.

export default function Products({ onAdd }: ProductsProps) { // Makes this the main value other files receive when they import this file.
  const dispatch = useDispatch(); // Stores the Redux action sender.
  const { setProducts } = useMemo(() => actionDispatch(dispatch), [dispatch]); // Sets the value used by the following code.
  const { products } = useSelector(productsRetriever); // Sets the value used by the following code.
  const [productSearch, setProductSearch] = useState<ProductInquiry>({ // Stores a React value and the function that updates it; changing it redraws the screen.
    page: 1, // Sets page to 1.
    limit: 8, // Sets limit to 8.
    order: "createdAt", // Sets order to "createdAt".
    productCollection: ProductCollection.DISH, // Stores the product category. Its value comes from ProductCollection.DISH.
    search: "", // Sets search to "".
  }); // Closes the current block and finishes the surrounding call.
  const [searchText, setSearchText] = useState<string>(""); // Stores a React value and the function that updates it; changing it redraws the screen.
  const history = useHistory(); // Creates history so the next steps can use this value.

  useEffect(() => { // Sets the value used by the following code.
    const product = new ProductService(); // Stores the selected product data.
    product // Displays “product” as page text.
      .getProducts(productSearch) // Continues the current program step.
      .then((data) => setProducts(data)) // Runs the next step after this promise succeeds.
      .catch((err) => console.log(err)); // Runs the next step if this promise fails.
  }, [productSearch, setProducts]); // Continues the current program step.

  const [activeCategory, setActiveCategory] = useState("Dish"); // Stores a React value and the function that updates it; changing it redraws the screen.
  const [query, setQuery] = useState(""); // Stores a React value and the function that updates it; changing it redraws the screen.
  const [sortByPrice, setSortByPrice] = useState(false); // Stores a React value and the function that updates it; changing it redraws the screen.
  const [sortByViews, setSortByViews] = useState(false); // Stores a React value and the function that updates it; changing it redraws the screen.
  const [cartStatus, setCartStatus] = useState(""); // Stores a React value and the function that updates it; changing it redraws the screen.

  useEffect(() => { // Sets the value used by the following code.
    if (searchText === "") { // Checks this condition and enters the next block when it is true.
      productSearch.search = ""; // Sets the value used by the following code.
      setProductSearch({ ...productSearch }); // Updates React state so the screen can redraw with the new value.
    } // Closes the current function, condition, or object.
  }, [searchText]); // Continues the current program step.

  /** HANDLERS **/
  const searchCollectionHandler = (collection: ProductCollection) => { // Creates search collection handler so the next steps can use this value.
    productSearch.page = 1; // Sets the value used by the following code.
    productSearch.productCollection = collection; // Sets the value used by the following code.
    setProductSearch({ ...productSearch, search: query.trim() }); // Updates React state so the screen can redraw with the new value.
  }; // Closes the current function, condition, or object.

  const searchOrderHandler = (order: ProductInquiry["order"]) => { // Creates search order handler so the next steps can use this value.
    setSortByPrice(order === "productPrice"); // Updates React state so the screen can redraw with the new value.
    setSortByViews(order === "productViews"); // Updates React state so the screen can redraw with the new value.
    productSearch.page = 1; // Sets the value used by the following code.
    productSearch.order = order; // Sets the value used by the following code.
    setProductSearch({ ...productSearch }); // Updates React state so the screen can redraw with the new value.
  }; // Closes the current function, condition, or object.

  const searchProductHandler = () => { // Creates search product handler so the next steps can use this value.
    productSearch.page = 1; // Sets the value used by the following code.
    productSearch.search = searchText.trim(); // Sets the value used by the following code.
    setProductSearch({ ...productSearch }); // Updates React state so the screen can redraw with the new value.
  }; // Closes the current function, condition, or object.

  const paginationHandler = ( // Creates pagination handler so the next steps can use this value.
    _event: React.ChangeEvent<unknown>, // Sets  event to React.ChangeEvent<unknown>.
    value: number, // Declares value with type number.
  ) => { // Sets the value used by the following code.
    productSearch.page = value; // Sets the value used by the following code.
    setProductSearch({ ...productSearch }); // Updates React state so the screen can redraw with the new value.
  }; // Closes the current function, condition, or object.

  const chooseDishHandler = (id: string) => { // Creates choose dish handler so the next steps can use this value.
    history.push(`/products/${id}`); // Continues the current program step.
  }; // Closes the current function, condition, or object.

  const visibleProducts = useMemo(() => { // Creates visible products so the next steps can use this value.
    const filtered = products.filter((product: Product) => { // Creates filtered so the next steps can use this value.
      const productCategory = { // Creates product category so the next steps can use this value.
        [ProductCollection.DISH]: "Dish", // Continues the current program step.
        [ProductCollection.SALAD]: "Salad", // Continues the current program step.
        [ProductCollection.DRINK]: "Drink", // Continues the current program step.
        [ProductCollection.DESSERT]: "Dessert", // Continues the current program step.
        [ProductCollection.OTHER]: "Other", // Continues the current program step.
      }[product.productCollection]; // Continues the current program step.
      const matchesCategory = // Creates matches category so the next steps can use this value.
        activeCategory === "Dish" || productCategory === activeCategory; // Sets the value used by the following code.
      const matchesQuery = product.productName // Creates matches query so the next steps can use this value.
        .toLowerCase() // Continues the current program step.
        .includes(query.trim().toLowerCase()); // Continues the current program step.
      return matchesCategory && matchesQuery; // Sends this value back to the function caller.
    }); // Closes the current block and finishes the surrounding call.

    if (sortByPrice) // Checks this condition and enters the next block when it is true.
      return [...filtered].sort((a, b) => a.productPrice - b.productPrice); // Sends this value back to the function caller.
    if (sortByViews) // Checks this condition and enters the next block when it is true.
      return [...filtered].sort( // Sends this value back to the function caller.
        (a, b) => (b.productViews ?? 0) - (a.productViews ?? 0), // Sets the value used by the following code.
      ); // Closes the current expression or group.
    return filtered; // Sends this value back to the function caller.
  }, [products, activeCategory, query, sortByPrice, sortByViews]); // Continues the current program step.

  const paginatedProducts = visibleProducts; // Creates paginated products so the next steps can use this value.

  return ( // Sends this value back to the function caller.
    <div /* Groups page content. */ className={"products"} /* Applies the CSS class used to style this element. */>
      <main /* Creates main for this part of the page. */ className="products-page" /* Applies the CSS class used to style this element. */>
        <section /* Creates section for this part of the page. */
          className="products-catalog" /* Applies the CSS class used to style this element. */
          aria-labelledby="restaurant-title" /* Connects this control to its visible title. */
        >
          <div /* Groups page content. */ className="products-topline" /* Applies the CSS class used to style this element. */>
            <h1 /* Shows the main heading. */ id="restaurant-title" /* Gives the element a unique identifier. */>Burak Restaurant {/* Shows this text to the user: Burak Restaurant */}</h1 /* Closes h1 after its child content. */>
            <label /* Names a form input. */ className="product-search" /* Applies the CSS class used to style this element. */>
              <span /* Groups a short piece of text. */ className="sr-only" /* Applies the CSS class used to style this element. */>Search menu {/* Shows this text to the user: Search menu */}</span /* Closes span after its child content. */>
              <input /* Creates an input field. */
                type="search" /* Chooses the kind of input or element. */
                placeholder="Type here" /* Sets placeholder for this component. */
                value={searchText} /* Sets the value shown or submitted by this control. */
                onChange={(event) => setSearchText(event.target.value)} /* Runs this handler when the input changes. */
                onKeyDown={(event) => {
                  console.log(event.key);
                  if (event.key === "Enter") {
                    searchProductHandler();
                  }
                }} /* Runs this handler when the user presses a key. */
              />
              <button /* Creates button for this part of the page. */
                type="button" /* Chooses the kind of input or element. */
                aria-label="Search menu" /* Gives assistive technology a clear name for this control. */
                onClick={searchProductHandler} /* Runs this handler when the user clicks. */
              >
                <span /* Groups a short piece of text. */>Search {/* Shows this text to the user: Search */}</span /* Closes span after its child content. */>
                <span /* Groups a short piece of text. */ aria-hidden="true" /* Sets aria hidden for this component. */>⌕ {/* Shows this text to the user: ⌕ */}</span /* Closes span after its child content. */>
              </button /* Closes button after its child content. */>
            </label /* Closes label after its child content. */>
          </div /* Closes div after its child content. */>

          <div /* Groups page content. */ className="products-layout" /* Applies the CSS class used to style this element. */>
            <nav /* Creates nav for this part of the page. */ className="category-rail" /* Applies the CSS class used to style this element. */ aria-label="Menu categories" /* Gives assistive technology a clear name for this control. */>
              {[
                ["Dish", ProductCollection.DISH],
                ["Salad", ProductCollection.SALAD],
                ["Drink", ProductCollection.DRINK],
                ["Dessert", ProductCollection.DESSERT],
                ["Other", ProductCollection.OTHER],
              ].map(([category, collection]) => (
                <Button /* Creates a clickable button. */
                  type="button" /* Chooses the kind of input or element. */
                  key={category} /* Gives this list item a stable identity for React. */
                  variant="contained" /* Chooses the visual style of the control. */
                  color={
                    productSearch.productCollection === collection
                      ? "primary"
                      : "secondary"
                  } /* Sets color for this component. */
                  onClick={() => {
                    setActiveCategory(category as string);
                    searchCollectionHandler(collection as ProductCollection);
                  }} /* Runs this handler when the user clicks. */
                  aria-pressed={productSearch.productCollection === collection} /* Sets aria pressed for this component. */
                >
                  {category}
                </Button /* Closes button after its child content. */>
              ))}
            </nav /* Closes nav after its child content. */>

            <div /* Groups page content. */ className="products-content" /* Applies the CSS class used to style this element. */>
              <div /* Groups page content. */ className="products-toolbar" /* Applies the CSS class used to style this element. */ aria-label="Sort menu items" /* Gives assistive technology a clear name for this control. */>
                <button /* Creates button for this part of the page. */
                  type="button" /* Chooses the kind of input or element. */
                  className={
                    productSearch.order === "createdAt" ? "active" : ""
                  } /* Applies the CSS class used to style this element. */
                  onClick={() => searchOrderHandler("createdAt")} /* Runs this handler when the user clicks. */
                >
                  New
                 {/* Shows this text to the user: New */}</button /* Closes button after its child content. */>
                <button /* Creates button for this part of the page. */
                  type="button" /* Chooses the kind of input or element. */
                  className={
                    productSearch.order === "productPrice" ? "active" : ""
                  } /* Applies the CSS class used to style this element. */
                  onClick={() => searchOrderHandler("productPrice")} /* Runs this handler when the user clicks. */
                >
                  Price
                 {/* Shows this text to the user: Price */}</button /* Closes button after its child content. */>
                <button /* Creates button for this part of the page. */
                  type="button" /* Chooses the kind of input or element. */
                  className={
                    productSearch.order === "productViews" ? "active" : ""
                  } /* Applies the CSS class used to style this element. */
                  onClick={() => searchOrderHandler("productViews")} /* Runs this handler when the user clicks. */
                >
                  Views
                 {/* Shows this text to the user: Views */}</button /* Closes button after its child content. */>
              </div /* Closes div after its child content. */>

              <div /* Groups page content. */ className="product-grid" /* Applies the CSS class used to style this element. */>
                {visibleProducts.length !== 0 ? (
                  paginatedProducts.map((product: Product) => {
                    const firstImage = product.productImages?.[0] ?? "";
                    const imagePath = firstImage.startsWith("http")
                      ? firstImage
                      : firstImage
                        ? `${serverApi}/${firstImage.replace(/^\/+/, "")}`
                        : "";
                    const sizeVolume =
                      product.productCollection === ProductCollection.DRINK
                        ? product.productVolume
                          ? `${product.productVolume} litre`
                          : ""
                        : product.productSize
                          ? `${product.productSize} size`
                          : "Normal size";

                    return (
                      <Stack /* Arranges its children in a row or column. */
                        component="article" /* Chooses the underlying HTML element. */
                        className="product-card" /* Applies the CSS class used to style this element. */
                        key={product._id} /* Gives this list item a stable identity for React. */
                        tabIndex={0} /* Makes this item reachable by keyboard focus. */
                        aria-label={`${product.productName}, ${product.productPrice}`} /* Gives assistive technology a clear name for this control. */
                        onClick={() => chooseDishHandler(product._id)} /* Runs this handler when the user clicks. */
                        onKeyDown={(event) => {
                          if (
                            event.target === event.currentTarget &&
                            event.key === "Enter"
                          ) {
                            chooseDishHandler(product._id);
                          }
                        }} /* Runs this handler when the user presses a key. */
                      >
                        <Stack /* Arranges its children in a row or column. */
                          className="product-img" /* Applies the CSS class used to style this element. */
                          role="img" /* Describes the element type for assistive technology. */
                          aria-label={product.productName} /* Gives assistive technology a clear name for this control. */
                          sx={{
                            backgroundImage: imagePath
                              ? `url(${imagePath})`
                              : "none",
                          }} /* Sets the inline Material UI styles. */
                        >
                          <div /* Groups page content. */ className="product-sale" /* Applies the CSS class used to style this element. */>{sizeVolume}</div /* Closes div after its child content. */>
                          <Box /* Creates a styled layout container. */ className="product-hover-actions" /* Applies the CSS class used to style this element. */>
                            <Button /* Creates a clickable button. */
                              type="button" /* Chooses the kind of input or element. */
                              className="shop-btn" /* Applies the CSS class used to style this element. */
                              aria-label={`Add ${product.productName} to basket`} /* Gives assistive technology a clear name for this control. */
                              onClick={(event) => {
                                event.stopPropagation();
                                onAdd({
                                  id: product._id,
                                  name: product.productName,
                                  price: product.productPrice,
                                  image: imagePath,
                                });
                                setCartStatus(
                                  `${product.productName} added to basket`,
                                );
                              }} /* Runs this handler when the user clicks. */
                            >
                              <img /* Shows an image. */
                                src="/icons/shopping-cart.svg" /* Chooses the image source. */
                                style={{ display: "flex" }} /* Sets style for this component. */
                                alt="" /* Describes the image for screen readers. */
                              />
                            </Button /* Closes button after its child content. */>
                            <Button /* Creates a clickable button. */
                              type="button" /* Chooses the kind of input or element. */
                              className="view-btn" /* Applies the CSS class used to style this element. */
                              aria-label={`${product.productViews ?? 0} views`} /* Gives assistive technology a clear name for this control. */
                              onClick={(event) => event.stopPropagation()} /* Runs this handler when the user clicks. */
                            >
                              <Badge /* Creates badge for this part of the page. */
                                badgeContent={product.productViews ?? 0} /* Sets badge content for this component. */
                                color="secondary" /* Sets color for this component. */
                              >
                                <RemoveRedEyeIcon /* Creates remove red eye icon for this part of the page. */
                                  sx={{
                                    color:
                                      (product.productViews ?? 0) === 0
                                        ? "gray"
                                        : "white",
                                  }} /* Sets the inline Material UI styles. */
                                />
                              </Badge /* Closes badge after its child content. */>
                            </Button /* Closes button after its child content. */>
                          </Box /* Closes box after its child content. */>
                        </Stack /* Closes stack after its child content. */>
                        <Box /* Creates a styled layout container. */ className="product-desc" /* Applies the CSS class used to style this element. */>
                          <span /* Groups a short piece of text. */ className="product-title" /* Applies the CSS class used to style this element. */>
                            {product.productName}
                          </span /* Closes span after its child content. */>
                          <Box /* Creates a styled layout container. */ className="product-price" /* Applies the CSS class used to style this element. */>
                            <MonetizationOnIcon /* Creates monetization on icon for this part of the page. */ aria-hidden="true" /* Sets aria hidden for this component. */ />
                            <span /* Groups a short piece of text. */>{product.productPrice}</span /* Closes span after its child content. */>
                          </Box /* Closes box after its child content. */>
                        </Box /* Closes box after its child content. */>
                      </Stack /* Closes stack after its child content. */>
                    );
                  })
                ) : (
                  <p /* Shows paragraph text. */ className="no-products" /* Applies the CSS class used to style this element. */>
                    No products found on page  {/* Shows this text to the user: No products found on page */}{productSearch.page}. Try another
                    page or category.
                   {/* Shows this text to the user: . Try another page or category. */}</p /* Closes p after its child content. */>
                )}
              </div /* Closes div after its child content. */>
              <span /* Groups a short piece of text. */ className="sr-only" /* Applies the CSS class used to style this element. */ aria-live="polite" /* Sets aria live for this component. */>
                {cartStatus}
              </span /* Closes span after its child content. */>
              <Stack /* Arranges its children in a row or column. */ className="products-pagination pagination-section" /* Applies the CSS class used to style this element. */>
                <Pagination /* Creates pagination for this part of the page. */
                  count={
                    products.length !== 0
                      ? productSearch.page + 1
                      : productSearch.page
                  } /* Sets count for this component. */
                  page={productSearch.page} /* Sets page for this component. */
                  onChange={paginationHandler} /* Runs this handler when the input changes. */
                  renderItem={(item) => (
                    <PaginationItem /* Creates pagination item for this part of the page. */
                      slots={{
                        previous: ArrowBackIcon,
                        next: ArrowForwardIcon,
                      }} /* Sets slots for this component. */
                      {...item} /* Passes these values into the component as props. */
                      color="secondary" /* Sets color for this component. */
                    />
                  )} /* Sets render item for this component. */
                />
              </Stack /* Closes stack after its child content. */>
            </div /* Closes div after its child content. */>
          </div /* Closes div after its child content. */>
        </section /* Closes section after its child content. */>

        <section /* Creates section for this part of the page. */
          className="family-brands" /* Applies the CSS class used to style this element. */
          aria-labelledby="family-brands-title" /* Connects this control to its visible title. */
        >
          <h2 /* Shows a section heading. */ id="family-brands-title" /* Gives the element a unique identifier. */>Our Family Brands {/* Shows this text to the user: Our Family Brands */}</h2 /* Closes h2 after its child content. */>
          <div /* Groups page content. */ className="family-brand-grid" /* Applies the CSS class used to style this element. */>
            {familyBrands.map((brand) => (
              <div /* Groups page content. */ className="family-brand" /* Applies the CSS class used to style this element. */ key={brand.name} /* Gives this list item a stable identity for React. */>
                <img /* Shows an image. */ src={brand.image} /* Chooses the image source. */ alt={brand.name} /* Describes the image for screen readers. */ loading="lazy" /* Sets loading for this component. */ />
              </div /* Closes div after its child content. */>
            ))}
          </div /* Closes div after its child content. */>
        </section /* Closes section after its child content. */>

        <section /* Creates section for this part of the page. */ className="restaurant-address" /* Applies the CSS class used to style this element. */ aria-labelledby="address-title" /* Connects this control to its visible title. */>
          <h2 /* Shows a section heading. */ id="address-title" /* Gives the element a unique identifier. */>Our address {/* Shows this text to the user: Our address */}</h2 /* Closes h2 after its child content. */>
          <iframe /* Creates iframe for this part of the page. */
            title="Map to Burak Restaurant in Downtown Dubai" /* Sets title for this component. */
            src="https://maps.google.com/maps?q=Downtown%20Dubai&t=&z=14&ie=UTF8&iwloc=&output=embed" /* Chooses the image source. */
            loading="lazy" /* Sets loading for this component. */
            referrerPolicy="no-referrer-when-downgrade" /* Sets referrer policy for this component. */
          />
        </section /* Closes section after its child content. */>
      </main /* Closes main after its child content. */>
    </div /* Closes div after its child content. */>
  ); // Closes the current expression or group.
} // Closes the current function, condition, or object.
