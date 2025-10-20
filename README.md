# Table Editor

## Features

- **Lazy Loading & Infinite Scroll**: Efficiently handles large datasets (5MB+ JSON) with virtual scrolling
- **Inline Editing**: Click any editable cell to modify data with real-time validation
- **Search Functionality**: Search across name, language, and biography fields

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **UI Components**: shadcn/ui (Radix UI + Tailwind CSS)
- **State Management**: Zustand + React Query (@tanstack/react-query)
- **Virtualization**: @tanstack/react-virtual
- **Styling**: Tailwind CSS
- **Data Source**: [Microsoft Edge Demo JSON Data (5MB)](https://microsoftedge.github.io/Demos/json-dummy-data/5MB.json)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser


## Key Features Explained

### Lazy Loading
- Infinite scroll automatically loads more data as user scrolls

### Inline Editing
- Click any editable cell to enter edit mode
- Visual feedback for pending and saved changes

### Search
- Real-time search across multiple fields

### Virtual Scrolling  
- Only renders visible rows for optimal performance

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```



