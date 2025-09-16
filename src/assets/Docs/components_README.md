# Components Directory

This directory contains reusable React components used across the Torre e-commerce application. Each component is designed to be modular and reusable, following best practices for React development.

## Available Components

1. **Footer.tsx**: The footer component for the application, typically containing copyright information, links, and other footer-related content.
2. **Header.tsx**: The header component, which includes the navigation bar, logo, and other header elements.
3. **Icon.tsx**: A reusable icon component that can be used to display various icons throughout the application.
4. **ProductCard.tsx**: A card component for displaying product information, including images, titles, prices, and other details.

## Usage

Each component can be imported and used in other parts of the application as follows:

```tsx
import Footer from './components/Footer';
import Header from './components/Header';
import Icon from './components/Icon';
import ProductCard from './components/ProductCard';
```

## Props

- **Footer.tsx**: No specific props required.
- **Header.tsx**: No specific props required.
- **Icon.tsx**: Accepts a `name` prop to specify the icon to display.
- **ProductCard.tsx**: Accepts props like `imageUrl`, `title`, `price`, and `colors` to display product information.

## Styling

All components are styled using Tailwind CSS utility classes, ensuring consistency and rapid development.

## Example

Here’s an example of how to use the `ProductCard` component:

```tsx
<ProductCard
  imageUrl="path/to/image.jpg"
  title="Product Name"
  price="$19.99"
  colors={['#FF0000', '#00FF00', '#0000FF']}
/>
```

For more details on each component, refer to their respective source files.