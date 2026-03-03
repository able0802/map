# Technical Design Document - Interactive Map Application

## 1. Architecture Overview

The application will be a Single Page Application (SPA) built with React and TypeScript. It will use client-side routing to manage navigation between different views. Tailwind CSS will be used for styling to ensure rapid development and consistent design.

## 2. Tech Stack

* **Framework**: React 18+

* **Language**: TypeScript

* **Build Tool**: Vite

* **Styling**: Tailwind CSS

* **Routing**: React Router DOM (v6)

* **Icons**: Lucide React

* **State Management**: React's built-in `useState` and `useContext` (if needed for global state like user location or selected filters).

## 3. Directory Structure

```
src/
├── assets/          # Static assets (images, icons)
├── components/      # Reusable UI components
│   ├── Layout/      # Layout components (Header, BottomNav)
│   ├── UI/          # Atomic components (Button, Chip, Card)
│   └── Features/    # Feature-specific components (HospitalList, HotelList)
├── pages/           # Page components
│   ├── Home.tsx     # Main Map View
│   ├── Hospital.tsx # Hospital List View
│   ├── Hotel.tsx    # Hotel List View
│   └── Reservation.tsx # Reservation View
├── routes/          # Routing configuration
│   └── index.tsx
├── types/           # TypeScript interfaces
│   └── index.ts
├── utils/           # Utility functions
├── App.tsx          # Root component
└── main.tsx         # Entry point
```

## 4. Component Design

### 4.1. Shared Components

* **`Layout`**: Wraps the main content, includes `BottomNav`.

* **`SearchBar`**: Reusable search input component.

* **`CategoryChips`**: Horizontal scrollable list of filter chips.

* **`TabBar`**: Tab navigation ("근처", "예약").

* **`Card`**: Generic card component for displaying items (Hospital/Hotel) with image, title, category, and metadata.

* **`BottomNav`**: Fixed bottom navigation bar.

### 4.2. Pages

* **`Home`**:

  * Composes `SearchBar`, `CategoryChips`, `TabBar`.

  * Displays "Popular Nearby" sections using `Card` components in a horizontal layout.

* **`Hospital`**:

  * Displays full vertical list of hospitals.

  * Implements specific filters for hospitals.

* **`Hotel`**:

  * Displays full vertical list of hotels.

  * Implements specific filters for hotels.

* **`Reservation`**:

  * Displays reservation details.

## 5. Data Model

Mock data will be used to populate the application.

```typescript
interface Place {
  id: string;
  type: 'hospital' | 'hotel';
  category: string; // e.g., "성형외과", "호텔/리조트"
  name: string;
  distance: string; // e.g., "7.5km"
  location: string; // e.g., "송파역", "강남역"
  image?: string;
  metadata?: string[]; // Extra info like "운영시간 미등록"
}
```

## 6. Styling Strategy

* **Tailwind CSS**: Use utility classes for layout, spacing, typography, and colors.

* **Custom Config**: Extend Tailwind config to match specific colors from the design (e.g., the specific shade of blue).

* **Responsive**: Mobile-first approach. Ensure touch targets are accessible (min 44px).

## 7. Routing

* `/` -> Home (Map View)

* `/hospital` -> Hospital List

* `/hotel` -> Hotel List

* `/reservation` -> Reservation Page

## 8. Implementation Steps

1. **Setup**: Initialize project, install dependencies, configure Tailwind.
2. **Base Components**: Build `BottomNav`, `SearchBar`, `Card`.
3. **Home Page**: Assemble the main view.
4. **Hospital/Hotel Pages**: Implement list views with filters.
5. **Reservation Page**: Implement reservation view.
6. **Navigation**: Wire up routing and interactions.
7. **Refinement**: Polish UI, ensure responsiveness, and fix visual bugs.

