# ProductShow - Next.js Application

A modern product showcase application built with Next.js App Router, featuring authentication, product management, and responsive design.

## Features

- 🔐 Authentication with NextAuth.js (Google OAuth + Credentials)
- 🏠 Landing page with 7 sections (Navbar, Hero, Features, Categories, Testimonials, Newsletter, Footer)
- 📱 Fully responsive design
- 🛍️ Product listing with search and filter
- 📄 Product details page
- ➕ Protected route for adding products
- 📊 Protected route for managing products
- 🎨 Modern UI with Tailwind CSS
- 🔔 Toast notifications
- 🖼️ Mock data implementation (no database required)

## Tech Stack

- Next.js 14 (App Router)
- NextAuth.js for authentication
- Tailwind CSS for styling
- React Icons
- React Hot Toast for notifications

## Routes Summary

| Route | Description | Protected |
|-------|-------------|-----------|
| `/` | Landing page with 7 sections | No |
| `/login` | Login/Register page with Google and credentials | No |
| `/products` | Product listing with search and filter | No |
| `/products/[id]` | Product details page | No |
| `/about` | About page | No |
| `/contact` | Contact page | No |
| `/add-product` | Form to add new products | Yes |
| `/manage-products` | Manage existing products | Yes |

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd product-showcase