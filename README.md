# Paradise Nursery

A responsive houseplant shopping cart application built with React, Vite, React Router, and Redux Toolkit.

## Features
- Welcome landing page with a Get Started button
- About Us company information page
- Plant catalog grouped into three categories, with six plants in each
- Product cards with thumbnails, descriptions, prices, and Add to Cart buttons
- Redux Toolkit cart state with add, increase, decrease, and remove actions
- Dynamic cart item count and subtotal calculations
- Cart page with line totals, quantity controls, checkout placeholder, and continue shopping link
- Responsive layout for mobile and desktop

## Run locally
1. Install [Node.js](https://nodejs.org/) (LTS recommended).
2. Extract this project ZIP and open the `paradise-nursery` folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for production
Run `npm run build`. The production files will be generated in `dist/`.

## GitHub upload
Create a new GitHub repository, upload the contents of this folder (including `src/`, `package.json`, and `README.md`), then commit the files. To submit individual files, open each file in GitHub and copy its URL.

## Project structure
```text
paradise-nursery/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── App.css
    ├── main.jsx
    ├── app/store.js
    ├── features/cart/CartSlice.jsx
    ├── data/plants.js
    └── components/
        ├── Navbar.jsx
        ├── AboutUs.jsx
        ├── ProductList.jsx
        └── CartItem.jsx
```

Plant photos are loaded from Unsplash URLs and therefore require an internet connection to display.
