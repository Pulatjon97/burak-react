import { Member } from "./member"; // Brings a module or named value into this file so the code can use it.
import { Order } from "./order";
import { Product } from "./product"; // Brings a module or named value into this file so the code can use it.


/** REACT APPS STATE */   
export interface AppRootState { // Defines app root state, a named data shape or group of allowed values.
    homePage: HomePageState; // Sets home page to HomePageState.
    productsPage: ProductsPageState; // Sets products page to ProductsPageState.
    ordersPage: OrdersPageState;
} // Closes the current function, condition, or object.

/** HOME PAGE */
export interface HomePageState { // Defines home page state, a named data shape or group of allowed values.
    popularDishes: Product[]; // Sets popular dishes to Product[].
    newDishes: Product[]; // Sets new dishes to Product[].
    topUsers: Member[]; // Sets top users to Member[].
} // Closes the current function, condition, or object.

/** PRODUNCTS PAGE */
export interface ProductsPageState { // Defines products page state, a named data shape or group of allowed values.
    restaurant: Member | null; // Declares restaurant with type Member | null.
    chosenProduct: Product | null; // Sets chosen product to Product | null.
    products: Product[]; // Sets products to Product[].
} // Closes the current function, condition, or object.

/** ORDERS PAGE */
export interface OrdersPageState {
    pausedOrders: Order[];
    processOrders: Order[];
    finishedOrders: Order[];
}
