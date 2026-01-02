import React from 'react';
import { ShoppingCart, History as HistoryIcon, Settings, Package, User } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  const navItems = [
    { id: 'pos', path: '/', icon: ShoppingCart, label: 'POS' },
    { id: 'inventory', path: '/inventory', icon: Package, label: 'Inventory' },
    { id: 'history', path: '/history', icon: HistoryIcon, label: 'History' },
    { id: 'settings', path: '/settings', icon: Settings, label: 'Settings' },
  ];

  const currentNavItem = navItems.find(i =>
    i.path === '/' ? location.pathname === '/' : location.pathname.startsWith(i.path)
  );

  return (
    <div className="flex h-screen bg-slate-50/50 overflow-hidden font-sans text-slate-900">
      {/* Sidebar */}
      <aside className="w-20 bg-white border-r flex flex-col items-center py-6 gap-8 shadow-sm">
        <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
          <ShoppingCart size={24} />
        </div>

        <nav className="flex-1 flex flex-col gap-4">
          {navItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) => cn(
                "p-3 rounded-xl transition-all duration-200 group relative",
                isActive
                  ? "bg-primary text-white shadow-md"
                  : "text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              )}
            >
              <item.icon size={24} />
              <span className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap">
                {item.label}
              </span>
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto">
          <Button variant="ghost" size="icon" className="rounded-full text-slate-400">
            <User size={24} />
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b px-8 flex items-center justify-between shadow-sm z-10">
          <h1 className="text-xl font-semibold text-slate-800">
            {currentNavItem?.label || 'POS'}
          </h1>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium">Ayman Abdalrahman</p>
              <p className="text-xs text-slate-500 font-mono tracking-tight text-right uppercase">CASHIER #01</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-100 border flex items-center justify-center">
              <User size={20} className="text-slate-500" />
            </div>
          </div>
        </header>

        <div className="flex-1 relative overflow-hidden">
          {children}
        </div>
      </main>
    </div>
  );
};
