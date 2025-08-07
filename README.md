# IPL 2024 Dashboard

A responsive, real-time IPL T20 cricket dashboard built with Next.js, TypeScript, and Tailwind CSS. This application displays live match information, points table, and complete match schedule with a mobile-first design.

## ✨ Features

- **Live Match Updates**: Real-time display of ongoing matches with scores and overs
- **Upcoming Matches**: Clear view of scheduled matches with dates, times, and venues
- **Points Table**: Interactive league standings with team performance metrics
- **Complete Schedule**: Filterable match schedule with status indicators
- **Mobile-First Design**: Responsive layout optimized for all devices
- **Auto-Refresh**: Updates every 5 minutes during live matches
- **Modern UI**: Clean interface inspired by ESPN Cricinfo

## 🚀 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with custom animations
- **Icons**: Lucide React
- **Data Fetching**: Custom API routes with caching
- **Build Tools**: SWC, PostCSS, Autoprefixer

## 📱 Responsive Design

The dashboard is built with a mobile-first approach, featuring:
- Collapsible navigation tabs
- Responsive grid layouts
- Touch-friendly interface elements
- Optimized typography scales
- Smooth animations and transitions

## 🔧 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ipl-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📊 Data Architecture

### Data Sources
Currently using structured dummy data that mirrors real IPL statistics. The application is designed to easily integrate with actual data sources.

### API Endpoints
- `GET /api/scrape` - Fetches latest IPL data with caching

### Data Types
```typescript
interface Match {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  date: string;
  time: string;
  venue: string;
  status: 'upcoming' | 'live' | 'completed';
  result?: string;
  liveScore?: LiveScore;
}

interface PointsTableEntry {
  position: number;
  team: Team;
  played: number;
  won: number;
  lost: number;
  points: number;
  netRunRate: number;
  recent: string[];
}
```

## 🔄 Scraping Methodology

### Current Implementation
The application uses structured dummy data for demonstration purposes. This approach was chosen due to:

- **CORS Restrictions**: Client-side requests to iplt20.com are blocked
- **Dynamic Content**: The website uses JavaScript to load content dynamically
- **Rate Limiting**: Need to implement respectful scraping practices
- **Reliability**: Dummy data ensures consistent functionality

### Production Scraping Approach
For real-world implementation, recommended approach:

```javascript
// Using Puppeteer for dynamic content
const puppeteer = require('puppeteer');

async function scrapeIPLData() {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Points table
  await page.goto('https://www.iplt20.com/points-table');
  const pointsData = await page.evaluate(() => {
    // Extract table data from DOM
  });
  
  // Live matches
  await page.goto('https://www.iplt20.com/matches');
  const matchData = await page.evaluate(() => {
    // Extract match information
  });
  
  await browser.close();
  return { pointsData, matchData };
}
```

### Challenges Addressed
- **Dynamic Loading**: Using browser automation (Puppeteer/Playwright)
- **Rate Limiting**: Implementing request delays and caching
- **Data Consistency**: Structured data validation
- **Error Handling**: Fallback to cached data on failures
- **Real-time Updates**: WebSocket integration for live scores

## 🎨 Design System

### Color Palette
- **Primary Blue**: `#1e40af` (IPL Brand Blue)
- **Secondary Orange**: `#ea580c` (IPL Brand Orange)
- **Accent Gold**: `#d97706` (Trophy/Winners)

### Typography
- **Headings**: Inter/System fonts, bold weights
- **Body**: Optimized for readability across devices
- **Numbers**: Monospace for scores and statistics

## 📱 Mobile Experience

### Navigation
- Horizontal scroll tabs for small screens
- Collapsible sections for better space usage
- Touch-optimized button sizes (44px minimum)

### Layout Adaptations
- **Desktop**: Multi-column layouts with detailed views
- **Tablet**: Hybrid layouts with selective information hiding
- **Mobile**: Single-column stack with essential information

## 🔧 Development

### Available Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint checks
```

### File Structure
```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation component
│   ├── LiveMatch.tsx   # Live match display
│   ├── PointsTable.tsx # League standings
│   ├── Schedule.tsx    # Match schedule
│   ├── Loading.tsx     # Loading states
│   └── Error.tsx       # Error handling
├── types/              # TypeScript definitions
│   └── ipl.ts         # IPL data types
├── utils/              # Utility functions
│   └── dummyData.ts   # Sample data generation
└── styles/             # CSS files

pages/
├── api/               # API routes
│   └── scrape.ts     # Data fetching endpoint
├── _app.tsx          # App wrapper
└── index.tsx         # Main dashboard page
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel --prod
```

Built with ❤️ for cricket fans everywhere!
