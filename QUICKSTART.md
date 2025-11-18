# Quick Start Guide

## 🚀 Start Development Immediately

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open browser
# Navigate to http://localhost:3000
```

## 📖 What You'll See

### Home Page (/)

- Sales Dashboard landing page
- Feature highlights
- Button to access dashboard

### Dashboard Page (/dashboard)

- Year selector buttons (2024, 2023, 2022)
- 4 metrics cards:
  - Total Sales (blue)
  - Total Revenue (green)
  - Average Sales (yellow)
  - Average Revenue (purple)
- Filter section:
  - Input field for sales threshold
  - Filter and Reset buttons
- Chart type selector:
  - Bar / Line / Pie buttons
- Interactive chart below

## 🎯 Try These Features

1. **Change Year**: Click on 2023 or 2022 to see different data
2. **Switch Charts**: Click Bar → Line → Pie to change visualization
3. **Filter Data**:
   - Enter "5000" in the filter input
   - Click "Filter"
   - Chart shows only months with ≥5000 sales
4. **Reset Filter**: Click "Reset" to see all data again

## 📊 Mock Data

Each year has 12 months with:

- Sales units: 2800-8200
- Revenue: $35,000-$102,000

Growth pattern: 2022 → 2023 → 2024 (increasing)

## 🛠️ Project Files

### Key Components

- `src/components/atoms/` - Basic UI elements
- `src/components/molecules/` - Combined components
- `src/components/organisms/` - Complex features

### Pages

- `src/app/page.tsx` - Home page
- `src/app/dashboard/page.tsx` - Dashboard page

### Data

- `src/data/mockSalesData.ts` - Mock sales data

## 🔧 Build & Deploy

```bash
# Build for production
npm run build

# Start production server
npm start

# Deploy to Vercel (recommended)
npm install -g vercel
vercel
```

## 📝 Next Steps

1. **Explore the code** - Check out the component structure
2. **Modify data** - Update mock data in `src/data/mockSalesData.ts`
3. **Add features** - Try adding new filters or chart types
4. **Deploy** - Push to GitHub and deploy on Vercel/Netlify

## 💡 Tips

- Components use **TypeScript** for type safety
- **Tailwind CSS** for all styling
- **Recharts** for chart rendering
- **React Hooks** for state management

---

**Happy coding! 🎉**
