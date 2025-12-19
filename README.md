# Desi Crunch - Authentic Street Food Website (React)

A modern, responsive e-commerce website built with React.js for selling authentic desi street food items - Lahori Pora and Marunda.

## Features

- ⚛️ **React.js**: Built with modern React hooks and components
- 🍖 **Product Listings**: Beautiful product cards for Lahori Pora and Marunda
- 🛒 **Shopping Cart**: Full shopping cart functionality with quantity management
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- 💾 **Local Storage**: Cart persists even after page refresh
- 🎨 **Modern UI**: Clean, attractive design with smooth animations
- ⚡ **Vite**: Fast development and build tool

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
desicrunch/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Products.jsx
│   │   ├── ProductCard.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── CartModal.jsx
│   │   └── Notification.jsx
│   ├── hooks/
│   │   └── useCart.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## How to Use

1. **Browse Products**: Scroll down to see Lahori Pora and Marunda
2. **Add to Cart**: Click "Add to Cart" on any product
3. **View Cart**: Click the cart icon in the top right
4. **Manage Items**: Increase/decrease quantities or remove items
5. **Checkout**: Click "Checkout" to complete your order

## Customization

### Change Prices
Edit the products array in `src/components/Products.jsx`:
```jsx
{
  id: 'lahori-pora',
  name: 'Lahori Pora',
  price: 12.99,  // Change this
  // ...
}
```

### Add More Products
Add a new object to the products array in `src/components/Products.jsx`:
```jsx
{
  id: 'new-product',
  name: 'New Product',
  description: 'Product description',
  price: 15.99,
  emoji: '🍕'
}
```

### Change Colors
Edit the CSS variables in `src/styles.css`:
```css
:root {
    --primary-color: #ff6b35;
    --secondary-color: #f7931e;
    /* ... */
}
```

## Technologies Used

- **React 18**: UI library
- **Vite**: Build tool and dev server
- **CSS3**: Styling with custom properties

## Browser Support

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## License

Free to use and modify for your business.

---

Made with ❤️ for authentic desi food lovers!

