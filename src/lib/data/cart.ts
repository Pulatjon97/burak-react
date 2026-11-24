export type CartItem = { // Defines cart item, a named data shape or group of allowed values.
  id: string; // Declares id with type string.
  quantity: number; // Declares quantity with type number.
  name: string; // Declares name with type string.
  price: number; // Declares price with type number.
  image: string; // Declares image with type string.
}; // Closes the current function, condition, or object.

const cartStorageKey = "cartData"; // Creates cart storage key so the next steps can use this value.
const cartChangedEvent = "burak-cart-change"; // Creates cart changed event so the next steps can use this value.

export function getCartItems(): CartItem[] { // Defines get cart items; other code calls it to run this step.
  try { // Begins code that might fail; the catch block handles an error.
    const savedCart = window.localStorage.getItem(cartStorageKey); // Stores the saved basket text.
    if (!savedCart) return []; // Checks this condition and enters the next block when it is true.

    const items = JSON.parse(savedCart) as CartItem[]; // Creates items so the next steps can use this value.
    if (!Array.isArray(items)) return []; // Checks this condition and enters the next block when it is true.

    // Keep the cartData field order consistent with the tutorial: id, quantity, name.
    const orderedItems = items.map(({ id, quantity, name, price, image }) => ({ // Creates ordered items so the next steps can use this value.
      id, // Displays “id,” as page text.
      quantity, // Displays “quantity,” as page text.
      name, // Displays “name,” as page text.
      price, // Displays “price,” as page text.
      image, // Displays “image,” as page text.
    })); // Closes the current block and finishes the surrounding call.
    const orderedCart = JSON.stringify(orderedItems); // Creates ordered cart so the next steps can use this value.
    if (orderedCart !== savedCart) { // Checks this condition and enters the next block when it is true.
      window.localStorage.setItem(cartStorageKey, orderedCart); // Saves this value in the browser so it survives a page refresh.
    } // Closes the current function, condition, or object.

    return orderedItems; // Sends this value back to the function caller.
  } catch { // Continues the current program step.
    return []; // Sends this value back to the function caller.
  } // Closes the current function, condition, or object.
} // Closes the current function, condition, or object.

function saveCart(items: CartItem[]) { // Defines save cart; other code calls it to run this step.
  try { // Begins code that might fail; the catch block handles an error.
    const orderedItems = items.map(({ id, quantity, name, price, image }) => ({ // Creates ordered items so the next steps can use this value.
      id, // Displays “id,” as page text.
      quantity, // Displays “quantity,” as page text.
      name, // Displays “name,” as page text.
      price, // Displays “price,” as page text.
      image, // Displays “image,” as page text.
    })); // Closes the current block and finishes the surrounding call.
    window.localStorage.setItem(cartStorageKey, JSON.stringify(orderedItems)); // Saves this value in the browser so it survives a page refresh.
    window.dispatchEvent(new Event(cartChangedEvent)); // Continues the current program step.
  } catch { // Continues the current program step.
    // Keep the page usable when browser storage is unavailable.
  } // Closes the current function, condition, or object.
} // Closes the current function, condition, or object.

export function addCartItem(product: Omit<CartItem, "quantity">) { // Defines add cart item; other code calls it to run this step.
  const items = getCartItems(); // Creates items so the next steps can use this value.
  const existingItem = items.find((item) => item.id === product.id); // Creates existing item so the next steps can use this value.

  if (existingItem) { // Checks this condition and enters the next block when it is true.
    existingItem.quantity += 1; // Sets the value used by the following code.
  } else { // Closes the previous block and starts the alternate path.
    items.push({ ...product, quantity: 1 }); // Continues the current program step.
  } // Closes the current function, condition, or object.

  saveCart(items); // Continues the current program step.
} // Closes the current function, condition, or object.

export function changeCartItemQuantity(id: string, change: number) { // Defines change cart item quantity; other code calls it to run this step.
  const items = getCartItems() // Creates items so the next steps can use this value.
    .map((item) => // Builds a new value for each item in this list.
      item.id === id ? { ...item, quantity: item.quantity + change } : item, // Sets the value used by the following code.
    ) // Closes the current expression or group.
    .filter((item) => item.quantity > 0); // Keeps only the list items that pass this check.

  saveCart(items); // Continues the current program step.
} // Closes the current function, condition, or object.

export function removeCartItem(id: string) { // Defines remove cart item; other code calls it to run this step.
  saveCart(getCartItems().filter((item) => item.id !== id)); // Keeps only the list items that pass this check.
} // Closes the current function, condition, or object.

export function subscribeToCart(callback: () => void) { // Defines subscribe to cart; other code calls it to run this step.
  window.addEventListener(cartChangedEvent, callback); // Continues the current program step.
  window.addEventListener("storage", callback); // Continues the current program step.

  return () => { // Sends this value back to the function caller.
    window.removeEventListener(cartChangedEvent, callback); // Continues the current program step.
    window.removeEventListener("storage", callback); // Continues the current program step.
  }; // Closes the current function, condition, or object.
} // Closes the current function, condition, or object.
