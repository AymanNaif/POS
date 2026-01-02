# 🛒 Premium POS System - Modern Retail Interface

A high-performance, user-centric Point of Sale (POS) interface built with **React 19**, **TypeScript**, and **Vite**. This project is designed for maximum speed, cashier ergonomics, and a professional aesthetic.

## 🚀 Live Demo
**Check out the live deployment here:**  
👉 [https://AymanNaif.github.io/POS/](https://AymanNaif.github.io/POS/)

---

## ✨ Key Features

- **⚡ Blazing Fast Interface**: Optimized for all-day usage with minimal eye strain using a custom Slate & Indigo palette.
- **📦 Smart Inventory Management**: Real-time filtering by category, search by name or SKU, and persistent stock levels.
- **⌨️ Keyboard-First Ergonomics**: Designed for experienced operators who value speed:
  - `F1`: Quick Search focus.
  - `C`: Switch to POS (Checkout).
  - `H`: View Sales History.
  - `I`: Open Inventory Management.
  - `S`: System Settings.
  - `P`: **Park Sale** (Save current cart as draft).
  - `Esc`: Clear current cart.
- **🔄 Sale Lifecycle**: 
  - Complete transactions with diverse payment methods (Cash, Card, QR).
  - Resume parked sales instantly from the history tab.
- **💾 Robust Persistence**: Automatic sync with `LocalStorage` ensures no data is lost on refresh or browser closure.
- **📱 Responsive Layout**: Fully responsive design that adapts from high-res monitors to tablets.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) (Custom persistence middleware)
- **Data Fetching**: [TanStack Query v5](https://tanstack.com/query/latest)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [Shadcn UI](https://ui.shadcn.com/)
- **Routing**: [React Router 7](https://reactrouter.com/) (HashRouter for deployment compatibility)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Date Handling**: [date-fns](https://date-fns.org/)

---

## 🏃 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation
1. **Clone the repository**:
   ```bash
   git clone https://github.com/AymanNaif/POS.git
   cd POS
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

---

## 🚀 Deployment

This project is configured for easy deployment to **GitHub Pages**.

To deploy your own version:
1. Ensure the `homepage` and `base` paths are correctly set in `package.json` and `vite.config.ts`.
2. Run the deployment script:
   ```bash
   npm run deploy
   ```

---

## 🧠 Design Philosophy & Assumptions

- **Efficiency over Flash**: Micro-interactions were added (via Framer Motion) to provide feedback, but core layout remains static and predictable for muscle memory.
- **No-Config Persistence**: Used a custom Redux middleware to watch state changes and selectively sync to LocalStorage, avoiding the overhead of heavy persistence libraries.
- **Mock Service Layer**: Implemented a simulated API service with TanStack Query to demonstrate production-ready asynchronous data handling.
- **Accessibility**: High contrast ratios and semantic HTML ensure the interface is accessible to all users.

---

## 👤 Author

**Ayman Abdalrahman**  
*Frontend Engineer*  
[LinkedIn Profile](https://www.linkedin.com/in/aymannaif/) | [GitHub Portfolio](https://github.com/AymanNaif)

---

*Built with ❤️ for modern retail.*
