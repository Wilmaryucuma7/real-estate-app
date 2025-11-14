# Real Estate App 🏡

A modern, responsive real estate application built with **Next.js 16**, **TypeScript**, and **Tailwind CSS**. Features a stunning liquid glass design aesthetic with server-side rendering for optimal performance and SEO.

## ✨ Features

- 🏠 **Property Listings** - Browse properties with advanced filtering (name, address, price range)
- 🔍 **Detailed Property View** - View complete property information with image galleries
- 👤 **Owner Profiles** - Explore property owners and their portfolios
- 📊 **Transaction History** - View property traces and historical transactions
- 🎨 **Liquid Glass Design** - Modern glassmorphism UI with smooth animations
- ⚡ **SSR & Suspense** - Server-side rendering with React Suspense for optimal UX
- 📱 **Fully Responsive** - Seamless experience across all devices
- 🌐 **SEO Optimized** - Dynamic metadata generation for better search visibility
- 🔄 **Client-side Pagination** - Smooth navigation without full page reloads

## 🛠 Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **State Management:** React Server Components + Client Components
- **API Integration:** RESTful API with type-safe fetch wrappers
- **Design Pattern:** Clean Architecture with separation of concerns

## 📁 Project Structure

```
real-estate-app/
├── app/                          # Next.js app directory
│   ├── layout.tsx               # Root layout with header/footer
│   ├── page.tsx                 # Home page - Properties list
│   ├── error.tsx                # Global error boundary
│   ├── not-found.tsx            # Global 404 page
│   ├── properties/
│   │   └── [slug]/
│   │       ├── page.tsx         # Property detail page
│   │       └── not-found.tsx    # 404 page for properties
│   └── owners/
│       ├── page.tsx             # Owners list page
│       └── [id]/
│           └── properties/
│               ├── page.tsx     # Owner's properties page
│               └── not-found.tsx
├── components/
│   ├── ui/                      # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── badge.tsx
│   │   ├── pagination.tsx
│   │   ├── skeletons.tsx       # Loading skeletons
│   │   ├── empty-state.tsx
│   │   └── error-message.tsx
│   ├── layout/                  # Layout components
│   │   ├── header.tsx
│   │   └── footer.tsx
│   ├── properties/              # Property-related components
│   │   ├── property-card.tsx
│   │   ├── owner-badge.tsx     # Async component with Suspense
│   │   ├── owner-card.tsx      # Detailed owner card
│   │   ├── property-traces.tsx
│   │   ├── properties-filter.tsx
│   │   └── properties-grid.tsx
│   └── owners/                  # Owner-related components
│       ├── owner-card-list.tsx
│       └── owners-grid.tsx
├── lib/
│   ├── api/                     # API service layer
│   │   ├── client.ts           # Base fetch wrapper
│   │   ├── properties.ts       # Properties endpoints
│   │   └── owners.ts           # Owners endpoints
│   ├── types/                   # TypeScript type definitions
│   │   └── api.types.ts        # API response types
│   ├── config/                  # Configuration
│   │   └── constants.ts        # App constants
│   └── utils/                   # Utility functions
│       ├── helpers.ts          # Helper functions
│       └── cn.ts               # Class name utility
└── globals.css                  # Global styles + Liquid Glass design system
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm
- Backend API running (see API Configuration below)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd real-estate-app
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Configure environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

4. **Run the development server**
   ```bash
   pnpm dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 API Configuration

The application expects a RESTful API with the following endpoints:

### Properties Endpoints
- `GET /api/Properties` - List properties with filters and pagination
- `GET /api/Properties/{id}` - Get property by ID
- `GET /api/Properties/by-name/{slug}` - Get property by slug
- `GET /api/Properties/{slug}/traces` - Get property transaction history

### Owners Endpoints
- `GET /api/Owners` - List owners with pagination
- `GET /api/Owners/{id}` - Get owner by ID
- `GET /api/Owners/{id}/properties` - Get owner's properties

For detailed API schema, refer to the Swagger documentation provided by the backend.

## 📄 Available Scripts

```bash
# Development
pnpm dev          # Start development server

# Production
pnpm build        # Build for production
pnpm start        # Start production server

# Linting
pnpm lint         # Run ESLint
```

## 🎨 Design System

The application features a **Liquid Glass** design system with:

- **Glassmorphism effects** - Frosted glass UI elements with backdrop blur
- **Smooth animations** - Fade-in and slide-up transitions
- **Responsive grid layouts** - Adaptive layouts for all screen sizes
- **Custom color palette** - Blue primary color with purple accents
- **Dark mode support** - Automatic dark mode based on system preferences

### CSS Custom Properties

```css
--glass-bg: rgba(255, 255, 255, 0.7);
--glass-border: rgba(255, 255, 255, 0.2);
--glass-shadow: rgba(0, 0, 0, 0.1);
```

## 🏗 Architecture

### Clean Architecture Principles

1. **Separation of Concerns**
   - UI Components (`components/`)
   - Business Logic (`lib/api/`)
   - Type Definitions (`lib/types/`)
   - Utilities (`lib/utils/`)

2. **Server-Side Rendering**
   - Page-level data fetching with `async` components
   - React Suspense for progressive loading
   - Skeleton loaders for better UX

3. **Type Safety**
   - Full TypeScript coverage
   - API response types based on Swagger schema
   - Type-safe routing with constants

4. **Error Handling**
   - API-level error handling with custom `ApiError` class
   - Global error boundary for runtime errors
   - User-friendly error messages
   - Graceful fallbacks for missing data

## 🔍 Key Features Explained

### Server-Side Rendering (SSR)

All pages use SSR for optimal performance and SEO:

```typescript
// Example: Property detail page
export default async function PropertyDetailPage({ params }: Props) {
  const property = await getPropertyBySlug(params.slug);
  return <PropertyDetail property={property} />;
}
```

### React Suspense

Owner information is loaded asynchronously with Suspense:

```typescript
<Suspense fallback={<OwnerBadgeSkeleton />}>
  <OwnerBadge ownerId={property.idOwner} />
</Suspense>
```

### Client-Side Filtering

Property filters use URL search params for shareable links:

```typescript
// Filters update URL without full page reload
const updateURL = debounce((filters) => {
  router.push(`/?${params.toString()}`, { scroll: false });
}, 500);
```

## 🌐 Routes

| Route | Description |
|-------|-------------|
| `/` | Home page with property listings and filters |
| `/properties/[slug]` | Property detail page with owner and traces |
| `/owners` | List of all property owners |
| `/owners/[id]/properties` | Properties owned by a specific owner |

## 📱 Responsive Breakpoints

- **Mobile:** < 768px
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px

## 🎯 Best Practices Implemented

✅ **Clean Code**
- Modular components with single responsibility
- Meaningful variable and function names
- Comprehensive comments and documentation

✅ **Performance**
- Server-side rendering for fast initial load
- Image optimization with Next.js Image component
- Debounced search inputs to reduce API calls
- Conditional pagination rendering (hidden for single page)

✅ **User Experience**
- Loading skeletons during data fetching
- Empty states with helpful messages
- Smooth transitions and animations
- Responsive design for all devices

✅ **Accessibility**
- Semantic HTML elements
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus visible styles

✅ **SEO**
- Dynamic metadata generation per page
- Semantic HTML structure
- Server-side rendering
- Proper heading hierarchy

## 🚦 Git Workflow

The project follows conventional commits:

- `feat`: New features
- `fix`: Bug fixes
- `chore`: Maintenance tasks
- `style`: Code style changes
- `refactor`: Code refactoring
- `docs`: Documentation updates

Example branches used:
- `feature/project-setup`
- `feature/ui-components`
- `feature/properties-list`
- `feature/property-detail`
- `feature/owners-pages`

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `http://localhost:5000/api` |

## 🔑 Key Implementation Details

### Pagination Logic
- Pagination controls are hidden when `totalPages <= 1`
- Smart page number display (shows ellipsis for large page counts)
- URL-based navigation maintains filter state

### Suspense Boundaries
- Owner information loads independently per property card
- Property traces load separately from property details
- Prevents blocking the entire page while individual components load

### Error Handling
- API errors are caught and displayed with user-friendly messages
- Global error boundary catches runtime errors
- Custom 404 pages for properties and owners
- Retry functionality for failed requests

## 🐛 Known Issues & Future Improvements

- [ ] Add unit tests with Jest and React Testing Library
- [ ] Add integration tests for API calls
- [ ] Implement property image carousel/lightbox
- [ ] Add property comparison feature
- [ ] Implement favorites/wishlist functionality
- [ ] Add advanced sorting options
- [ ] Implement property map view
- [ ] Add property share functionality

## 📞 Support

For issues, questions, or contributions, please refer to the project repository.

## 📄 License

This project is part of a technical assessment.

---

**Built with ❤️ using Next.js 16 and modern web technologies**
