# News Aggregator - Complete Project Documentation

**Project Name:** News Aggregator  
**Stack:** MERN (MongoDB, Express, React, Node.js)  
**External API:** NewsAPI.org  
**Created:** 2023  
**Repository Owner:** Avanishpatidar  
**Current Branch:** main  

---

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Project Structure](#project-structure)
3. [Technology Stack](#technology-stack)
4. [Backend Server](#backend-server)
5. [Frontend Client](#frontend-client)
6. [Components Breakdown](#components-breakdown)
7. [Styling & Theming](#styling--theming)
8. [API Endpoints](#api-endpoints)
9. [Installation & Setup](#installation--setup)
10. [Usage](#usage)
11. [Features](#features)

---

## 🎯 Project Overview

The News Aggregator is a full-stack web application built with the MERN stack that allows users to:
- Browse news articles from various sources
- Filter news by categories (business, entertainment, general, health, science, sports, technology, politics)
- View top headlines from different countries
- Search for news articles
- Toggle between light and dark themes
- Responsive design that works on mobile, tablet, and desktop devices

The application uses the **NewsAPI.org** API to fetch real-time news data.

---

## 📁 Project Structure

```
news-aggregator/
├── README.md                          # Project README
├── PROJECT_DOCUMENTATION.md           # This file
│
├── server/                            # Backend Express.js Server
│   ├── index.js                       # Main server file
│   ├── package.json                   # Server dependencies
│   ├── .env                           # Environment variables (API_KEY)
│   └── vercel.json                    # Vercel deployment configuration
│
└── client/                            # Frontend React Application
    ├── index.html                     # HTML entry point
    ├── package.json                   # Client dependencies
    ├── vite.config.js                 # Vite build configuration
    ├── tailwind.config.cjs            # Tailwind CSS configuration
    ├── postcss.config.cjs             # PostCSS configuration
    │
    └── src/
        ├── main.jsx                   # React entry point
        ├── App.jsx                    # Main App component with routing
        ├── App.css                    # App-specific styles
        ├── index.css                  # Global styles & theme variables
        │
        ├── assets/                    # Static assets folder
        │
        └── components/
            ├── Header.jsx             # Navigation header with dropdowns
            ├── Footer.jsx             # Footer component
            ├── AllNews.jsx            # Page: Display all news
            ├── TopHeadlines.jsx       # Page: Display top headlines by category
            ├── CountryNews.jsx        # Page: Display news by country
            ├── EverythingCard.jsx     # Card component for news articles
            ├── Search.jsx             # Search bar component
            ├── Loader.jsx             # Loading spinner component
            └── countries.js           # List of countries with ISO codes
```

---

## 🛠️ Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** (v4.19.2) - Web framework
- **Axios** (v1.6.8) - HTTP client for API requests
- **CORS** (v2.8.5) - Cross-Origin Resource Sharing middleware
- **dotenv** (v16.4.5) - Environment variable management

### Frontend
- **React** (v18.2.0) - UI library
- **React Router DOM** (v6.7.0) - Client-side routing
- **Vite** (v4.0.0) - Build tool and dev server
- **Tailwind CSS** (v3.4.3) - Utility-first CSS framework
- **PostCSS** (v8.4.38) - CSS transformation
- **Autoprefixer** (v10.4.19) - CSS vendor prefixing
- **FontAwesome** (v6.2.1) - Icon library
  - SVG Core
  - Free Regular Icons
  - Free Solid Icons
  - React FontAwesome
- **Axios** (v1.6.2) - HTTP client for API requests
- **dotenv** (v16.0.3) - Environment variable management

### Styling
- **Custom CSS** with CSS Variables for theming
- **Tailwind CSS** for utility classes
- **Responsive Design** with custom breakpoints

---

## 🖥️ Backend Server

### Server File: `server/index.js`

#### Configuration
- **Port:** 3000 (default) or environment variable `PORT`
- **CORS:** Enabled for all origins (wildcard '*')
- **API Key:** Loaded from `.env` file

#### Express Middleware
```javascript
- cors()                           // CORS configuration
- express.json()                   // JSON body parser
- express.urlencoded()             // URL encoded body parser
```

#### Helper Function: `makeApiRequest(url)`
- Handles all API requests to NewsAPI.org
- Returns standardized response object with status, success flag, message, and data
- Includes error handling and logging

#### API Routes

**1. GET `/all-news`**
- **Description:** Fetch all news articles with pagination
- **Query Parameters:**
  - `q` (optional): Search query (default: 'world')
  - `page` (optional): Page number (default: 1)
  - `pageSize` (optional): Number of articles per page (default: 80)
- **Response:** JSON object with articles array
- **Uses:** NewsAPI.org `/v2/everything` endpoint

**2. GET `/top-headlines`**
- **Description:** Fetch top headlines by category
- **Query Parameters:**
  - `category` (optional): News category (default: 'general')
  - `page` (optional): Page number (default: 1)
  - `pageSize` (optional): Number of articles per page (default: 80)
- **Response:** JSON object with top headlines
- **Uses:** NewsAPI.org `/v2/top-headlines` endpoint

**3. GET `/country/:iso`**
- **Description:** Fetch top headlines from a specific country
- **Path Parameters:**
  - `iso`: Two-letter country code (e.g., 'IN', 'US', 'AU')
- **Query Parameters:**
  - `page` (optional): Page number (default: 1)
  - `pageSize` (optional): Number of articles per page (default: 80)
- **Response:** JSON object with country-specific news
- **Uses:** NewsAPI.org `/v2/top-headlines` endpoint

#### Environment Variables
```
API_KEY=4b964efa80f14aae99d07310284bfc03
```

---

## 🎨 Frontend Client

### Main Application: `client/src/App.jsx`

#### Features
- **Theme Management:** State for dark/light mode toggle
- **Routing:** Three main routes using React Router
- **Dynamic Theming:** Applies CSS classes to body element

#### Routes
```
/ (root)                          → AllNews component
/top-headlines/:category          → TopHeadlines component
/country/:iso                     → CountryNews component
```

#### Component Tree
```
App (Main)
├── Header (Navigation & Theme Toggle)
├── Routes
│   ├── AllNews
│   ├── TopHeadlines
│   └── CountryNews
└── BrowserRouter
```

---

## 🧩 Components Breakdown

### 1. **Header.jsx**
**Purpose:** Main navigation component with dropdowns

**Props:**
- `darkMode` (boolean): Current theme state
- `setDarkMode` (function): Theme state setter

**Features:**
- Logo display
- Navigation links (All News, Top Headlines, Country)
- Category dropdown (8 categories)
- Country dropdown with flags (50+ countries)
- Dark/Light mode toggle switch
- Mobile hamburger menu
- Responsive design

**Categories Available:**
- business
- entertainment
- general
- health
- science
- sports
- technology
- politics

**Countries:** 50+ countries with ISO codes and flag images

---

### 2. **AllNews.jsx**
**Purpose:** Display all news articles with search pagination

**Features:**
- Pagination control (Previous/Next)
- Page number display
- Error handling and display
- Loading spinner
- Responsive grid layout

**State:**
- `data`: Array of news articles
- `page`: Current page number
- `totalResults`: Total number of available articles
- `isLoading`: Loading state
- `error`: Error message

**API Call:**
```
GET /all-news?page={page}&pageSize={pageSize}
```

**Page Size:** 12 articles per page

---

### 3. **TopHeadlines.jsx**
**Purpose:** Display top headlines filtered by category

**Features:**
- Category-based filtering via URL params
- Pagination with page calculation
- Error handling
- Loading spinner
- Responsive grid layout

**State:**
- `data`: Array of top headline articles
- `page`: Current page number
- `totalResults`: Total articles for category
- `isLoading`: Loading state
- `error`: Error message

**API Call:**
```
GET /top-headlines?category={category}&page={page}&pageSize={pageSize}
```

**Page Size:** 6 articles per page

---

### 4. **CountryNews.jsx**
**Purpose:** Display top headlines from a specific country

**Features:**
- Country-based filtering via URL params
- ISO code conversion (uppercase to lowercase)
- Pagination with calculated total pages
- Error handling with user-friendly messages
- Loading spinner
- Country code display in heading

**State:**
- `data`: Array of country-specific articles
- `page`: Current page number
- `totalResults`: Total articles for country
- `isLoading`: Loading state
- `error`: Error message

**API Call:**
```
GET /country/{country}?page={page}&pageSize={pageSize}
```

**Page Size:** 9 articles per page

---

### 5. **EverythingCard.jsx**
**Purpose:** Reusable card component for displaying individual news articles

**Props:**
- `title` (string): Article title
- `description` (string): Article summary (max 200 chars)
- `imgUrl` (string): Article image URL
- `publishedAt` (string): Publication date
- `url` (string): Link to full article
- `author` (string): Article author
- `source` (string): News source name (max 70 chars)

**Features:**
- Responsive card design (400px width, 500px height)
- Image display with rounded corners
- Source link (opens in new tab)
- Author information
- Publication timestamp
- CSS variables for theme support
- Hover animation (slight lift effect)

**Styling:**
- Uses CSS custom properties for dark/light mode
- Shadow effects
- Rounded corners
- Responsive sizing

---

### 6. **Search.jsx**
**Purpose:** Search bar component (currently non-functional placeholder)

**Features:**
- Text input field
- Search button
- Centered layout
- Responsive padding

**Note:** Implementation for actual search functionality is pending

---

### 7. **Footer.jsx**
**Purpose:** Simple footer with copyright information

**Content:**
- Copyright symbol
- Year 2023

**Styling:**
- Fixed positioning at bottom
- Full width
- Themed background and text colors

---

### 8. **Loader.jsx**
**Purpose:** Loading spinner component

**Features:**
- Animated circular loader
- Absolute positioning overlay
- Uses CSS animations
- Theme-aware color (uses `--heading` CSS variable)

**Animation:** Rotating spin effect (2 seconds per rotation)

---

### 9. **countries.js**
**Purpose:** Static data file with country list and mappings

**Content:**
- Array of two-letter ISO codes (50+ countries)
- Mapping object with full country details:
  - Country name
  - ISO 2-letter code
  - ISO 3-letter code
  - Flag image URLs (from flagcdn.com)
  - PNG flag images
  - Image sets for different resolutions

**Countries Included:**
Afghanistan, Argentina, Austria, Australia, Belgium, Bulgaria, Brazil, Canada, Switzerland, China, Colombia, Cuba, Czech Republic, Germany, Egypt, France, UK, Greece, Hong Kong, Hungary, Indonesia, Ireland, Israel, India, Italy, Japan, South Korea, Lithuania, Latvia, Morocco, Mexico, Malaysia, Nigeria, Netherlands, Norway, New Zealand, Philippines, Poland, Portugal, Romania, Serbia, Russia, Saudi Arabia, Sweden, Singapore, Slovenia, Slovakia, Thailand, Turkey, Taiwan, Ukraine, United States, Venezuela, South Africa

---

## 🎨 Styling & Theming

### Theme System
The application uses **CSS Custom Properties (Variables)** for dynamic theming.

#### Light Theme Variables
```css
--background: url("gradient-image")
--primary: #F8FAFC              /* Light card background */
--secondary: #0F172A            /* Dark text */
--txt: #000                     /* Light text */
--heading: #2dd9fe              /* Light blue accent */
--btn-color: #fff               /* Button text */
--btn-background: #5f99be       /* Button background */
--search-background: #000       /* Search bar background */
--c: #2dd9fe
```

#### Dark Theme Variables
```css
--background: url("dark-gradient-image")
--primary: rgb(30, 41, 59)      /* Dark card background */
--secondary: #D5DDF0            /* Light text */
--txt: #fff                     /* Dark mode text */
--heading: #4666FF              /* Dark blue accent */
--btn-color: #000               /* Button text */
--btn-background: #5f99be       /* Button background */
--search-background: #18181b    /* Search bar background */
```

### Global Styles
- **Box-sizing:** border-box (all elements)
- **Overflow:** Hidden on x-axis, smooth scrolling enabled
- **Responsive Images:** Max-width 100%, height auto

### Tailwind CSS Configuration
- **Custom Breakpoints:**
  - `xs`: max-width 640px (mobile)
  - `sm`: min-width 640px
  - `md`: min-width 768px
  - `lg`: min-width 1024px
  - `xl`: min-width 1280px
  - `2xl`: min-width 1536px

- **Custom Colors:**
  - `lightBg`: #E2E8F0
  - `lightBgPrimary`: #F8FAFC
  - `lightBgSecondary`: #0F172A

### Key Style Components

#### Navigation Bar
- Fixed positioning (top-0, left-0)
- Full width with z-index 10
- Flex layout with space-around
- Dynamic background using theme variable

#### Dropdowns
- Hidden by default (visibility: hidden, opacity: 0)
- Show on button click
- Smooth animations
- Box shadow with theme color
- Custom scroll for long lists

#### News Cards
- Width: 400px (responsive to 350px on tablets, 90% on mobile)
- Height: 500px
- Border-radius: 15px
- Box shadow with animation
- Hover effect: translateY(-2px)
- Responsive image sizing

#### Theme Toggle Switch
- Checkbox-based implementation
- Moon icon for dark mode (yellow #f1c40f)
- Sun icon for light mode (orange #f39c12)
- Smooth ball animation
- 50px width, 26px height

#### Pagination Buttons
- Width: 130px
- Height: 50px
- Border-radius: 34px (pill-shaped)
- Theme-aware colors
- Disabled state handling

#### Mobile Menu (Hamburger)
- Hidden on desktop (display: none)
- 3 animated lines
- Rotate animation on active state
- Transforms to X shape when open

#### Responsive Behavior
- **Max 1024px:** Cards centered
- **Max 689px:** 
  - Mobile hamburger menu shown
  - Navigation slides from left (-100% to 0)
  - Card width: 350px
  - Button sizes reduced
- **Max 480px:**
  - Card width: 90% (full responsive)

### CSS Features
- **Loader Animation:** 2-second rotating spin
- **Icon Animations:** 0.3s transitions
- **Dropdown Arrows:** 180° rotation on open
- **All Transitions:** 0.2s - 0.5s ease-in-out

---

## 📡 API Endpoints

### Backend API (Deployed on Vercel)
Base URL: `https://news-aggregator-dusky.vercel.app`

### Endpoints Used by Frontend

**1. All News**
```
GET /all-news?page=1&pageSize=12
```

**2. Top Headlines**
```
GET /top-headlines?category=general&page=1&pageSize=6
```

**3. Country News**
```
GET /country/in?page=1&pageSize=9
```

### Response Format
```json
{
  "status": 200,
  "success": true,
  "message": "Successfully fetched the data",
  "data": {
    "articles": [...],
    "totalResults": 1000
  }
}
```

### Article Object Structure
```json
{
  "title": "Article Title",
  "description": "Article summary",
  "urlToImage": "image-url",
  "publishedAt": "2023-01-01T10:00:00Z",
  "url": "https://example.com/article",
  "author": "Author Name",
  "source": {
    "name": "Source Name"
  }
}
```

---

## 📥 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)
- NewsAPI.org API Key (get from https://newsapi.org)

### Backend Setup

1. **Navigate to server directory**
```powershell
cd server
```

2. **Create `.env` file**
```dotenv
API_KEY=your_newsapi_key_here
PORT=3000
```

3. **Install dependencies**
```powershell
npm install
```

4. **Start the server**
```powershell
node index.js
```

Server will run on `http://localhost:3000`

### Frontend Setup

1. **Navigate to client directory**
```powershell
cd client
```

2. **Install dependencies**
```powershell
npm install
```

3. **Start development server**
```powershell
npm run dev
```

Development server runs on `http://localhost:5173` (Vite default)

### Build for Production

**Frontend Build**
```powershell
cd client
npm run build
```

Creates optimized build in `client/dist/`

**Preview Production Build**
```powershell
npm run preview
```

### Deployment

The backend is configured for **Vercel deployment** with `vercel.json` configuration:
```json
{
  "version": 2,
  "builds": [{"src": "./index.js", "use": "@vercel/node"}],
  "routes": [...]
}
```

---

## 🚀 Usage

### Access the Application
1. Open browser and navigate to `http://localhost:5173`
2. Home page displays all news with pagination
3. Use navigation menu to filter by:
   - **All News:** Browse all available articles
   - **Top Headlines:** Select a category (8 options)
   - **Country:** Choose from 50+ countries with flag icons
4. Toggle **Dark/Light Mode** using the moon/sun icon in header

### Searching News
- Default search query is "world" when no search is provided
- All news articles are paginated for better performance
- Page size varies:
  - All News: 12 articles/page
  - Top Headlines: 6 articles/page
  - Country News: 9 articles/page

### Viewing Article Details
- Click on any article card to open full article in new tab
- Card displays:
  - Article title
  - Article image
  - Brief description (first 200 characters)
  - Source link
  - Author name
  - Publication date

---

## ✨ Features

### Core Features
✅ **Multi-source News Aggregation** - Fetch from NewsAPI.org  
✅ **Category-based Filtering** - 8 news categories  
✅ **Country-specific News** - 50+ countries with flag icons  
✅ **Search Functionality** - Search by keywords (placeholder ready)  
✅ **Pagination** - Browse multiple pages of results  
✅ **Responsive Design** - Mobile, tablet, desktop support  
✅ **Dark/Light Theme** - Toggle between themes  
✅ **Loading States** - Animated loader during data fetch  
✅ **Error Handling** - User-friendly error messages  

### UI/UX Features
✅ **Smooth Animations** - Transitions and transforms  
✅ **Icon Integration** - FontAwesome for UI icons  
✅ **Flag Display** - Country flag images with retina support  
✅ **Card-based Layout** - Clean, organized article display  
✅ **Mobile Menu** - Hamburger menu for mobile navigation  
✅ **Hover Effects** - Interactive card animations  
✅ **Fixed Navigation** - Always-accessible header  
✅ **Smooth Scrolling** - Enhanced scrolling behavior  

### Technical Features
✅ **Client-side Routing** - React Router for navigation  
✅ **Environment Variables** - Secure API key management  
✅ **CORS Support** - Cross-origin API requests  
✅ **Build Optimization** - Vite for fast builds  
✅ **CSS Preprocessing** - PostCSS with Tailwind  
✅ **Error Boundaries** - Graceful error handling  

---

## 📝 Notes for Developers

### Backend
- Server uses CORS with wildcard origin (consider restricting in production)
- All API requests to NewsAPI.org include error handling and logging
- Response format is standardized across all endpoints
- Environment variable `API_KEY` must be set in `.env`

### Frontend
- React Router manages all page navigation
- Theme state is managed at App level and passed to Header
- All API calls use fetch API with error handling
- Responsive grid uses Tailwind classes with custom breakpoints
- Dark mode uses CSS custom properties (no CSS-in-JS required)

### API Integration
- NewsAPI.org free tier limits:
  - 100 requests per day
  - 250 requests per day for top headlines
  - Older articles may have limited availability
- API Key is stored server-side (secure)
- Frontend communicates only with backend

### Styling Best Practices
- Use CSS variables for theme-dependent colors
- Tailwind classes for layout and spacing
- Custom CSS for complex animations
- Mobile-first responsive design approach
- All colors respect dark/light mode

---

## 🔧 Future Enhancements

Potential improvements for future versions:
- [ ] Implement actual search functionality
- [ ] Add bookmarks/favorites feature
- [ ] User authentication system
- [ ] News source filtering
- [ ] Advanced date range filtering
- [ ] Share article functionality
- [ ] Push notifications for breaking news
- [ ] Offline support with service workers
- [ ] Multiple language support
- [ ] Dark mode auto-detection based on system preferences

---

## 📄 License

ISC License (as specified in package.json)

---

**Documentation Last Updated:** December 2025  
**Project Status:** Active Development  
**Repository:** https://github.com/Avanishpatidar/news-aggregator
