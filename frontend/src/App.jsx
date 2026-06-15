import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import Auth          from './pages/Auth';
import ProtectedRoute from './components/common/ProtectedRoute';
import BottomNav     from './components/common/BottomNav';
import Toast         from './components/common/Toast';

// Main pages
import Home          from './pages/Home';
import SearchResults from './pages/SearchResults';
import Categories    from './pages/Categories';
import ProductDetail from './pages/ProductDetail';
import ZapResult     from './pages/ZapResult';
import CartReview    from './pages/CartReview';
import SwipeSelection from './pages/SwipeSelection';
import Checkout      from './pages/Checkout';
import Payment       from './pages/Payment';
import OrderTracking from './pages/OrderTracking';
import Orders        from './pages/Orders';
import Profile       from './pages/Profile';

// Admin
import AdminDashboard  from './pages/admin/AdminDashboard';
import AdminProducts   from './pages/admin/AdminProducts';
import AdminBlueprints from './pages/admin/AdminBlueprints';
import AdminWeights    from './pages/admin/AdminWeights';
import AdminOrders     from './pages/admin/AdminOrders';

// Pages that show the bottom nav
const NAV_PATHS = ['/home', '/categories', '/orders', '/cart', '/profile'];

function AppLayout() {
  const loc = useLocation();
  const showNav = NAV_PATHS.some(p => loc.pathname === p || (loc.pathname.startsWith(p + '/') && !loc.pathname.startsWith('/orders/track') && !loc.pathname.startsWith('/orders/pay')));

  return (
    <>
      <AnimatePresence mode="wait">
        <Routes location={loc} key={loc.pathname}>
          <Route path="/auth"    element={<Auth />} />
          <Route path="/"        element={<Navigate to="/home" replace />} />

          {/* Main app */}
          <Route path="/home"               element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/categories"         element={<ProtectedRoute><Categories /></ProtectedRoute>} />
          <Route path="/search"             element={<ProtectedRoute><SearchResults /></ProtectedRoute>} />
          <Route path="/product/:id"        element={<ProtectedRoute><ProductDetail /></ProtectedRoute>} />
          <Route path="/cart/zap-result"    element={<ProtectedRoute><ZapResult /></ProtectedRoute>} />
          <Route path="/swipe-selection"    element={<ProtectedRoute><SwipeSelection /></ProtectedRoute>} />
          <Route path="/cart"               element={<ProtectedRoute><CartReview /></ProtectedRoute>} />
          <Route path="/checkout"           element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
          <Route path="/orders/pay/:id"     element={<ProtectedRoute><Payment /></ProtectedRoute>} />
          <Route path="/orders/track/:id"   element={<ProtectedRoute><OrderTracking /></ProtectedRoute>} />
          <Route path="/orders"             element={<ProtectedRoute><Orders /></ProtectedRoute>} />
          <Route path="/profile"            element={<ProtectedRoute><Profile /></ProtectedRoute>} />

          {/* Admin */}
          <Route path="/admin"            element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/products"   element={<ProtectedRoute adminOnly><AdminProducts /></ProtectedRoute>} />
          <Route path="/admin/blueprints" element={<ProtectedRoute adminOnly><AdminBlueprints /></ProtectedRoute>} />
          <Route path="/admin/weights"    element={<ProtectedRoute adminOnly><AdminWeights /></ProtectedRoute>} />
          <Route path="/admin/orders"     element={<ProtectedRoute adminOnly><AdminOrders /></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </AnimatePresence>

      {showNav && <BottomNav />}
      <Toast />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
