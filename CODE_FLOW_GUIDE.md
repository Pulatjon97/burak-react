# Burak React: how the code flows

This guide follows the app from page startup through product loading, basket changes, sign-in, and logout. Source files have short comments beside their code; this guide explains how those parts connect.

## 1. The app starts

1. `public/index.html` contains an empty `<div id="root">`. It is the place where React puts the visible site.
2. `src/index.tsx` finds that root element and creates a React root.
3. `src/index.tsx` wraps the app with several providers before rendering `App`:
   - Redux `Provider` makes the product/page store available.
   - `ContextProvider` makes the signed-in member available.
   - Material UI theme providers set the shared visual styles.
   - `BrowserRouter` reads the current URL and enables page navigation.
4. `src/app/App.tsx` runs inside those wrappers. It reads the current URL, creates the basket hook, and decides which navigation bar and page to show.

The app tree therefore starts at `index.tsx`, enters `App.tsx`, and then flows into the matching page component.

## 2. A product is loaded and shown

1. `ProductsPage` checks whether the URL is the product list or a product detail URL.
2. For the list, `Products` asks `ProductService` for product data and renders product cards.
3. Clicking a card opens its detail route. `ChosenProduct` reads the product ID from the URL and asks `ProductService` for that product. It also requests the restaurant details through `MemberService`.
4. The response data is saved in Redux. Selectors read it back so the page can display the name, description, price, photos, and restaurant information.

The service files make the network requests. Screen components decide how to display the results.

## 3. A product goes into the basket

1. `App.tsx` calls `useBasket()` once and receives the basket list plus add, remove, delete, and clear actions.
2. `App.tsx` passes those values through `ProductsPage` to `Products` and `ChosenProduct`. It also passes them into the active navbar.
3. The user clicks an Add button. The product screen calls `onAdd` with the product ID, name, price, and image.
4. `useBasket.ts` checks whether that ID already exists. If it does, the hook increases its quantity. If it does not, it adds a new row with quantity 1.
5. The hook updates React state, which redraws the navbar and basket menu. It also saves the new list in browser `localStorage`, so a refresh can restore it.
6. `Basket.tsx` uses the list to show a badge count, item rows, subtotal, delivery fee, and total. Its minus, X, and trash controls call the matching actions from the hook.

The data route is: product screen -> `onAdd` prop -> `useBasket` -> React state and `localStorage` -> `Basket` display.

## 4. Sign-up and login

1. A navbar button changes `signupOpen` or `loginOpen` in `App.tsx` to `true`.
2. `AuthenticationModal` receives that flag and displays the matching popup.
3. Each input's `onChange` handler saves the typed value in React state. Pressing Enter in the password field or clicking the button runs the same submit handler.
4. The handler checks required fields and builds a typed input object (`MemberInput` for signup or `LoginInput` for login).
5. `MemberService` sends the data to `/member/signup` or `/member/login` with browser credentials enabled.
6. On success, the server response's member is saved in browser storage and passed to `setAuthMember` from the global context. The popup closes.
7. If a request fails, the handler catches the error and shows it with `sweetErrorHandling`.

The data route is: input event -> modal state -> submit handler -> `MemberService` -> server response -> `ContextProvider` state -> navbar redraw.

## 5. The app restores and shares the signed-in member

1. `ContextProvider` checks for an `accessToken` cookie. If there is no token, it removes the cached `memberData` value.
2. It initializes `authMember` from `memberData`, or from `null` if no member is stored.
3. `GlobalContext.Provider` makes both `authMember` and `setAuthMember` available below it.
4. Components call `useGlobals()` to read or update the member without passing it through every intermediate component.
5. The navbar uses `authMember` to decide whether to show Login/Signup or the member avatar and account menu.

`useGlobals.ts` also throws a clear error if a component tries to read the context outside `ContextProvider`.

## 6. Logout

1. Clicking the avatar calls `handleLogoutClick` in `App.tsx`. The clicked HTML element is saved as `anchorEl`.
2. `Boolean(anchorEl)` becomes true, so Material UI opens the account menu beside that avatar.
3. Choosing Logout calls `handleLogoutRequest`.
4. `MemberService.logout()` posts to `/member/logout` with cookies included. The service removes the cached member after the server responds.
5. `App.tsx` shows a short success message and calls `setAuthMember(null)`. This updates shared context, so the navbar returns to its signed-out view.
6. If the request fails, the catch path logs the failure and displays the shared error message.

The data route is: avatar click -> menu anchor -> Logout item -> `App.tsx` handler -> `MemberService` -> clear context -> navbar redraw.

## 7. Styling, tests, and configuration files

- Files in `src/css/` define the page layout, colors, spacing, and responsive behavior. Their CSS comments describe the selector and the value on each style line.
- `src/app/MaterialTheme/` defines shared Material UI colors, typography, and shadows.
- `src/app/App.test.tsx` and `src/setupTests.ts` are for the test setup.
- `package.json`, `tsconfig.json`, `public/manifest.json`, and `.vscode/settings.json` use strict JSON. JSON does not allow comments, so their settings are described here instead of edited with comments.
- `yarn.lock` and `package-lock.json` are generated dependency records. `node_modules/`, `build/`, and images are installed, generated, or media files rather than authored source code, so they are not rewritten with comments.

## Useful words

- **State** is a value React remembers and uses to redraw a component.
- **Props** are values and functions passed from a parent component to a child.
- **Hook** is a reusable React function that connects state or lifecycle behavior to a component.
- **Context** is shared React data that many components can read.
- **Redux** is the shared store used here for product/page data.
- **localStorage** is browser storage that survives a page refresh.
- **API request** is a message sent from the app to the backend server.
