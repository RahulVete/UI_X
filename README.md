# UI_X - Project Architecture & Design Documentation

## Overview

UI_X is a modern web application built with Nuxt 4 and Vue 3, demonstrating a hybrid approach that combines traditional Vue components with Web Components (Custom Elements) for maximum framework interoperability.

---

## Tools & Generators

| Tool | Version | Purpose |
|------|---------|---------|
| **Nuxt** | ^4.4.2 | Full-stack Vue framework with file-based routing, SSR/SSG support |
| **Vue** | ^3.5.33 | Reactive UI library with Composition API |
| **Vue Router** | ^5.0.6 | Client-side routing |
| **Tailwind CSS** | ^3.4.1 | Utility-first CSS framework |
| **@nuxtjs/tailwindcss** | ^6.14.0 | Official Nuxt integration for Tailwind |
| **PostCSS** | ^8.5.12 | CSS transformation pipeline |
| **Autoprefixer** | ^10.5.0 | Vendor prefix automation |

---

## Architecture

### Project Structure

```
UI_X/
├── app/
│   ├── app.vue              # Root app component (Nuxt 4 structure)
│   └── pages/               # File-based routing
│       ├── index.vue        # Home page
│       ├── products.vue     # Products listing page
│       └── RemotePage.vue   # Remote/micro-frontend page
├── components/              # Reusable Vue components
│   ├── ProductCard.vue      # Product display component
│   └── BaseButton.vue       # Button UI component
├── composables/             # Vue Composition API utilities
│   └── useProducts.ts       # Product data management
├── plugins/                 # Nuxt plugins
│   └── web-components.client.ts  # Vue → Web Component conversion
├── assets/css/
│   └── tailwind.css         # Tailwind directives
├── nuxt.config.ts           # Nuxt configuration
├── tailwind.config.js       # Tailwind configuration
└── package.json             # Dependencies
```

### Rendering Architecture

- **SSR (Server-Side Rendering)**: Enabled via Nuxt's Nitro server
- **Client-Side Hydration**: Vue hydrates SSR output for interactivity
- **Hybrid Components**: Both Vue SFC components and Web Components coexist

---

## Design Decisions

### 1. Dual Component Strategy

The application demonstrates coexistence of:
- **Vue SFC Components**: `ProductCard.vue`, `BaseButton.vue` — used within Vue ecosystem
- **Web Components**: Converted via `defineCustomElement()` — usable in any framework or plain HTML

This enables the UI components to be consumed by:
- Other Vue applications
- React applications
- Plain HTML pages
- Any web framework that supports Custom Elements

### 2. Nuxt 4 Directory Structure

Using `app/` as the source directory (Nuxt 4 convention) instead of traditional root-level pages/components, providing better organization for larger applications.

### 3. Tailwind CSS Integration

- Used `@nuxtjs/tailwindcss` module for automatic configuration
- Utility-first approach for rapid UI development
- Configurable via `tailwind.config.js`

### 4. Composable Pattern

Stateful logic extracted into composables (`useProducts.ts`) following Vue 3 Composition API best practices, enabling:
- Code reuse across components
- Separation of concerns (data fetching vs UI)
- TypeScript support

---

## Patterns & Principles

### 1. Composition API

Using `<script setup>` syntax with:
- `defineProps()` for prop declaration
- `defineEmits()` for event emission
- `computed()` for derived state
- `ref()` for reactive references

### 2. Single Responsibility

Each component has a focused purpose:
- `ProductCard.vue`: Displays product data
- `BaseButton.vue`: Reusable button with slot support
- `useProducts.ts`: Product data fetching logic

### 3. Plugin-Based Extension

Nuxt plugins extend framework functionality:
- `web-components.client.ts`: Registers Vue components as Custom Elements

### 4. File-Based Routing

Nuxt's directory-based routing automatically creates routes from the `app/pages/` directory.

### 5. Props Polymorphism

`ProductCard` accepts both Object (Vue) and String (Web Component) props:

```typescript
// Vue usage
<ProductCard :product="{ id: 1, name: 'Item' }" />

<!-- Web Component usage -->
<product-card product='{"id":1,"name":"Item"}'></product-card>
```

---

## Solution Approach

### Product Display Flow

1. **Data Layer**: `useProducts` composable fetches from `.NET API` (`https://localhost:7057/api/Product`)
2. **UI Layer**: `products.vue` iterates and renders both Vue and Web Component versions
3. **Interoperability Layer**: `web-components.client.ts` plugin converts Vue components to Custom Elements

### Component Rendering

The `products.vue` page demonstrates both approaches side-by-side:

```vue
<!-- Vue Component -->
<ProductCard :product="p" @view="onView" />

<!-- Web Component -->
<product-card :product="JSON.stringify(p)" />
```

### Event Handling

- Vue components use custom events (`@view`)
- Web Components use native DOM events (attached via `addEventListener` in `onMounted`)

---

## Dependencies Summary

### Runtime Dependencies
- `nuxt`: ^4.4.2
- `vue`: ^3.5.33
- `vue-router`: ^5.0.6

### Development Dependencies
- `@nuxtjs/tailwindcss`: ^6.14.0
- `tailwindcss`: ^3.4.1
- `postcss`: ^8.5.12
- `autoprefixer`: ^10.5.0

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run generate` | Generate static site |
| `npm run preview` | Preview production build |
| `npm run postinstall` | Prepare Nuxt types |

---

## Notes

- The project uses port 3001 by default (port 3000 may be occupied)
- DevTools available via `Shift + Alt + D` in browser
- Web Components are client-side only (`.client.ts` plugin)

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

