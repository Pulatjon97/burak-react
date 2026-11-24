import React, { useState } from "react"; // Brings a module or named value into this file so the code can use it.
import { Box, Button, IconButton, Badge, Menu, Stack } from "@mui/material"; // Brings a module or named value into this file so the code can use it.
import CancelIcon from "@mui/icons-material/Cancel"; // Brings a module or named value into this file so the code can use it.
import DeleteForeverIcon from "@mui/icons-material/DeleteForever"; // Brings a module or named value into this file so the code can use it.
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart"; // Brings a module or named value into this file so the code can use it.
import { CartItem } from "../../../lib/data/cart"; // Brings a module or named value into this file so the code can use it.
import { serverApi } from "../../../lib/config"; // Brings a module or named value into this file so the code can use it.

interface BasketProps { // Defines basket props, a named data shape or group of allowed values.
  cartItems: CartItem[]; // Sets cart items to CartItem[].
  onAdd: (input: Omit<CartItem, "quantity">) => void; // Sets on add to (input: Omit<CartItem, "quantity">) => voi.
  onRemove: (item: CartItem) => void; // Sets on remove to (item: CartItem) => void.
  onDelete: (id: string) => void; // Sets on delete to (id: string) => void.
  onDeleteAll: () => void; // Sets on delete all to () => void.
} // Closes the current function, condition, or object.
 
export default function Basket(props: BasketProps) { // Makes this the main value other files receive when they import this file.
  const { cartItems, onAdd, onRemove, onDelete, onDeleteAll } = props; // Sets the value used by the following code.
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null); // Stores a React value and the function that updates it; changing it redraws the screen.
  const open = Boolean(anchorEl); // Creates open so the next steps can use this value.
  const itemCount = cartItems.reduce((count, item) => count + item.quantity, 0); // Stores the total number of units in the basket.
  const itemsPrice: number = cartItems.reduce( // Stores the subtotal before delivery.
    (sum: number, item: CartItem) => sum + item.quantity * item.price, // Sets the value used by the following code.
    0 // Continues the current program step.
  ); // Closes the current expression or group.
  const shippingCost: number = itemsPrice < 100 ? 5 : 0; // Stores the delivery fee.
  const totalPrice = (itemsPrice + shippingCost).toFixed(1); // Stores the subtotal plus delivery.

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => { // Defines an event handler that responds to click.
    setAnchorEl(e.currentTarget); // Updates React state so the screen can redraw with the new value.
  }; // Closes the current function, condition, or object.

  const handleClose = () => { // Defines an event handler that responds to close.
    setAnchorEl(null); // Updates React state so the screen can redraw with the new value.
  }; // Closes the current function, condition, or object.

  return ( // Sends this value back to the function caller.
    <Box /* Creates a styled layout container. */ className="hover-line" /* Applies the CSS class used to style this element. */>
      <IconButton /* Creates icon button for this part of the page. */
        aria-label={`Shopping basket, ${itemCount} items`} /* Gives assistive technology a clear name for this control. */
        id="basic-button" /* Gives the element a unique identifier. */
        aria-controls={open ? "basic-menu" : undefined} /* Sets aria controls for this component. */
        aria-haspopup="true" /* Sets aria haspopup for this component. */
        aria-expanded={open ? "true" : undefined} /* Sets aria expanded for this component. */
        onClick={handleClick} /* Runs this handler when the user clicks. */
      >
        <Badge /* Creates badge for this part of the page. */ badgeContent={itemCount} /* Sets badge content for this component. */ color="secondary" /* Sets color for this component. */>
          <img /* Shows an image. */ src="/icons/shopping-cart.svg" /* Chooses the image source. */ alt="" /* Describes the image for screen readers. */ />
        </Badge /* Closes badge after its child content. */>
      </IconButton /* Closes icon button after its child content. */>
      <Menu /* Creates a popup menu. */
        anchorEl={anchorEl} /* Tells the menu which element it should open beside. */
        id="account-menu" /* Gives the element a unique identifier. */
        open={open} /* Controls whether this popup or menu is visible. */
        onClose={handleClose} /* Runs this handler when the popup closes. */
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              overflow: "visible",
              filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
              mt: 1.5,
              "&:before": {
                content: '""',
                display: "block",
                position: "absolute",
                top: 0,
                right: 14,
                width: 10,
                height: 10,
                bgcolor: "background.paper",
                transform: "translateY(-50%) rotate(45deg)",
                zIndex: 0,
              },
            },
          },
        }} /* Passes settings to a nested Material UI part. */
        transformOrigin={{ horizontal: "right", vertical: "top" }} /* Chooses the corner used to line up the menu. */
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }} /* Chooses the point where the menu attaches to its anchor. */
      >
        <Stack /* Arranges its children in a row or column. */ className="basket-frame" /* Applies the CSS class used to style this element. */>
          <Box /* Creates a styled layout container. */ className="all-check-box" /* Applies the CSS class used to style this element. */>
            {cartItems.length === 0 ? (
              <div /* Groups page content. */>Cart is empty! {/* Shows this text to the user: Cart is empty! */}</div /* Closes div after its child content. */>
            ) : (
              <>{/* Groups these children without adding a new HTML element. */}
                <div /* Groups page content. */>Cart Products: {/* Shows this text to the user: Cart Products: */}</div /* Closes div after its child content. */>
                {/* The trash icon clears all basket items through the shared hook. */}
                <DeleteForeverIcon /* Creates delete forever icon for this part of the page. */
                  sx={{ ml: "5px", cursor: "pointer" }} /* Sets the inline Material UI styles. */
                  color="primary" /* Sets color for this component. */
                  aria-label="Delete all basket items" /* Gives assistive technology a clear name for this control. */
                  onClick={onDeleteAll} /* Runs this handler when the user clicks. */
                />
              </>
            )}
          </Box /* Closes box after its child content. */>

          {cartItems.length > 0 && (
            <Box /* Creates a styled layout container. */ className="orders-main-wrapper" /* Applies the CSS class used to style this element. */>
              <Box /* Creates a styled layout container. */ className="orders-wrapper" /* Applies the CSS class used to style this element. */>
                {cartItems.map((item: CartItem) => {
                  const imagePath = item.image.startsWith("http")
                    ? item.image
                    : `${serverApi}/${item.image.replace(/^\/+/, "")}`;

                  return (
                    <Box /* Creates a styled layout container. */ className="basket-info-box" /* Applies the CSS class used to style this element. */ key={item.id} /* Gives this list item a stable identity for React. */>
                      <button /* Creates button for this part of the page. */
                        type="button" /* Chooses the kind of input or element. */
                        className="cancel-btn" /* Applies the CSS class used to style this element. */
                        aria-label={`Remove ${item.name} from basket`} /* Gives assistive technology a clear name for this control. */
                        onClick={() => onDelete(item.id)} /* Runs this handler when the user clicks. */
                      >
                        <CancelIcon /* Creates cancel icon for this part of the page. */ color="primary" /* Sets color for this component. */ fontSize="small" /* Sets font size for this component. */ />
                      </button /* Closes button after its child content. */>
                      <img /* Shows an image. */ className="product-img" /* Applies the CSS class used to style this element. */ src={imagePath} /* Chooses the image source. */ alt={item.name} /* Describes the image for screen readers. */ />
                      <span /* Groups a short piece of text. */ className="product-name" /* Applies the CSS class used to style this element. */>{item.name}</span /* Closes span after its child content. */>
                      <p /* Shows paragraph text. */ className="product-price" /* Applies the CSS class used to style this element. */>
                        $ {/* Shows this text to the user: $ */}{item.price} ×  {/* Shows this text to the user: × */}{item.quantity}
                      </p /* Closes p after its child content. */>
                      <Box /* Creates a styled layout container. */ sx={{ minWidth: 120 }} /* Sets the inline Material UI styles. */>
                        <div /* Groups page content. */ className="col-2" /* Applies the CSS class used to style this element. */>
                          <button /* Creates button for this part of the page. */
                            type="button" /* Chooses the kind of input or element. */
                            className="remove" /* Applies the CSS class used to style this element. */
                            aria-label={`Remove one ${item.name}`} /* Gives assistive technology a clear name for this control. */
                            onClick={() => onRemove(item)} /* Runs this handler when the user clicks. */
                          >
                            −
                           {/* Shows this text to the user: − */}</button /* Closes button after its child content. */>
                          <button /* Creates button for this part of the page. */
                            type="button" /* Chooses the kind of input or element. */
                            className="add" /* Applies the CSS class used to style this element. */
                            aria-label={`Add one ${item.name}`} /* Gives assistive technology a clear name for this control. */
                            onClick={() =>
                              onAdd({
                                id: item.id,
                                name: item.name,
                                price: item.price,
                                image: item.image,
                              })
                            } /* Runs this handler when the user clicks. */
                          >
                            +
                           {/* Shows this text to the user: + */}</button /* Closes button after its child content. */>
                        </div /* Closes div after its child content. */>
                      </Box /* Closes box after its child content. */>
                    </Box /* Closes box after its child content. */>
                  );
                })}
              </Box /* Closes box after its child content. */>
            </Box /* Closes box after its child content. */>
          )}

          {cartItems.length !== 0 ? (
            <Box /* Creates a styled layout container. */ className="basket-order" /* Applies the CSS class used to style this element. */>
              <span /* Groups a short piece of text. */ className="price" /* Applies the CSS class used to style this element. */>
                Total: $ {/* Shows this text to the user: Total: $ */}{totalPrice} ( {/* Shows this text to the user: ( */}{itemsPrice} +  {/* Shows this text to the user: + */}{shippingCost})
               {/* Shows this text to the user: ) */}</span /* Closes span after its child content. */>
              <Button /* Creates a clickable button. */ startIcon={<ShoppingCartIcon /* Creates shopping cart icon for this part of the page. */ />} /* Sets start icon for this component. */ variant="contained" /* Chooses the visual style of the control. */>
                Order
               {/* Shows this text to the user: Order */}</Button /* Closes button after its child content. */>
            </Box /* Closes box after its child content. */>
          ) : (
            ""
          )}
        </Stack /* Closes stack after its child content. */>
      </Menu /* Closes menu after its child content. */>
    </Box /* Closes box after its child content. */>
  ); // Closes the current expression or group.
} // Closes the current function, condition, or object.
