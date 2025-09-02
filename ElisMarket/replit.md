# Overview

Eli's Marketplace is a full-stack e-commerce web application built with React and Express. The application provides a modern shopping experience with product browsing, category filtering, shopping cart functionality, and checkout capabilities. It features a responsive design using Tailwind CSS and shadcn/ui components, with PostgreSQL for data persistence and Drizzle ORM for database operations.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side is built with React 18 and TypeScript, utilizing a modern component-based architecture:

- **Routing**: Uses Wouter for lightweight client-side routing
- **State Management**: React Query (@tanstack/react-query) for server state management and React Context for client-side state (cart functionality)
- **Styling**: Tailwind CSS with custom CSS variables for theming, shadcn/ui component library for consistent UI components
- **Build System**: Vite for fast development and optimized production builds
- **Component Structure**: Organized into feature-based directories (pages, components/layout, components/ui, components/product, components/cart)

The application follows a monorepo structure with shared types and schemas between client and server via a `shared` directory.

## Backend Architecture
The server-side uses Express.js with TypeScript:

- **API Design**: RESTful API endpoints for categories, products, and cart operations
- **Middleware**: Custom logging middleware, JSON parsing, error handling
- **Development Setup**: Vite middleware integration for seamless full-stack development
- **Data Layer**: Abstract storage interface with in-memory implementation for development (MemStorage class)

## Data Storage
- **Database**: PostgreSQL configured via Drizzle ORM
- **Schema Management**: Drizzle Kit for migrations and schema evolution
- **Connection**: Neon Database serverless PostgreSQL
- **Development Storage**: In-memory storage implementation with seeded data for development/testing

## Key Features
- **Product Catalog**: Hierarchical categories, product filtering, search functionality
- **Shopping Cart**: Session-based cart persistence, quantity management, real-time updates
- **User Interface**: Responsive design, mobile-friendly navigation, cart sidebar, toast notifications
- **Form Handling**: React Hook Form with Zod validation via drizzle-zod integration

## State Management Pattern
- Server state managed through React Query with custom query functions
- Client state (cart, UI) managed via React Context providers
- Session-based cart persistence using localStorage for session management

# External Dependencies

## Core Framework Dependencies
- **React 18**: Frontend framework with TypeScript support
- **Express.js**: Backend web framework
- **Vite**: Build tool and development server
- **Wouter**: Lightweight routing library

## Database & ORM
- **@neondatabase/serverless**: Serverless PostgreSQL client
- **drizzle-orm**: Type-safe ORM for PostgreSQL
- **drizzle-kit**: Database migration and management tool

## UI & Styling
- **Tailwind CSS**: Utility-first CSS framework
- **@radix-ui/***: Comprehensive collection of UI primitives
- **class-variance-authority**: Utility for creating variant-based component APIs
- **clsx**: Utility for conditional CSS classes
- **embla-carousel-react**: Carousel component library

## Form & Validation
- **react-hook-form**: Performant forms with easy validation
- **@hookform/resolvers**: Resolvers for various validation libraries
- **zod**: TypeScript-first schema validation

## State Management
- **@tanstack/react-query**: Server state management and caching

## Development Tools
- **typescript**: Type checking and enhanced development experience
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Development tooling for Replit environment