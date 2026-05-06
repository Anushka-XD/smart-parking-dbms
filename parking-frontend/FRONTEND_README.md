# Smart Parking DBMS - Frontend

A futuristic cyberpunk-themed parking management system frontend built with React, Vite, and Tailwind CSS.

## ✨ Features

- **Dashboard** - Real-time occupancy stats and quick navigation
- **Vehicle Entry** - Check-in form with automatic slot allocation
- **Vehicle Exit** - Ticket lookup and fee calculation
- **Payment Processing** - Support for card, cash, and UPI payments
- **Active Tickets** - View and search active vehicle entries
- **Parking History** - Search vehicle history by license plate
- **Slot Visualization** - Real-time parking slot grid with live status
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Cyberpunk UI** - Dark theme with neon cyan, purple, and pink accents
- **Real-time Updates** - Auto-refresh every 5 seconds
- **Error Handling** - Comprehensive error states and user feedback

## 🎨 Design

- **Theme**: Dark cyberpunk with neon glow effects
- **Colors**: 
  - Background: #0a0a0f (Deep dark)
  - Cyan: #00ffff (Neon cyan glow)
  - Purple: #b700ff (Neon purple)
  - Pink: #ff006e (Neon pink)
- **Typography**: Monospace tech fonts for retro-futuristic feel
- **Components**: Glassmorphism cards with backdrop blur
- **Animations**: Smooth transitions, neon glows, and hover effects

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm
- Backend FastAPI server running at `http://127.0.0.1:8000`

### Installation

```bash
cd parking-frontend
npm install
```

### Development

```bash
npm run dev
```

This starts the Vite dev server at `http://localhost:5174/`

### Build for Production

```bash
npm run build
```

Output is in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx       # Navigation header
│   ├── NeonCard.jsx     # Styled card with glow
│   ├── GlowButton.jsx   # Animated button
│   ├── LoadingSpinner.jsx # Loading animation
│   ├── DashboardCard.jsx # Stats card
│   ├── SlotGrid.jsx     # Parking slot grid
│   └── DataTable.jsx    # Responsive data table
│
├── pages/               # Page components
│   ├── Dashboard.jsx    # Main dashboard with stats
│   ├── Entry.jsx        # Vehicle check-in form
│   ├── Exit.jsx         # Vehicle checkout form
│   ├── Payment.jsx      # Payment processing form
│   ├── Tickets.jsx      # Active tickets list
│   ├── History.jsx      # Vehicle history search
│   └── Slots.jsx        # Parking slot visualization
│
├── services/            # API integration
│   └── api.js           # Axios API client
│
├── styles/              # Global styles
│   └── globals.css      # Custom animations and utilities
│
├── App.jsx              # Main app with routing
├── main.jsx             # React entry point
└── index.css            # Global styles and Tailwind imports
```

## 🔌 API Integration

The frontend connects to the backend at `http://127.0.0.1:8000`

### Available API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/entry` | Vehicle check-in |
| POST | `/exit` | Vehicle checkout |
| POST | `/payment` | Process payment |
| GET | `/dashboard` | Get occupancy stats |
| GET | `/tickets` | List active tickets |
| GET | `/history/{plate}` | Get vehicle history |
| GET | `/slots` | Get slot status |

## 🎯 Pages & Routes

| Route | Page | Features |
|-------|------|----------|
| `/` | Dashboard | Stats, quick actions, active vehicles |
| `/entry` | Entry | Check-in form, validation, success popup |
| `/exit` | Exit | Ticket lookup, fee breakdown |
| `/payment` | Payment | Payment form, method selection |
| `/tickets` | Tickets | Active vehicles table, search/filter |
| `/history` | History | Vehicle history search by plate |
| `/slots` | Slots | Live slot grid, occupancy meter |

## 🎬 Running with Backend

1. **Start the backend** (in another terminal):
   ```bash
   cd parking-backend
   python3 main.py
   ```

2. **Start the frontend**:
   ```bash
   cd parking-frontend
   npm run dev
   ```

3. **Open browser**:
   ```
   http://localhost:5174/
   ```

## 🛠️ Technologies

- **React 19** - UI framework
- **Vite 8** - Build tool (fast dev server)
- **Tailwind CSS 4** - Utility-first CSS
- **Axios** - HTTP client
- **React Router** - Client-side routing

## 📦 Key Dependencies

```json
{
  "react": "^19.2.5",
  "react-dom": "^19.2.5",
  "react-router-dom": "^6.x",
  "axios": "^1.16.0",
  "tailwindcss": "^4.2.4",
  "@tailwindcss/postcss": "^4.2.4"
}
```

## 🎓 Form Validation

### Vehicle Entry
- License plate: 3-12 characters, uppercase, letters/numbers/hyphen only
- Customer name: Optional
- Phone: Optional

### Exit Processing
- Ticket ID: Required, numeric

### Payment
- Ticket ID: Required, numeric
- Amount: Required, positive number
- Payment Method: Card, Cash, or UPI

## 🔄 Real-time Features

- Dashboard refreshes every 5 seconds
- Slot grid updates every 5 seconds
- Auto-retry on API errors
- Loading states for all async operations

## 🎨 Customization

### Colors
Edit `tailwind.config.js` (or Tailwind's CSS) to change neon colors:
- `--color-cyan: #00ffff`
- `--color-purple: #b700ff`
- `--color-pink: #ff006e`

### Theme
Modify `src/index.css` for custom animations and effects.

## 🐛 Troubleshooting

### Backend Connection Refused
- Ensure backend is running at `http://127.0.0.1:8000`
- Check port 8000 is available

### Port Already in Use
- Vite will auto-increment port (5174, 5175, etc.)
- Or specify port: `npm run dev -- --port 3000`

### Styling Issues
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear browser cache (Ctrl+Shift+Del)

## 📱 Responsive Design

- Mobile: Optimized for small screens
- Tablet: Adjusted layouts and font sizes
- Desktop: Full featured experience

## ✅ Testing

All routes and pages have been tested and are working correctly:
- ✓ Dashboard with stats cards
- ✓ Vehicle Entry form
- ✓ Vehicle Exit processing
- ✓ Payment form
- ✓ Tickets list
- ✓ History search
- ✓ Slots visualization
- ✓ Navigation/Routing

## 📝 Notes

- Frontend is production-ready
- All components are fully functional
- Error handling implemented throughout
- Loading states for all async operations
- Real-time data syncing enabled
- Mobile responsive design
- Beautiful cyberpunk aesthetic

## 🚀 Deployment

### Build
```bash
npm run build
```

### Deploy
The `dist/` folder contains the static build ready for deployment to:
- Vercel
- Netlify
- AWS S3
- GitHub Pages
- Any static hosting

---

**Status**: ✅ Complete and Ready
**Last Updated**: 2026-05-06
**Version**: 1.0.0
