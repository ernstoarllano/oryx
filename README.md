# React + TypeScript + Vite

A modern React application built with TypeScript, featuring a comprehensive user management system with CRUD operations, data tables, and a polished UI.

## Project Goals

This project demonstrates modern React patterns and explores TanStack Router as an alternative to Next.js for applications that don't require server-side rendering. The focus is on simplicity, type safety, and developer experience.

## Design System Solutions

During my conversation with Matthew Stevens, we discussed some challenges with Monte Carlo's current design system, particularly around data visualization components like charts and tables. This project demonstrates solutions to those pain points through:

- **Advanced Data Tables**: Built with TanStack Table featuring global search, column visibility toggles, row selection, and sorting
- **Interactive Charts**: Implemented with Recharts and shadcn/ui, showcasing responsive area charts with time range filtering
- **Consistent UI Patterns**: Reusable components with proper TypeScript integration and accessibility features
- **Modern Styling**: CSS variables for theming, responsive design, and clean visual hierarchy

These components showcase the type of robust, production-ready solutions I've built in my current role, addressing common design system challenges around data presentation and user interaction.

## Quick Start

```bash
# Install dependencies
bun install

# Start development server
bun dev

# Run tests
bun run test

# Run e2e tests
bun run test:e2e

# Lint and format
bun lint
bun format
```

## Architecture Overview

### Core Technologies

- **React 19** with TypeScript for type safety
- **TanStack Router** for file-based routing with type safety
- **TanStack Query v5** for server state management with Suspense
- **TanStack Table** for powerful data table functionality
- **React Hook Form + Zod** for form handling and validation
- **Tailwind CSS v4** for styling with CSS variables
- **shadcn/ui** for accessible, customizable components
- **Sonner** for toast notifications
- **Vitest + Playwright** for comprehensive testing

### Project Structure

```
src/
├── app/                         # TanStack Router file-based routes
│   ├── __root.tsx               # Root layout with providers
│   ├── index.tsx                # Dashboard page
│   └── users/                   # Users feature pages
├── api/                         # API client and service modules
│   ├── client.ts                # Generic API client with abort signals
│   └── users.ts                 # Users API service with CRUD operations
├── components/                  # Feature-based components
│   ├── app/                     # App-level components
│   │   ├── app-sidebar.tsx      # Main navigation sidebar
│   │   └── app-breadcrumb.tsx   # Dynamic breadcrumb navigation
│   ├── users/                   # User-specific components
│   │   ├── user-dropdown.tsx    # User profile dropdown
│   │   └── users-data-table.tsx # Users-specific table configuration
│   ├── dialogs/                 # Dialog components
│   │   ├── user-create-dialog.tsx
│   │   └── user-edit-dialog.tsx
│   ├── errors/                  # Error handling components
│   │   └── error-boundary.tsx
│   ├── loading/                 # Loading state components
│   │   └── loading-spinner.tsx
│   ├── charts/                  # Chart components
│   │   └── area-chart.tsx
│   └── data-table.tsx           # Generic data table with search/filter
├── hooks/                       # Custom React hooks
│   └── use-users.ts             # User CRUD operations with TanStack Query
├── lib/                         # Utility functions and configurations
│   ├── query-client.ts          # TanStack Query configuration
│   └── validations/             # Zod schemas for form validation
├── types/                       # TypeScript type definitions
│   └── api.ts                   # API response types
├── ui/                          # Primitive components
└── styles/                      # Global styles and CSS variables
    └── global.css               # Tailwind + custom CSS variables
```

## Key Features

### 1. User Management System

- **CRUD Operations**: Create, read, update, and delete users
- **Real API Integration**: Uses JSONPlaceholder API with TanStack Query
- **Form Validation**: React Hook Form with Zod schemas
- **Toast Notifications**: Success/error feedback with Sonner

### 2. Advanced Data Table

- **Global Search**: Search across all columns simultaneously
- **Column Visibility**: Toggle columns on/off
- **Row Selection**: Multi-select with checkboxes

### 3. Modern UI/UX

- **Collapsible Sidebar**: Icon-only mode with tooltips
- **Breadcrumb Navigation**: Dynamic route-based breadcrumbs
- **User Profile Dropdown**: Account management with actions
- **Consistent Theming**: CSS variables for easy customization
- **Accessibility**: ARIA labels, keyboard navigation, screen reader support

## Architecture Decisions

### Why TanStack Router?

- **File-based routing** makes navigation intuitive
- **Type-safe routing** prevents broken links at compile time
- **Built-in data loading** with loaders and search params
- **Nested layouts** for consistent UI structure

### Why TanStack Query v5?

- **Server state management** with caching and synchronization
- **Suspense integration** for better loading states
- **Optimistic updates** for immediate user feedback
- **Background refetching** keeps data fresh
- **Error boundaries** for graceful error handling

```mermaid
flowchart TD
    A["Component requests<br/>data"] --> B["Check cache<br/>for existing data"]
    B --> C{"Data in cache?"}
    C -- Yes --> D["Return cached<br/>data immediately"]
    C -- No --> E["Show loading<br/>state"]
    E --> F["Fetch data<br/>from API"]
    F --> G["Store in cache<br/>with key"]
    G --> H["Return fresh<br/>data to component"]
    D --> I["Component renders<br/>with data"]
    H --> I
    I --> J["User interacts<br/>with data"]
    J --> K["Trigger mutation<br/>or refetch"]
    K --> L["Update cache<br/>automatically"]
    L --> I

    classDef decision fill:#ffd700,stroke:#333,stroke-width:2px
    classDef action fill:#90EE90,stroke:#333,stroke-width:2px
    classDef process fill:#87CEEB,stroke:#333,stroke-width:2px

    style A fill:#f9f,stroke:#333,stroke-width:2px
    style B fill:#87CEEB,stroke:#333,stroke-width:2px
    style C fill:#ffd700,stroke:#333,stroke-width:2px
    style D fill:#90EE90,stroke:#333,stroke-width:2px
    style E fill:#ffd700,stroke:#333,stroke-width:2px
    style F fill:#f9f,stroke:#333,stroke-width:2px
    style G fill:#90EE90,stroke:#333,stroke-width:2px
    style H fill:#90EE90,stroke:#333,stroke-width:2px
    style I fill:#87CEEB,stroke:#333,stroke-width:2px
    style J fill:#ffd700,stroke:#333,stroke-width:2px
    style K fill:#f9f,stroke:#333,stroke-width:2px
    style L fill:#90EE90,stroke:#333,stroke-width:2px
```

## **Why TanStack Virtual?**

- **Performance optimization** for large datasets
- **Memory efficiency** with minimal DOM elements
- **Automatic buffering** for seamless user experience
- **Framework agnostic** works with any React setup

```mermaid
flowchart TD
    A["API Call<br/>Load 50 results"] --> B["Load 50 items<br/>into memory"]
    B --> C["Add buffer<br/>of 10 items"]
    C --> D["Render visible<br/>5 items only"]
    D --> E["User scrolls<br/>past buffer"]
    E --> F["Load more 25<br/>results from API"]
    F --> G["Update buffer<br/>with new data"]
    G --> D

    classDef decision fill:#ffd700,stroke:#333,stroke-width:2px
    classDef action fill:#90EE90,stroke:#333,stroke-width:2px
    classDef process fill:#87CEEB,stroke:#333,stroke-width:2px

    style A fill:#f9f,stroke:#333,stroke-width:2px
    style B fill:#87CEEB,stroke:#333,stroke-width:2px
    style C fill:#90EE90,stroke:#333,stroke-width:2px
    style D fill:#90EE90,stroke:#333,stroke-width:2px
    style E fill:#ffd700,stroke:#333,stroke-width:2px
    style F fill:#f9f,stroke:#333,stroke-width:2px
    style G fill:#90EE90,stroke:#333,stroke-width:2px
```

### Why React Hook Form + Zod?

- **Performance**: Uncontrolled components with minimal re-renders
- **Type safety**: Zod schemas provide runtime validation
- **Developer experience**: Excellent TypeScript integration

### Why shadcn/ui?

- **Accessibility**: Built on Radix UI primitives
- **Customizable**: Copy-paste components, not npm dependencies
- **Consistent**: Unified design system
- **Modern**: Uses latest React patterns and CSS features

### Why Tailwind CSS v4?

- **Utility-first**: Rapid development with consistent spacing
- **CSS variables**: Easy theming and customization
- **Performance**: Purged unused styles in production
- **Developer experience**: IntelliSense and consistent API

## Styling Approach

### CSS Variables

The app uses CSS custom properties for consistent theming:

```css
:root {
  --primary: hsl(201 46% 20%);
  --sidebar: hsl(207 100% 10%);
  --background: hsl(0 0% 100%);
  /* ... */
}
```

## Package Management

Using **Bun** for faster package management:

- **Faster installs** than npm/yarn
- **Built-in bundler** for development
- **TypeScript support** out of the box

## Next Steps

### Future Enhancements

1. **React 19 Features**:
   - **React Compiler**: Automatic memoization and optimization
   - **Actions**: Server actions for form handling and mutations
   - **use() Hook**: Suspense-based data fetching
   - **Document Metadata**: Built-in SEO and meta tag management
   - **Activity**: Enhanced loading states and transitions

2. **Advanced Features**:
   - **Advanced filtering** with date ranges and categories
   - **Export functionality** (CSV, PDF)
   - **Dark mode** implementation
   - **Context patterns** with TanStack Query for complex state management

### Getting Started

1. Clone the repository
2. Run `bun install` to install dependencies
3. Run `bun dev` to start the development server
4. Open `http://localhost:5173` in your browser

### Code Standards

- Follow the existing TypeScript patterns
- Use functional components with hooks
- Write tests for new features
- Update documentation for API changes
- Follow the established file naming conventions (kebab-case)

### Pull Request Process

1. Create a feature branch from `main`
2. Make your changes with tests
3. Ensure all tests pass (`bun test`)
4. Update documentation if needed
5. Submit a pull request with a clear description

## Resources

- [TanStack Router Docs](https://tanstack.com/router)
- [TanStack Query Docs](https://tanstack.com/query)
- [TanStack Table Docs](https://tanstack.com/table)
- [shadcn/ui Components](https://ui.shadcn.com)
- [React Hook Form Docs](https://react-hook-form.com)
- [Tailwind CSS Docs](https://tailwindcss.com)
