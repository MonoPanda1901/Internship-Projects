# Data Directory

This directory contains static data used throughout the Torre e-commerce application. These files typically export arrays of objects that represent various entities like blog posts or products.

## Available Data Files

1.  **blogPosts.ts**: This file contains an array of blog post objects. Each object likely includes properties such as:
    *   `id`: Unique identifier for the blog post.
    *   `title`: The title of the blog post.
    *   `author`: The author of the blog post.
    *   `date`: The publication date.
    *   `content`: The main body of the blog post (can be a string or an array of paragraphs).
    *   `image`: URL or path to a featured image.
    *   `tags`: An array of keywords or categories.

    Example Structure:
    ```typescript
    export const blogPosts = [
      {
        id: 1,
        title: "The Future of E-commerce",
        author: "Jane Doe",
        date: "2023-10-26",
        content: "...",
        image: "/images/blog/future-ecommerce.jpg",
        tags: ["e-commerce", "technology", "trends"]
      },
      // ... more blog posts
    ];
    ```

2.  **products.ts**: This file contains an array of product objects. Each object likely includes properties such as:
    *   `id`: Unique identifier for the product.
    *   `name`: The name of the product.
    *   `description`: A brief description of the product.
    *   `price`: The price of the product.
    *   `image`: URL or path to the product image.
    *   `category`: The category the product belongs to.
    *   `stock`: The number of items in stock.
    *   `rating`: Average customer rating.

    Example Structure:
    ```typescript
    export const products = [
      {
        id: 1,
        name: "Wireless Headphones",
        description: "High-quality wireless headphones with noise cancellation.",
        price: 99.99,
        image: "/images/products/headphones.jpg",
        category: "Electronics",
        stock: 50,
        rating: 4.5
      },
      // ... more products
    ];
    ```

## Purpose

These data files serve as mock data or initial data for the application, allowing components and pages to be developed and tested without requiring a backend API. In a production environment, this data would typically be fetched from a database or an API.