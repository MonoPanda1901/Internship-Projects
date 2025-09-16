# Pages Directory

This directory contains the main pages (views) of the Torre e-commerce application. Each file typically represents a distinct route or section of the user interface.

## Available Pages

1.  **About.tsx**: Displays information about the company or project.
2.  **Blog.tsx**: Shows a list of blog posts or articles.
3.  **Cart.tsx**: Manages the user's shopping cart, allowing them to view, update, and remove items.
4.  **Contact.tsx**: Provides a contact form or contact information for users to get in touch.
5.  **Docs.tsx**: Contains documentation or guides related to the project.
6.  **Home.tsx**: The main landing page of the application, often featuring product highlights or promotional content.
7.  **Landing.tsx**: A specific landing page, potentially for marketing campaigns or initial user entry.
8.  **ProductDetail.tsx**: Displays detailed information about a single product.
9.  **Shop.tsx**: Presents a catalog of products available for purchase.
10. **SignIn.tsx**: Handles user login and authentication.
11. **SignUp.tsx**: Manages user registration and account creation.

## Structure of a Page Component

Each page component is a React functional component that typically:

-   Imports necessary components from the `components` directory.
-   Uses React Hooks for state management and side effects.
-   Integrates with contexts for global state.
-   Defines the layout and content specific to that page.
-   Utilizes Tailwind CSS for styling.

## Routing

The application uses React Router (or a similar routing library) to navigate between these pages. Each page is mapped to a specific URL path.

## Example

Here's a simplified example of a page component structure:

```tsx
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4">
        <h1 className="text-4xl font-bold text-center my-8">Welcome to Torre!</h1>
        {/* Page specific content */}
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
```

For more details on each page, refer to their respective source files.