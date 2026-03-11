# Vaco Blog Application

Live App: https://vaco-built.onrender.com/?admin=false

A production-grade, single-page React application for creating, managing, and reading blog posts. Built with modern React patterns, focusing on robust architecture, maintainability, and a premium user experience.

---

## 🚀 Tech Stack

- **Framework**: [React 19](https://react.dev/) with [Vite](https://vitejs.dev/)
- **Routing**: [TanStack Router](https://tanstack.com/router) (Type-safe routing)
- **Data Fetching & State**: [TanStack Query](https://tanstack.com/query) (React Query)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Form Management**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Rich Text Editor**: [Tiptap](https://tiptap.dev/)
- **HTTP Client**: [Axios](https://axios-http.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Toast Notifications**: [React Hot Toast](https://react-hot-toast.com/)

---

## ✨ Features & Functionalities

### 1. Posts List (List View)
Displays all blog posts efficiently with a clean, modern UI. Posts are automatically sorted in chronological order (newest first).
![Posts List](/public/image.png)

### 2. Posts List (Grouped / Timeline View)
Users can seamlessly toggle into a "Grouped" view, sorting posts by Month and Year natively. Features an animated, collapsible accordion UX.
![alt text](/public/image-1.png)

### 3. Rich Text Editing (Create / Edit)
A fully functional WYSIWYG editor using Tiptap. Users can format text with bold, italics, headings, quotes, and lists. Edits are safely handled via Zod and React Hook Form schemas. 
![alt text](/public/image-2.png)

### 4. Post Details
A dedicated view for reading a single post. Renders raw HTML securely using Tailwind's Typography plugin (`@tailwindcss/typography`) to guarantee perfect reading aesthetics (Swiss Modernism style).
![alt text](/public/image-3.png)

### 5. Admin Mode & Sample Generation
Hidden behind a query parameter (`?admin=true`), administrators have the ability to explicitly wipe the database ("Delete All") or hydrate it with placeholder data ("Load Samples").
![alt text](/public/image-4.png)

---

## 🏗️ Architectural Decisions

This application heavily leans on modular, scalable enterprise patterns:

1. **Presentational / Container Pattern**: 
   - Strict separation of concerns. `components/` are "dumb" (strictly UI, zero network requests). 
   - `containers/` are "smart" (they orchestrate React Query hooks, routing params, and pass data down via props).
2. **Feature-Sliced Design**: 
   - Domain logic is modularized. The `src/features/posts/` directory self-contains its own types, API hooks, routes, and components.
3. **Abstracted Service Layer**: 
   - Uses an Object-Oriented `BaseService` class for raw `axios` HTTP calls. Domain services (like `PostsService`) extend it for clean, typed CRUD operations.
4. **Centralized Query Keys**:
   - React Query cache invalidation is handled safely via a `postKeys` factory to eliminate typo-driven caching bugs.
5. **Skeleton Loaders over Spinners**:
   - Reduces Cumulative Layout Shift (CLS) by utilizing UI-matching Skeleton loaders during API fetches.

---

## 📁 Project Structure

```bash
src/
├── app/                  # Application root setup (Providers, Global Router)
├── assets/               # Static assets (fonts, images, SVGs)
├── features/             # Feature-based domain logic
│   └── posts/            # The core "Posts" domain
│       ├── api/          # Network layer specific to posts
│       ├── components/   # Pure UI presentational components
│       ├── containers/   # Smart components for data fetching
│       ├── hooks/        # React Query and Form hooks (*.hook.ts)
│       ├── routes/       # TanStack Router definitions
│       ├── types/        # TypeScript interfaces and Zod schemas
│       └── utils/        # Date parsing, excerpts, etc.
├── shared/               # Globally shared resources
│   ├── components/       # Reusable UI (Buttons, Skeletons, RTE)
│   ├── lib/              # Core libraries (Axios instance)
│   ├── services/         # BaseService & API subclasses
│   └── utils/            # General helpers (`cn` class merger)
└── index.css             # Tailwind v4 configuration + imports
```

---

## ⚙️ Local Development

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Linting & Code Quality**
   ```bash
   npm run lint
   ```
