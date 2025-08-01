# SecureFinance Browser Extension

## Overview

SecureFinance is a React-based browser extension designed for personal finance management and security monitoring. The application provides a dashboard interface that displays financial data including credit cards, transactions, spending analytics, and security notifications in a compact popup format optimized for browser extension use.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React Framework**: Single-page application built with React 18 using TypeScript
- **UI Library**: Comprehensive component system based on shadcn/ui with Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming support (light/dark modes)
- **State Management**: TanStack Query (React Query) for server state management and data fetching
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite with custom configuration for browser extension development

### Backend Architecture
- **Server Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful endpoints serving JSON data for dashboard components
- **Development Setup**: Integrated development server with Vite middleware in development mode
- **Session Management**: Express session handling with PostgreSQL session store

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Design**: Relational structure supporting users, cards, transactions, notifications, bills, and budgets
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Migrations**: Drizzle Kit for schema management and migrations

### Component Architecture
- **Extension Popup**: Fixed-width design (400px) optimized for browser extension constraints
- **Modular Components**: Reusable UI components for cards, metrics, charts, and notifications
- **Responsive Design**: Mobile-first approach with responsive breakpoints
- **Real-time Updates**: Automatic data refresh every 30 seconds for live financial monitoring

### Security Features
- **Fraud Detection**: Transaction monitoring with suspicious activity alerts
- **Card Management**: Instant card blocking capabilities with security notifications
- **User Authentication**: Session-based authentication with secure endpoints
- **Data Validation**: Zod schema validation for type safety and data integrity

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database client with PostgreSQL dialect
- **Connect PG Simple**: PostgreSQL session store for Express sessions

### UI and Styling
- **shadcn/ui**: Pre-built accessible UI components
- **Radix UI**: Unstyled, accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography

### Development Tools
- **Vite**: Fast build tool with hot module replacement
- **TanStack Query**: Data fetching and caching library
- **Wouter**: Lightweight routing library
- **React Hook Form**: Form validation and management
- **Date-fns**: Date manipulation and formatting utilities

### Browser Extension Integration
- **Extension Manifest**: Chrome/Firefox compatible manifest v3 configuration
- **Popup Interface**: 360px fixed-width popup optimized for browser toolbar
- **Background Service**: Notification handling and periodic fraud alert checking
- **Build System**: Automated extension packaging with asset optimization
- **Installation Process**: Developer mode installation for Chrome, Edge, and Firefox
- **API Integration**: Local development server connection for real-time financial data