# ARUA - Functions Documentation

> **Last Updated:** 2025-01-22  
> This file documents all functions and methods in the ARUA application. Update this file whenever functions are added, modified, or removed.

---

## Table of Contents
- [App Component (`src/App.jsx`)](#app-component-srcappjsx)
- [Navbar Component (`src/components/Navbar.jsx`)](#navbar-component-srccomponentsnavbarjsx)
- [Logo Component (`src/components/Logo.jsx`)](#logo-component-srccomponentslogojsx)
- [ProductCard Component (`src/components/ProductCard.jsx`)](#productcard-component-srccomponentsproductcardjsx)
- [ProductGrid Component (`src/components/ProductGrid.jsx`)](#productgrid-component-srccomponentsproductgridjsx)
- [ShoppingCart Component (`src/components/ShoppingCart.jsx`)](#shoppingcart-component-srccomponentsshoppingcartjsx)
- [Data Files](#data-files)

---

## App Component (`src/App.jsx`)

### `App()`
**Type:** React Functional Component  
**Purpose:** Main application component that manages global state and coordinates all child components.

**State:**
- `cartItems` (Array): Stores all items in the shopping cart
  - Each item: `{ id, name, category, price, image, quantity }`
- `isCartOpen` (Boolean): Controls visibility of shopping cart sidebar

**Functions:**

#### `addToCart(product)`
**Parameters:**
- `product` (Object): Product object with properties: `id`, `name`, `category`, `price`, `image`

**Returns:** `void`  
**Purpose:** Adds a product to the cart. If the product already exists, increments its quantity by 1. Otherwise, adds it as a new item with quantity 1.

**Logic:**
1. Checks if product already exists in cart by `id`
2. If exists: increments quantity by 1
3. If new: adds product with `quantity: 1`

**Called from:** `ProductCard` component via `onAddToCart` prop

---

#### `updateQuantity(id, quantity)`
**Parameters:**
- `id` (Number): Product ID to update
- `quantity` (Number): New quantity value

**Returns:** `void`  
**Purpose:** Updates the quantity of a specific cart item. If quantity is 0 or less, removes the item from cart.

**Logic:**
1. If `quantity <= 0`: calls `removeFromCart(id)`
2. Otherwise: updates the item's quantity in cart

**Called from:** `ShoppingCart` component via `onUpdateQuantity` prop

---

#### `removeFromCart(id)`
**Parameters:**
- `id` (Number): Product ID to remove

**Returns:** `void`  
**Purpose:** Removes an item completely from the shopping cart.

**Logic:**
- Filters out the item with matching `id` from `cartItems` array

**Called from:** 
- `ShoppingCart` component via `onRemoveItem` prop
- `updateQuantity()` when quantity becomes 0 or less

---

#### `cartCount` (Computed Value)
**Type:** Number  
**Purpose:** Calculates total number of items in cart (sum of all quantities).

**Calculation:**
```javascript
cartItems.reduce((sum, item) => sum + item.quantity, 0)
```

**Used in:** Passed to `Navbar` component to display cart badge count

---

## Navbar Component (`src/components/Navbar.jsx`)

### `Navbar({ cartCount, onCartClick })`
**Type:** React Functional Component  
**Purpose:** Displays sticky navigation bar with ARUA logo, menu links, and shopping cart icon.

**Props:**
- `cartCount` (Number): Total number of items in cart (for badge display)
- `onCartClick` (Function): Callback function to open shopping cart sidebar

**Features:**
- Sticky positioning (stays at top when scrolling)
- Animated slide-down on mount
- ARUA logo component integration
- Cart icon with animated badge showing item count
- Responsive navigation menu (hidden on mobile)

**Animations:**
- Navbar slides down from top (`y: -100` → `y: 0`)
- Logo fades in with delay
- Cart badge scales in when count > 0

**No internal functions** - Pure presentational component

---

## Logo Component (`src/components/Logo.jsx`)

### `Logo({ className })`
**Type:** React Functional Component  
**Purpose:** Displays the ARUA brand logo with stylized figure graphic and text.

**Props:**
- `className` (String, optional): Additional CSS classes to apply to the logo container

**Features:**
- SVG-based logo graphic showing:
  - Stylized faceless figure with wide-brimmed hat
  - Blazer/jacket with lapels
  - Light blue circular background
  - Dark charcoal-colored lines
- "ARUA" text in serif font below the graphic
- Minimalist design matching brand aesthetic

**Visual Elements:**
- Graphic: 64x64px SVG illustration
- Background circle: Light blue (`bg-blue-200/40`)
- Text: Serif font, charcoal color, tracking-wide
- Colors: Charcoal (#3d3d3d) for lines, matches brand palette

**No internal functions** - Pure presentational component

---

## ProductCard Component (`src/components/ProductCard.jsx`)

### `ProductCard({ product, onAddToCart })`
**Type:** React Functional Component  
**Purpose:** Displays individual product card with image, details, and add-to-cart button.

**Props:**
- `product` (Object): Product object with `id`, `name`, `category`, `price`, `image`
- `onAddToCart` (Function): Callback function to add product to cart

**Features:**
- Product image with hover zoom effect
- Product name, category, and price display (reduced font sizes for smaller cards)
- Add to cart button with hover animations
- Card lifts on hover
- Fade-in animation on mount
- **Updated:** Smaller card design with reduced padding (`p-4` instead of `p-6`) and smaller fonts

**Styling Updates:**
- Padding: Reduced from `p-6` to `p-4`
- Title: `text-base` (was `text-lg`)
- Category: `text-xs` (was `text-sm`)
- Price: `text-lg` (was `text-xl`)
- Button: Smaller padding and icon size

**Animations:**
- Card fades in and slides up on mount
- Card lifts (`y: -5`) on hover
- Image scales (`scale: 1.05`) on hover
- Button scales on hover/tap

**Event Handlers:**
- `onClick` on cart button: Calls `onAddToCart(product)`

**No internal functions** - Pure presentational component

---

## ProductGrid Component (`src/components/ProductGrid.jsx`)

### `ProductGrid({ products, onAddToCart })`
**Type:** React Functional Component  
**Purpose:** Displays grid layout of all products with header section.

**Props:**
- `products` (Array): Array of product objects
- `onAddToCart` (Function): Callback function passed to each ProductCard

**Features:**
- Responsive grid (2-6 columns based on screen size)
- "Our Collection" header with subtitle
- Staggered fade-in animations for each product card
- Maps products array to ProductCard components
- **Updated:** More columns to accommodate smaller cards and more products

**Grid Breakpoints:**
- Mobile: 2 columns (`grid-cols-2`)
- Small: 3 columns (`sm:grid-cols-3`)
- Medium: 4 columns (`md:grid-cols-4`)
- Large: 5 columns (`lg:grid-cols-5`)
- Extra Large: 6 columns (`xl:grid-cols-6`)
- Gap: Reduced to `gap-4` (was `gap-8`) for tighter spacing

**Animations:**
- Header fades in
- Grid container fades in with delay
- Each product card fades in with staggered delay (`index * 0.03` seconds, reduced from `0.1` for faster animation with more products)

**No internal functions** - Pure presentational component

---

## ShoppingCart Component (`src/components/ShoppingCart.jsx`)

### `ShoppingCart({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem })`
**Type:** React Functional Component  
**Purpose:** Displays shopping cart sidebar with cart items, quantity controls, and checkout.

**Props:**
- `isOpen` (Boolean): Controls sidebar visibility
- `onClose` (Function): Callback to close the sidebar
- `cartItems` (Array): Array of cart items with quantities
- `onUpdateQuantity` (Function): Callback to update item quantity
- `onRemoveItem` (Function): Callback to remove item from cart

**Computed Values:**

#### `total` (Computed Value)
**Type:** Number  
**Purpose:** Calculates total price of all items in cart.

**Calculation:**
```javascript
cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
```

**Display:** Formatted as `$${total.toFixed(2)}` in checkout section

**Features:**
- Slide-in animation from right side
- Backdrop overlay with blur
- Empty cart message when no items
- Individual item cards with:
  - Product thumbnail
  - Product name and price
  - Quantity controls (+/- buttons)
  - Remove item button
- Total price calculation
- Checkout button (currently non-functional)

**Animations:**
- Sidebar slides in from right (`x: '100%'` → `x: 0`)
- Backdrop fades in/out
- Cart items fade in with slide animation
- Close button rotates on hover

**Event Handlers:**
- Backdrop click: Calls `onClose()`
- Close button: Calls `onClose()`
- Decrease quantity: Calls `onUpdateQuantity(item.id, item.quantity - 1)`
- Increase quantity: Calls `onUpdateQuantity(item.id, item.quantity + 1)`
- Remove item: Calls `onRemoveItem(item.id)`

**No internal functions** - Pure presentational component with computed values

---

## Data Files

### `src/data/products.js`

#### `products` (Export)
**Type:** Array of Objects  
**Purpose:** Static data array containing all available products.

**Product Object Structure:**
```javascript
{
  id: Number,        // Unique identifier
  name: String,      // Product name
  category: String,  // 't-shirts', 'jackets', or 'trousers'
  price: Number,     // Price in USD
  image: String      // URL to product image
}
```

**Current Products:** 24 items total (increased from 12)
- 8 t-shirts (increased from 4)
- 8 jackets (increased from 4)
- 8 trousers (increased from 4)

**Usage:** Imported in `App.jsx` and passed to `ProductGrid` component

---

## Change Log

### 2025-01-22 - Branding and UI Updates
- **Branding:** Changed from "AURA TEXTILE" to "ARUA"
- **Logo:** Added new Logo component with SVG graphic (stylized figure with hat and blazer)
- **Product Cards:** Made cards smaller with reduced padding and font sizes
- **Product Grid:** Updated to show 2-6 columns (was 1-4) with tighter spacing
- **Products:** Increased from 12 to 24 products (8 per category)
- **Animation:** Reduced stagger delay for faster animations with more products
- Updated package.json and README with new branding

### 2025-01-22 - Initial Documentation
- Created comprehensive function documentation
- Documented all components and their functions
- Added prop types and return values
- Included animation details and event handlers

---

## Notes for Future Updates

When making changes to the codebase:

1. **Adding a new function:**
   - Document the function name, parameters, return type, and purpose
   - Add it under the appropriate component section
   - Update the change log

2. **Modifying an existing function:**
   - Update the function's documentation
   - Note any parameter changes, return value changes, or logic changes
   - Update the change log with modification date

3. **Removing a function:**
   - Mark the function as deprecated or remove its documentation
   - Note the removal in the change log

4. **Adding new components:**
   - Create a new section for the component
   - Document all props, state, and functions
   - Add to table of contents

---

## Quick Reference

| Component | Main Purpose | Key Functions |
|-----------|-------------|---------------|
| `App` | State management & coordination | `addToCart`, `updateQuantity`, `removeFromCart` |
| `Navbar` | Navigation display | None (presentational) |
| `ProductCard` | Individual product display | None (presentational) |
| `ProductGrid` | Product grid layout | None (presentational) |
| `ShoppingCart` | Cart sidebar display | Computed `total` value |
