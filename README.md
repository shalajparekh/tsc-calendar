# Global Team Calendar

A **Next.js 14** web application for managing global support team calendars across APAC, EMEA, and AMER regions with role-based permissions.

## Features

- **Dark Theme UI** - Modern, sleek dark theme with region-specific accent colors
- **Week View Calendar** - View and manage events across all regions
- **Role-Based Access** - TSM (edit) vs TSE (read-only) permissions
- **Region Management** - APAC, EMEA, AMER coverage tracking
- **Overlap Finder** - Identify optimal meeting times between regions
- **Holiday Management** - Track regional holidays
- **Admin Panel** - User and system management

## Tech Stack

- **Next.js 14** with App Router
- **TypeScript**
- **Tailwind CSS** for styling
- **React Context** for state management
- **date-fns** for date manipulation

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Redirects to /dashboard
│   ├── dashboard/         # Dashboard page
│   ├── calendar/          # Main calendar page
│   ├── teams/             # Teams & Regions page
│   ├── overlap/           # Overlap Finder page
│   ├── holidays/          # Holidays page
│   └── admin/             # Admin Panel page
├── components/            # React components
│   ├── layout/           # Layout components (Sidebar, TopHeader)
│   ├── calendar/         # Calendar-specific components
│   ├── dashboard/        # Dashboard components
│   ├── shared/           # Shared components
│   └── ui/               # Reusable UI primitives
├── context/              # React Context providers
│   ├── AuthContext.tsx   # User authentication context
│   ├── CalendarContext.tsx # Calendar events context
│   └── HolidayContext.tsx  # Holidays context
├── data/                 # Mock data
│   ├── mock-users.ts     # Sample users
│   ├── mock-squads.ts    # Sample squads
│   ├── mock-events.ts    # Sample calendar events
│   ├── mock-holidays.ts  # Sample holidays
│   └── overlap-windows.ts # Region overlap definitions
├── lib/                  # Utility functions
│   ├── permissions.ts    # Role-based permissions
│   └── date-utils.ts     # Date manipulation helpers
└── types/                # TypeScript type definitions
    └── index.ts          # All types and interfaces
```

## Pages

### Dashboard (`/dashboard`)
- Overview cards with today's handovers and leaves
- Event counts by region
- Upcoming events list

### Calendar (`/calendar`)
- Week view with time slots
- Event cards with region color coding
- Create/Edit event modal (TSM only)
- Region, squad, and event type filters
- Overlap hours panel

### Teams & Regions (`/teams`)
- Squad management table
- Team members by region
- Edit squad assignments (TSM only)

### Overlap Finder (`/overlap`)
- Visual overlap windows between regions
- Scheduled handovers list
- Optimal meeting time suggestions

### Holidays (`/holidays`)
- Regional holiday lists
- Add new holidays (TSM only)
- Holiday summary by region

### Admin Panel (`/admin`)
- User management
- Role permissions overview
- System information

## Role-Based Permissions

| Role | Can Edit Events | Can Manage Squads | Admin Access |
|------|-----------------|-------------------|--------------|
| TSE | ❌ | ❌ | ❌ |
| TSM | ✅ | ✅ | ❌ |
| Senior Manager | ✅ | ✅ | ✅ |
| Director | ✅ | ✅ | ✅ |
| Senior Director | ✅ | ✅ | ✅ |

## Demo Mode

The application runs with mock data. You can switch between TSM and TSE roles using the user menu in the top header to test different permission levels.

## Future Enhancements

- [ ] Connect to real backend API
- [ ] Real-time updates with WebSocket
- [ ] Email notifications
- [ ] Calendar export (ICS)
- [ ] Recurring events
- [ ] Time zone conversion for all users

## License

MIT

