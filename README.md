# Simple E-Commerce Web App

A full-stack simple E-Commerce application built for a student project. The project demonstrates a clear separation of concerns with a React frontend and a Node.js API backend using local JSON files for data storage.

## Tech Stack
-   **Frontend:** React (scaffolded with Vite), React Router DOM for navigation, Lucide React for icons, Vanilla CSS for responsive and premium design.
-   **Backend:** Node.js, Express, CORS.
-   **Database:** Local `.json` files (`products.json`, `users.json`) stored in the `backend/data/` directory.

## Features Built
-   Product Listing (Home Page)
-   Product Details Page
-   Add / Remove to Cart
-   Cart total price calculation
-   Save to Wishlist
-   User Profile page
-   Global State management using Context API
-   Premium, responsive UI with CSS Grid and Flexbox

## Project Structure
```text
C:\Users\tarun\OneDrive\Documents\Study\E-commerce app\
├── backend/
│   ├── data/
│   │   ├── products.json   // Initial dummy products data
│   │   └── users.json      // Single dummy user data with cart and wishlist arrays
│   ├── server.js           // Express API server points
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/     // Reusable UI components (Navbar, ProductCard)
    │   ├── context/        // GlobalContext for handling state integration with API
    │   ├── pages/          // App views (Home, Cart, ProductDetails, Profile, Wishlist)
    │   ├── App.jsx         // Routing configuration
    │   └── index.css       // Global design system and layout rules
    └── package.json
```

## How to Run

You will need to run the **backend server** and **frontend development server** separately in two different terminal windows.

### 1. Start the Backend Server

1.  Open a terminal and navigate to the backend directory:
    ```bash
    cd "c:\Users\tarun\OneDrive\Documents\Study\E-commerce app\backend"
    ```
2.  Install dependencies (only needed the first time):
    ```bash
    npm install
    ```
3.  Start the Express server:
    ```bash
    node server.js
    ```
    *The backend server will run on `http://localhost:5000`.*

### 2. Start the Frontend Application

1.  Open a *new* terminal window and navigate to the frontend directory:
    ```bash
    cd "c:\Users\tarun\OneDrive\Documents\Study\E-commerce app\frontend"
    ```
2.  Install dependencies (only needed the first time):
    ```bash
    npm install
    ```
3.  Start the Vite development server:
    ```bash
    npm run dev
    ```
4.  Open your browser and navigate to the local URL provided by Vite (typically `http://localhost:5173`).

----
*Note: Due to the use of a simple `fs` based JSON store, restarting the backend server will not reset the data automatically. To reset, you must manually clear the cart and wishlist arrays in `users.json`.* 
