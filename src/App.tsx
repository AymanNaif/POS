import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useQuery } from '@tanstack/react-query'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { Layout } from './components/Layout'
import POSPage from './pages/POS'
import HistoryPage from './pages/History'
import InventoryPage from './pages/Inventory'
import SettingsPage from './pages/Settings'
import { fetchProducts } from './services/productService'
import { setProducts, loadPersistedState, parkSale, clearCart } from './store/posSlice'
import type { RootState } from './store'
import { Loader2 } from 'lucide-react'
import { useHotkeys } from './hooks/useHotkeys'
import { useToast } from '@/hooks/use-toast'

function App() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { toast } = useToast()

  const posState = useSelector((state: RootState) => state.pos)
  const products = posState.products

  // Hotkeys for better ergonomics
  useHotkeys({
    'p': () => {
      if (location.pathname === '/') {
        dispatch(parkSale())
        toast({ title: "Sale Parked", description: "Sale moved to history." })
      }
    },
    'h': () => navigate('/history'),
    'c': () => navigate('/'),
    'i': () => navigate('/inventory'),
    's': () => navigate('/settings'),
    'escape': () => {
      if (location.pathname === '/') {
        dispatch(clearCart())
        toast({ title: "Cart Cleared", variant: "destructive" })
      }
    },
    'f1': () => {
      const searchInput = document.querySelector('input[placeholder*="Search"]') as HTMLInputElement;
      if (searchInput) searchInput.focus();
    }
  });

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('pos_state')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        dispatch(loadPersistedState(parsed))
      } catch (e) {
        console.error("Failed to load state", e)
      }
    }
  }, [dispatch])

  // Sync products from query to store (only if store is empty)
  const { data: fetchedProducts, isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
    enabled: products.length === 0, // Only fetch if we don't have products in state
  })

  useEffect(() => {
    if (fetchedProducts && products.length === 0) {
      dispatch(setProducts(fetchedProducts))
    }
  }, [fetchedProducts, products.length, dispatch])

  if (isLoading && products.length === 0) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="animate-spin text-primary" size={48} />
          <p className="text-slate-500 font-medium animate-pulse">Initializing POS System...</p>
        </div>
      </div>
    )
  }

  if (error && products.length === 0) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-50">
        <div className="text-center p-8 bg-white rounded-2xl shadow-xl border border-red-100 max-w-md">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">System Error</h2>
          <p className="text-slate-500 mb-6">We couldn't initialize the product catalog. Please check your connection and try again.</p>
          <button className="px-6 py-2 bg-primary text-white rounded-lg shadow-lg" onClick={() => window.location.reload()}>
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<POSPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/inventory" element={<InventoryPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </Layout>
  )
}

export default App
