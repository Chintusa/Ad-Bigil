# Ad-Vigil: Billboard Reporting System

## Overview

Ad-Vigil is a web application that allows citizens to report unauthorized billboard advertisements. The system provides a dashboard for submitting reports with GPS coordinates and descriptions, and managing report statuses through an intuitive interface. Built as a full-stack application with modern technologies, it serves as a civic engagement platform for urban billboard regulation and oversight.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Full-Stack Architecture Pattern
The application follows a monorepo structure with clear separation between client and server code, sharing common schemas and types between frontend and backend through a shared directory.

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool and development server
- **UI Framework**: Shadcn/ui component library built on Radix UI primitives with Tailwind CSS for styling
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with CRUD operations for report management
- **Validation**: Zod schemas for request/response validation shared between client and server
- **Error Handling**: Centralized error middleware with structured error responses

### Database & ORM
- **Database**: PostgreSQL as the primary database
- **ORM**: Drizzle ORM for type-safe database operations
- **Connection**: Neon serverless PostgreSQL with connection pooling
- **Migrations**: Drizzle Kit for database schema migrations
- **Schema Design**: 
  - Reports table with geolocation (latitude/longitude), description, status tracking
  - Users table for basic authentication structure
  - Enum-based status management (pending, in_review, resolved, dismissed)

### Development & Build System
- **Build Tool**: Vite for frontend bundling with hot module replacement
- **Backend Build**: esbuild for server-side bundling and production builds
- **Type Checking**: Shared TypeScript configuration across client, server, and shared modules
- **Development**: Concurrent development server setup with API proxy

### Data Flow Architecture
- **Client-Server Communication**: REST API with JSON payloads
- **Caching Strategy**: React Query handles client-side caching with automatic invalidation
- **Real-time Updates**: Query invalidation triggers for maintaining data consistency
- **Form Validation**: Client-side validation with Zod schemas, server-side validation as fallback

### Component Architecture
- **UI Components**: Modular component library with consistent design patterns
- **Feature Components**: Page-specific components for reports, dashboard, and forms
- **Custom Hooks**: Reusable hooks for toast notifications and responsive design
- **Layout Pattern**: Single-page application with component-based routing

## External Dependencies

### Core Runtime Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL connection for Neon database
- **drizzle-orm**: Type-safe SQL query builder and ORM
- **express**: Web application framework for Node.js API server
- **@tanstack/react-query**: Server state management and caching library

### UI & Component Libraries
- **@radix-ui/***: Comprehensive set of low-level UI primitives for accessible components
- **shadcn/ui**: Pre-built component library built on Radix UI
- **lucide-react**: Icon library for consistent iconography
- **tailwindcss**: Utility-first CSS framework for styling

### Form & Validation
- **react-hook-form**: Form state management and validation
- **@hookform/resolvers**: Integration between React Hook Form and validation libraries
- **zod**: Type-safe schema validation for forms and API
- **drizzle-zod**: Integration between Drizzle ORM and Zod schemas

### Development Tools
- **vite**: Frontend build tool and development server
- **typescript**: Static type checking and enhanced developer experience
- **esbuild**: Fast JavaScript bundler for production builds
- **drizzle-kit**: Database migration and schema management tool

### Utility Libraries
- **wouter**: Lightweight routing library for React
- **date-fns**: Date manipulation and formatting utilities
- **clsx & tailwind-merge**: Utility functions for conditional CSS classes
- **nanoid**: URL-safe unique string ID generator

### Replit Integration
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay for Replit environment
- **@replit/vite-plugin-cartographer**: Development tooling for Replit code mapping