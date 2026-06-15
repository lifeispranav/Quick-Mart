# Quick Mart

Quick Mart is a comprehensive e-commerce web application designed to provide a seamless shopping experience. It features a complete customer-facing storefront and a robust admin dashboard for managing inventory, orders, and users. The project is built using modern web development technologies and demonstrates practical implementation of full-stack concepts.

## Table of Contents
- [Technologies Used](#technologies-used)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation and Setup](#installation-and-setup)
- [Project Structure](#project-structure)
- [Key Components](#key-components)

## Technologies Used

### Frontend
- React.js: Library for building the user interface.
- Vite: Fast build tool and development server.
- Zustand: State management for handling cart and user sessions.
- React Router: For navigating between different pages.
- CSS/Tailwind: For styling the components and layouts.

### Backend
- Node.js: JavaScript runtime environment.
- Express.js: Web application framework for routing and middleware.
- MongoDB: NoSQL database for storing user data, products, and orders.
- Mongoose: Object Data Modeling (ODM) library for MongoDB.
- JSON Web Tokens (JWT): For secure authentication and authorization.

## Features

- User Authentication: Secure login and registration system.
- Product Catalog: Display of products with detailed views.
- Shopping Cart: Ability to add, remove, and modify quantities of items.
- Checkout Process: Secure order placement flow.
- Admin Dashboard: Dedicated interface for administrators to manage products and view orders.
- State Management: Efficient handling of application state to ensure smooth performance.
- AI Integrations: Utilizes external providers for enhanced features.

## Prerequisites

Before running this project, ensure you have the following installed on your system:
- Node.js (v16 or higher)
- npm or pnpm package manager
- MongoDB (running locally or a cloud instance like MongoDB Atlas)

## Installation and Setup

1. Clone the repository to your local machine.

2. Setup the Backend:
   - Navigate to the backend directory: `cd backend`
   - Install dependencies: `pnpm install` or `npm install`
   - Create a `.env` file in the backend directory with the necessary environment variables (e.g., PORT, MONGO_URI, JWT_SECRET). Note: Never commit your `.env` file to version control.
   - Start the backend server: `npm run dev`

3. Setup the Frontend:
   - Open a new terminal window.
   - Navigate to the frontend directory: `cd frontend`
   - Install dependencies: `pnpm install` or `npm install`
   - Start the development server: `npm run dev`

4. Access the application by opening your browser and navigating to the local URL provided by Vite (usually http://localhost:5173).

## Project Structure

The repository is divided into two main folders:

- `/backend`: Contains all the server-side code.
  - `/src/models`: Database schemas.
  - `/src/controllers`: Logic for handling API requests.
  - `/src/routes`: API endpoint definitions.
  - `/src/middlewares`: Custom middleware functions like authentication guards.
  - `/src/services`: Business logic and external provider integrations.

- `/frontend`: Contains all the client-side code.
  - `/src/components`: Reusable UI components.
  - `/src/pages`: Distinct application views (Home, Cart, Checkout, Admin, etc.).
  - `/src/store`: State management files.
  - `/src/services`: API client functions to communicate with the backend.

## Key Components

- Models: The project uses well-defined Mongoose models (User, Product, Order) to maintain data integrity.
- Authentication Guard: Specific routes are protected using middleware that verifies JWT tokens.
- Dynamic Routing: The frontend leverages dynamic parameters to fetch and display specific product details based on the URL.
