# Contexts Directory

This directory contains React Context API implementations for global state management within the Torre e-commerce application. Context provides a way to pass data through the component tree without having to pass props down manually at every level.

## Available Contexts

1.  **CartContext.tsx**: This context manages the state and logic related to the shopping cart. It typically includes:
    *   **State**: The current items in the cart, total price, quantity, etc.
    *   **Actions**: Functions to add items to the cart, remove items, update quantities, clear the cart, etc.

## Usage

To use a context, you typically wrap a part of your component tree with its Provider, and then consume the context using the `useContext` hook in any descendant component.

### Example (CartContext)

**1. Providing the CartContext:**

```tsx
// In your App.tsx or a higher-level component
import React from 'react';
import { CartProvider } from './contexts/CartContext';
import AppRoutes from './AppRoutes'; // Your main application routes

const App: React.FC = () => {
  return (
    <CartProvider>
      <AppRoutes />
    </CartProvider>
  );
};

export default App;
```

**2. Consuming the CartContext:**

```tsx
// In a component that needs cart functionality (e.g., ProductDetail, Cart)
import React, { useContext } from 'react';
import { CartContext } from '../contexts/CartContext';

const ProductDetail: React.FC = () => {
  const { cartItems, addItemToCart, removeItemFromCart, updateItemQuantity } = useContext(CartContext);

  const handleAddToCart = (product) => {
    addItemToCart(product);
  };

  return (
    <div>
      {/* ... product display ... */}
      <button onClick={() => handleAddToCart({ id: 1, name: 'Example Product', price: 20 })}>Add to Cart</button>
      {/* ... display cart items or other cart actions ... */}
    </div>
  );
};

export default ProductDetail;
```

## Benefits of using Context

-   **Avoids Prop Drilling**: Reduces the need to pass props down through many nested components.
-   **Global State Management**: Provides a centralized way to manage state that needs to be accessible by many components.
-   **Improved Readability**: Makes it clearer where state is coming from and how it's being updated.

For more details on the `CartContext`, refer to its source file: `CartContext.tsx`.