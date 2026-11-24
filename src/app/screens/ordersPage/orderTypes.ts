export type OrderProduct = { // Defines order product, a named data shape or group of allowed values.
  name: string; // Declares name with type string.
  image: string; // Declares image with type string.
  unitPrice: number; // Declares unit price with type number.
  quantity: number; // Declares quantity with type number.
}; // Closes the current function, condition, or object.

export type Order = { // Defines order, a named data shape or group of allowed values.
  id: string; // Declares id with type string.
  products: OrderProduct[]; // Sets products to OrderProduct[].
  deliveryCost: number; // Declares delivery cost with type number.
  placedAt?: string; // Continues the current program step.
}; // Closes the current function, condition, or object.

export const exampleProducts: OrderProduct[] = [ // Creates example products so the next steps can use this value.
  { name: "Steak", image: "/img/kebab.webp", unitPrice: 10, quantity: 2 }, // Continues the current program step.
  { name: "Fried chicken", image: "/img/kebab-fresh.webp", unitPrice: 10, quantity: 2 }, // Continues the current program step.
  { name: "Winner", image: "/img/lavash.webp", unitPrice: 10, quantity: 2 }, // Continues the current program step.
]; // Closes the current expression or group.

export const pausedOrderSamples: Order[] = [ // Creates paused order samples so the next steps can use this value.
  { id: "P-1042", products: exampleProducts, deliveryCost: 5 }, // Continues the current program step.
  { id: "P-1043", products: exampleProducts, deliveryCost: 5 }, // Continues the current program step.
]; // Closes the current expression or group.

export const processOrderSamples: Order[] = [ // Creates process order samples so the next steps can use this value.
  { id: "O-1040", products: exampleProducts, deliveryCost: 5, placedAt: "23-11-04 03:05" }, // Continues the current program step.
  { id: "O-1041", products: exampleProducts, deliveryCost: 5, placedAt: "23-11-04 03:05" }, // Continues the current program step.
]; // Closes the current expression or group.
