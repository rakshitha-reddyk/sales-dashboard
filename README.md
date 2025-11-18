# Sales Dashboard

A modern, interactive sales analytics dashboard built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Recharts**. The application follows atomic design principles for a scalable and maintainable component architecture.

##  Project Overview

This project provides a comprehensive sales analytics platform that allows users to:
-  **View sales data** for multiple years (2024, 2023, 2022)
-  **Switch between chart types** (Bar, Line, Pie)
-  **Filter data** by custom sales thresholds
-  **Track key metrics** (Total Sales, Revenue, Averages)
-  **Responsive UI** with modern gradient designs

##  Architecture

### Atomic Design Principles

The project is structured using atomic design methodology:

```
src/components/
 atoms/           # Basic building blocks
    Button.tsx
    Input.tsx
    Card.tsx
 molecules/       # Simple component combinations
    FilterBar.tsx
    ChartSelector.tsx
 organisms/       # Complex components
     SalesChart.tsx
     Dashboard.tsx
```

**Atoms** are reusable basic UI elements with no dependencies on other components.
**Molecules** combine atoms to form functional units like FilterBar and ChartSelector.
**Organisms** are complex, feature-rich components like SalesChart and Dashboard.

##  Features

### Core Features
- Multi-year analysis (2024, 2023, 2022)
- Interactive charts (Bar, Line, Pie)
- Real-time filtering by sales threshold
- Key metrics dashboard
- Responsive design

### Enhancements Implemented
- Custom Filter Input with validation
- Multiple Chart Types selector
- Mock data for realistic trends
- Statistics calculation (totals, averages)
- Year-based data switching

##  Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Recharts** - React chart library

##  Setup Instructions

### Prerequisites
- Node.js 18.17 or higher
- npm 9+ or yarn 4+

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd sales-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

##  Project Structure

```
src/
 app/
    layout.tsx              # Root layout
    page.tsx                # Home page
    globals.css             # Global styles
    dashboard/
        page.tsx            # Dashboard page
 components/
    atoms/
       Button.tsx
       Input.tsx
       Card.tsx
    molecules/
       FilterBar.tsx
       ChartSelector.tsx
    organisms/
        SalesChart.tsx
        Dashboard.tsx
 data/
    mockSalesData.ts
 types/
     index.ts
```

##  Usage

### Home Page
- Landing page with feature overview
- Link to access the dashboard

### Dashboard Page
1. Select a year (2024, 2023, 2022)
2. View key metrics cards
3. Use filter bar to set sales threshold
4. Switch between chart types
5. View interactive chart visualization

### Filters
1. Enter a minimum sales value
2. Click "Filter" to apply
3. Chart and metrics update automatically
4. Click "Reset" to clear

##  Future Enhancements

- API integration for real data
- Dark mode support
- Data export functionality
- Advanced filtering options
- Performance tracking
- Unit tests

##  Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

##  Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Connect repository in Netlify dashboard
```

##  Resources

- [Next.js Docs](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Recharts Guide](https://recharts.org)
- [Atomic Design](https://bradfrost.com/blog/post/atomic-web-design/)

##  License

MIT License

---

Built with  using Next.js 15, TypeScript, and Tailwind CSS
