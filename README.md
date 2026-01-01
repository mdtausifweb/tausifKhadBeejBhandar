# KHAD Frontend

**KHAD** is a modern e-commerce platform for agricultural products, offering farmers and gardeners access to quality fertilizers, pesticides, tools, and more with fast delivery across Pakistan.

## Project Overview

- **Framework:** Next.js 15 with TypeScript
- **Styling:** CSS Modules + Custom CSS
- **State Management:** React Context (ready to integrate)
- **API Routes:** Node.js backend integration ready
- **Target Users:** Farmers, gardeners, agricultural professionals

## Features

### Core Structure
- ✅ **Header Component** - Navigation, search, language selector, user menu, cart icon
- ✅ **Footer Component** - Company info, quick links, social links, newsletter signup
- ✅ **Home Page** - Hero section, featured products, category showcase
- ✅ **Product Listing** - Product grid with filters, ratings, stock status
- ✅ **Admin Dashboard** - Analytics, product management, order management
- ✅ **User Dashboard** - Order history, profile management, recommendations

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with Header & Footer
│   ├── (public)/               # Public routes
│   │   ├── page.tsx            # Home page
│   │   ├── products/           # Product listing
│   │   ├── [productId]/        # Product detail
│   │   ├── cart/               # Shopping cart
│   │   ├── checkout/           # Checkout page
│   │   ├── blog/               # Blog posts
│   │   └── categories/         # Category pages
│   ├── admin/                  # Admin section
│   │   ├── dashboard/          # Dashboard overview
│   │   ├── products/           # Product management
│   │   ├── orders/             # Order management
│   │   ├── users/              # User management
│   │   ├── analytics/          # Analytics page
│   │   └── content/            # Blog/FAQ management
│   ├── user/                   # User section
│   │   ├── dashboard/          # User dashboard
│   │   ├── profile/            # Profile settings
│   │   ├── orders/             # Order history
│   │   └── recommendations/    # Personalized recommendations
│   ├── api/                    # API Routes
│   │   ├── auth/               # Authentication
│   │   ├── products/           # Product API
│   │   ├── orders/             # Order API
│   │   └── users/              # User API
│   └── components/
│       └── layout/
│           ├── Header/         # Header components
│           ├── Footer/         # Footer components
│           └── Sidebar/        # Sidebar components
└── types/                      # TypeScript types

```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/khad_frontend.git

# Navigate to project directory
cd khad_frontend

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
```

### Development

```bash
# Start development server
npm run dev

# Open in browser
# http://localhost:3000
```

### Building

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm test` - Run tests (React Testing Library configured)

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
# tausifKhadBeejBhandar
