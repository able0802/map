# Product Requirements Document (PRD) - Interactive Map Application

## 1. Introduction
This document outlines the requirements for an interactive map application based on provided Figma design files and screenshots. The application aims to provide users with a seamless experience to search and navigate through hospitals, hotels, and reservation services in a specific location (e.g., near Songpa Station).

## 2. Goals
- Develop a high-fidelity interactive frontend matching the Figma designs.
- Implement smooth navigation between different views (Home, Hospital, Hotel, Reservation).
- Ensure responsive design for various devices.
- Provide a realistic user experience with interactive elements.

## 3. User Stories
- As a user, I want to see a main map screen with quick access buttons for Hospitals, Hotels, and Reservations.
- As a user, I want to click on the "Hospital" button to see a list of nearby hospitals with details like category, name, and distance.
- As a user, I want to click on the "Hotel" button to see a list of nearby accommodations.
- As a user, I want to click on the "Reservation" button to view my reservation status or make a new one.
- As a user, I want to navigate back to the home screen easily.

## 4. Functional Requirements

### 4.1. Home Screen (Map View)
- **Search Bar**: A search bar at the top with placeholder text "한국여행의 모든걸 검색해보세요".
- **Category Chips**: "전체" (All), "병원" (Hospital), "호텔" (Hotel). "전체" is selected by default.
- **Tab Bar**: "근처" (Nearby) and "예약" (Reservation). "근처" is selected by default.
- **Content**:
    - "근처 인기 병원" (Popular Nearby Hospitals) section with a horizontal carousel of hospital cards.
    - "근처 인기 숙소" (Popular Nearby Accommodations) section with a horizontal carousel of hotel cards.
- **Bottom Navigation**: Home, Map (Active), Recent, Taxi, My.

### 4.2. Hospital Screen
- **Navigation**: Accessible by clicking the "병원" chip or button.
- **Header**: Search bar and tabs similar to Home.
- **Filters**: "전체", "피부과", "성형외과", "외과", "한의원".
- **Sort**: "거리순" (Distance).
- **List View**: Vertical list of hospitals with image, category, name, distance, location, and operating hours status.

### 4.3. Hotel Screen
- **Navigation**: Accessible by clicking the "호텔" chip or button.
- **Header**: Search bar and tabs similar to Home.
- **Filters**: "전체", "호텔/리조트", "게스트하우스", "한옥".
- **Sort**: "거리순" (Distance).
- **List View**: Vertical list of hotels with image, category, name, distance, and address.

### 4.4. Reservation Screen
- **Navigation**: Accessible by clicking the "예약" tab or button.
- **Content**: Details about current reservations (based on `Frame 123` / `예약` screenshots if available, otherwise a placeholder or inferred content). *Note: The screenshot `screenshot_10047_549.png` shows "예약" (Reservation) text, and `screenshot_10047_324.png` seems to show a reservation detail or list.*

### 4.5. Navigation
- Bottom navigation bar should be persistent (or consistent) across screens.
- "Map" tab in bottom nav should be active.
- Transitions between screens should be smooth.

## 5. Non-Functional Requirements
- **Visual Fidelity**: Pixel-perfect implementation of the provided design.
- **Performance**: Fast load times and smooth animations.
- **Responsiveness**: Layout adapts to different mobile screen sizes (responsive width, fixed height container with scrolling).
- **Tech Stack**: React, TypeScript, Tailwind CSS, Vite.

## 6. Design Assets
- **Images**: Use placeholder images or assets from the `.figma/image/` directory.
- **Icons**: Use `lucide-react` for icons (Search, Map Pin, etc.) matching the design style.
- **Colors**:
    - Primary Blue: `#0072ef` (approximate from screenshots)
    - Background: White `#ffffff`, Light Gray `#efefef` / `#f5f5f5`
    - Text: Black `#000000`, Gray `#a7a7a7` / `#888888`
