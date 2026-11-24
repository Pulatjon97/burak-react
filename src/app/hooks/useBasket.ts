import { useEffect, useState } from "react"; // Brings a module or named value into this file so the code can use it.
import { CartItem, subscribeToCart } from "../../lib/data/cart"; // Brings a module or named value into this file so the code can use it.

const useBasket = () => { // Defines the use basket hook for reusable React behavior.
  // Load the saved basket once so it is ready as soon as the app starts.
  const cartJson: string | null = localStorage.getItem("cartData"); // Stores the saved basket JSON text.
  const currentCart: CartItem[] = cartJson ? JSON.parse(cartJson) : []; // Stores the basket loaded from storage.
  const [cartItems, setCartItems] = useState<CartItem[]>(currentCart); // Stores a React value and the function that updates it; changing it redraws the screen.

  // Keep the hook in sync if another part of the app changes the saved basket.
  useEffect( // Continues the current program step.
    () => // Sets the value used by the following code.
      subscribeToCart(() => { // Sets the value used by the following code.
        const savedCart = localStorage.getItem("cartData"); // Stores the saved basket text.
        setCartItems(savedCart ? JSON.parse(savedCart) : []); // Defines the set cart items method for this service or class.
      }), // Closes the current block and finishes the surrounding call.
    [], // Continues the current program step.
  ); // Closes the current expression or group.

  // Add a product, or increase its quantity if it is already in the basket.
  const onAdd = (input: Omit<CartItem, "quantity">) => { // Creates on add so the next steps can use this value.
    const exist = cartItems.find((item: CartItem) => item.id === input.id); // Stores the matching basket row.
    const cartUpdate = exist // Stores the updated basket list.
      ? cartItems.map((item: CartItem) => // Builds a new value for each item in this list.
          item.id === input.id // Sets the value used by the following code.
            ? { ...exist, quantity: exist.quantity + 1 } // Continues the current program step.
            : item, // Continues the current program step.
        ) // Closes the current expression or group.
      : [...cartItems, { ...input, quantity: 1 }]; // Continues the current program step.

    setCartItems(cartUpdate); // Updates React state so the screen can redraw with the new value.
    localStorage.setItem("cartData", JSON.stringify(cartUpdate)); // Saves this value in the browser so it survives a page refresh.
  }; // Closes the current function, condition, or object.

  // Decrease one product by one; remove its row if its quantity reaches zero.
  const onRemove = (item: CartItem) => { // Creates on remove so the next steps can use this value.
    const exist = cartItems.find((cartItem: CartItem) => cartItem.id === item.id); // Stores the matching basket row.
    if (!exist) return; // Checks this condition and enters the next block when it is true.

    const cartUpdate = // Stores the updated basket list.
      exist.quantity === 1 // Sets the value used by the following code.
        ? cartItems.filter((cartItem: CartItem) => cartItem.id !== item.id) // Keeps only the list items that pass this check.
        : cartItems.map((cartItem: CartItem) => // Builds a new value for each item in this list.
            cartItem.id === item.id // Sets the value used by the following code.
              ? { ...cartItem, quantity: exist.quantity - 1 } // Continues the current program step.
              : cartItem, // Continues the current program step.
          ); // Closes the current expression or group.

    setCartItems(cartUpdate); // Updates React state so the screen can redraw with the new value.
    localStorage.setItem("cartData", JSON.stringify(cartUpdate)); // Saves this value in the browser so it survives a page refresh.
  }; // Closes the current function, condition, or object.

  // The X button removes one product row, regardless of its quantity.
  const onDelete = (id: string) => { // Creates on delete so the next steps can use this value.
    const cartUpdate = cartItems.filter((item: CartItem) => item.id !== id); // Stores the updated basket list.
    setCartItems(cartUpdate); // Updates React state so the screen can redraw with the new value.
    localStorage.setItem("cartData", JSON.stringify(cartUpdate)); // Saves this value in the browser so it survives a page refresh.
  }; // Closes the current function, condition, or object.

  // Clear every basket item and its saved browser data.
  const onDeleteAll = () => { // Creates on delete all so the next steps can use this value.
    setCartItems([]); // Updates React state so the screen can redraw with the new value.
    localStorage.removeItem("cartData"); // Deletes this saved value from the browser.
  }; // Closes the current function, condition, or object.

  // Expose basket state and actions to App and the basket menu.
  return { cartItems, onAdd, onRemove, onDelete, onDeleteAll }; // Sends this value back to the function caller.
}; // Closes the current function, condition, or object.

export default useBasket; // Makes this the main value other files receive when they import this file.
