# AI Powered Search Booking Website - Frontend

**Live Website:** [https://aidf-front-end.vercel.app/](https://aidf-front-end.vercel.app/)

**Backend Repository:** [Niroshana-98/aidf-back-end](https://github.com/Niroshana-98/aidf-back-end)

## Project Introduction

This is a modern, responsive frontend application for an AI-powered search and booking website. The project leverages cutting-edge technologies to deliver a seamless user experience with intelligent search capabilities, secure authentication, and smooth animations. Users can search, filter, and book services with an intuitive interface powered by artificial intelligence.

## Tech Stack

The frontend is built with the following technologies:

- **React** - JavaScript library for building user interfaces with component-based architecture
- **Vite** - Next-generation frontend build tool providing fast development and optimized production builds
- **JavaScript** - Core programming language for dynamic functionality
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development and responsive design
- **Clerk** - Complete authentication and user management solution
- **shadcn/ui** - High-quality, accessible React components built on Radix UI and Tailwind CSS
- **Framer Motion** - Animation library for creating smooth, interactive motion effects
- **Lucide React** - Beautiful, consistent icon library for React applications

## Environment Variables

Create a `.env` file in the project root directory with the following environment variables:

```
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key_here
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key_here
VITE_API_BASE_URL=your_api_base_url_here
```

### Variable Descriptions

- **VITE_CLERK_PUBLISHABLE_KEY** - Publicly accessible Clerk API key for authentication and user management
- **VITE_STRIPE_PUBLISHABLE_KEY** - Stripe public key for payment processing functionality
- **VITE_API_BASE_URL** - Base URL for your backend API (e.g., `http://localhost:3000/api` or your production API URL)

**Note:** The `CLERK_SECRET_KEY` should be kept secure and only used on your backend server. Do not expose it in your frontend code or environment variables.

## Installation Guide

Follow these steps to set up and run the project locally:

### Prerequisites

Ensure you have the following installed on your system:
- Node.js (v16 or higher)
- npm or yarn package manager

### Step 1: Clone the Repository

```bash
git clone https://github.com/Niroshana-98/aidf-front-end.git
cd aidf-front-end
```

### Step 2: Install Dependencies

Install all required project dependencies using npm or yarn:

```bash
npm install
```

or if using yarn:

```bash
yarn install
```

### Step 3: Configure Environment Variables

Create a `.env` file in the root directory of your project:

```bash
cp .env.example .env
```

Update the `.env` file with your actual credentials:

```
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_key
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_key
VITE_API_BASE_URL=http://localhost:5000/api
```

### Step 4: Start Development Server

Run the development server to start building and testing:

```bash
npm run dev
```

or with yarn:

```bash
yarn dev
```

The application will be available at `http://localhost:5173` (default Vite port).

### Step 5: Build for Production

When ready to deploy, create an optimized production build:

```bash
npm run build
```

or with yarn:

```bash
yarn build
```

The optimized files will be generated in the `dist` directory.

### Step 6: Preview Production Build

To test the production build locally:

```bash
npm run preview
```

or with yarn:

```bash
yarn preview
```

## Project Structure

```
project-root/
├── src/
│   ├── components/          # Reusable React components
│   ├── pages/               # Page components
│   ├── hooks/               # Custom React hooks
│   ├── utils/               # Utility functions
│   ├── assets/              # Images, fonts, static files
│   ├── styles/              # Global CSS and Tailwind config
│   ├── App.jsx              # Main application component
│   └── main.jsx             # Application entry point
├── public/                  # Public static assets
├── .env                     # Environment variables (create this file)
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── package.json             # Project dependencies and scripts
└── README.md                # This file
```

## Getting Started with Development

1. Familiarize yourself with the project structure
2. Check `src/components` to see existing components
3. Update environment variables with your actual API keys
4. Start the development server and begin building features
5. Use Tailwind CSS classes for styling
6. Implement animations with Framer Motion
7. Use Lucide React icons for consistent iconography

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm run preview` - Preview production build locally
- `npm run lint` - Run linter (if configured)

## Useful Resources

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Clerk Documentation](https://clerk.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Lucide React Icons](https://lucide.dev/)

## Support & Troubleshooting

If you encounter issues during installation or development, ensure that:
- All environment variables are correctly set
- Node.js version is compatible (v16+)
- Dependencies are properly installed
- Your backend API is running and accessible at the configured API base URL
- Clerk and Stripe accounts are properly configured


---

Happy coding! 🚀
