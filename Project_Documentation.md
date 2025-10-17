# Cloth Brand Website – Project Documentation

## Overview
This project delivers a modern, responsive web platform for a clothing brand, featuring a user-friendly shopping experience, admin management, and secure backend services.

---

## Features
- **Home Page:** Attractive hero section, featured products, and brand highlights.
- **Product Catalog:** Browse, filter, and search products by category, price, and color.
- **Product Details:** Detailed view with images, description, price, rating, and add-to-cart.
- **Shopping Cart:** Add, remove, and update products; view total price.
- **Contact Form:** Customers can send messages to the brand.
- **Admin Panel:** Manage products, categories, and view contact messages securely.
- **Authentication:** Secure login for admin users.
- **Image Uploads:** Product images stored securely.

---

## Technology Stack
- **Frontend:** React, Redux, Tailwind CSS
- **Backend:** Node.js, Express, MongoDB (via Mongoose)
- **Database:** MongoDB Atlas (cloud-hosted)
- **Image Hosting:** Cloudinary (recommended)
- **Deployment:**
  - Frontend: Vercel (or Netlify/Cloudflare Pages)
  - Backend: Fly.io, Render, or Railway

---

## Deployment Instructions
### Frontend (React)
1. Push the `front-end` folder to a GitHub repository.
2. Connect the repo to Vercel (https://vercel.com) and deploy.
3. Set the API endpoint in the frontend to your backend URL.

### Backend (Node.js/Express)
1. Push the `backend` folder to a GitHub repository.
2. Deploy to Fly.io, Render, or Railway.
3. Set environment variables:
   - `MONGODB_URI` (from MongoDB Atlas)
   - `CLOUDINARY_URL` (from Cloudinary)
   - `JWT_SECRET` (for authentication)
   - `PORT` (if required)

### Database
- Create a free cluster on MongoDB Atlas and copy the connection string.

### Image Hosting
- Create a free Cloudinary account and get your API keys.

---

## Usage Instructions
- Visit the deployed frontend URL (e.g., https://yourbrand.vercel.app).
- Browse products, add to cart, and checkout.
- Admins can log in to manage products and view messages.

---

## How to Test
- Go to `/products` to view all products and their descriptions.
- Add products to cart and verify cart updates.
- Submit a contact form and check admin panel for new messages.
- Log in as admin to add/edit/delete products and categories.

---

## Support & Customization
For further customization, new features, or support, please contact the development team.

---

## Credentials & Links
- **Frontend:** [Vercel Deployment URL]
- **Backend:** [API Deployment URL]
- **Admin Login:** [Admin URL] (credentials provided separately)
- **Database:** MongoDB Atlas (credentials provided separately)
- **Image Hosting:** Cloudinary (credentials provided separately)

---

Thank you for choosing us for your digital transformation!
