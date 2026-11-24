import { Route, Switch, useRouteMatch } from "react-router-dom"; // Brings a module or named value into this file so the code can use it.
import ChosenProduct from "./ChosenProduct"; // Brings a module or named value into this file so the code can use it.
import Products from "./Products"; // Brings a module or named value into this file so the code can use it.
import type { CartItem } from "../../../lib/data/cart"; // Brings a module or named value into this file so the code can use it.

interface ProductsPageProps { // Defines products page props, a named data shape or group of allowed values.
  onAdd: (input: Omit<CartItem, "quantity">) => void; // Sets on add to (input: Omit<CartItem, "quantity">) => voi.
} // Closes the current function, condition, or object.

export default function ProductsPage({ onAdd }: ProductsPageProps) { // Makes this the main value other files receive when they import this file.
  const products = useRouteMatch(); // Stores route details for the products page.
  console.log("products:", products); // Writes a diagnostic message to the developer console.

  return ( // Sends this value back to the function caller.
    <div /* Groups page content. */ className={"products-page"} /* Applies the CSS class used to style this element. */>
      <Switch /* Shows the first route that matches the URL. */>
        <Route /* Connects a URL path to page content. */ path={`${products.path}/:productId`} /* Chooses the route that this page matches. */>
          <ChosenProduct /* Creates chosen product for this part of the page. */ onAdd={onAdd} /* Sets on add for this component. */ />
        </Route /* Closes route after its child content. */>

        <Route /* Connects a URL path to page content. */ path={`${products.path}`} /* Chooses the route that this page matches. */>
          <Products /* Creates products for this part of the page. */ onAdd={onAdd} /* Sets on add for this component. */ />
        </Route /* Closes route after its child content. */>
      </Switch /* Closes switch after its child content. */>
    </div /* Closes div after its child content. */>
  ); // Closes the current expression or group.
} // Closes the current function, condition, or object.
