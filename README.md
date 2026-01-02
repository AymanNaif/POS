# Premium POS System - Frontend Task

A high-performance, user-centric Point of Sale (POS) interface built with React, TypeScript, and modern web technologies. This project focuses on cashier ergonomics, UI clarity, and scalable architecture.

## 🚀 Live Demo
*(Assuming it would be deployed to Vercel/Netlify)*

## ✨ Key Features

- **Intuitive Product Catalog**: Search by name or SKU, filter by category.
- **Dynamic Order Management**: Real-time cart updates, item quantity control.
- **Ergonomics & Speed**: Keyboard shortcuts for fast operations.
  - `F1`: Focus search
  - `P`: Park current sale (Save as draft)
  - `S`: Switch to POS view
  - `H`: Switch to History view
  - `Esc`: Clear current cart
- **Sale Lifecycle**: 
  - Complete sales with multiple payment methods.
  - Park sales and resume them later from the history tab.
- **Persistence**: Sales history and parked sales are saved to LocalStorage, ensuring data isn't lost on page refresh.
- **Responsive Design**: Clean, calm interface that feels professional and easy on the eyes for all-day use.

## 🛠️ Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **State Management**: Redux Toolkit (with custom persistence middleware)
- **Data Fetching**: TanStack Query (React Query)
- **Styling**: Tailwind CSS + Shadcn UI
- **Routing**: React Router 7
- **Icons**: Lucide React
- **Animation**: Framer Motion
- **Date Handling**: date-fns

## 📂 Project Structure

```bash
src/
├── components/     # UI Components (Layout, ProductGrid, Cart, History)
├── pages/          # Page components (POS, History, etc.)
├── store/          # Redux Store & Slices
├── services/       # Mock API services
├── lib/            # Utilities (shadcn/tailwindow merge)
├── hooks/          # Custom hooks (Hotkeys, Toast)
└── types/          # TypeScript definitions
```

## 🏃 How to Run Locally

1. **Clone the repository**:
   ```bash
   git clone <repo-url>
   cd POS
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## 🧠 Decisions & Assumptions

- **Clean Internal Model**: Used a structured Redux state to manage products, cart items, and completed sales.
- **Local Storage Persistence**: Instead of a complex solution like Redux-Persist, I implemented a simple middleware to sync state to LocalStorage for better performance and transparency.
- **Cashier Ergonomics**: Prioritized keyboard shortcuts because speed is critical for experienced cashiers.
- **UX Flow**: Separated "History" and "POS" but allowed quick switching. Parked sales are treated as active entities that can be resumed at any time.
- **Styling**: Chose a "Slate & Blue" palette for a calm, professional look that reduces eye strain.

## 📝 Author
**Ayman Abdalrahman**
Frontend Engineer
