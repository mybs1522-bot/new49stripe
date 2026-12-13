import React, { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
// Everything except the landing page loads on demand (Stripe, admin, upsells never slow the first visit)
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const OnetimePage = lazy(() => import('./pages/OnetimePage'));
const OfferPage = lazy(() => import('./pages/OfferPage'));
const RenderUpsellPage = lazy(() => import('./pages/RenderUpsellPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));
const ThankYouPage = lazy(() => import('./pages/ThankYouPage'));

const App: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Suspense fallback={null}>
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/landing" element={<LandingPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/render-upsell" element={<RenderUpsellPage />} />
      {/* Redirect old free SketchUp routes to the main landing page */}
      <Route path="/sketchup" element={<Navigate to="/" replace />} />
      <Route path="/sketchup-checkout" element={<Navigate to="/checkout" replace />} />
      <Route path="/onetime" element={<OnetimePage />} />
      <Route path="/offer" element={<OfferPage />} />
      <Route path="/thankyou" element={<ThankYouPage />} />
      <Route path="/admin" element={<AdminPage />} />
    </Routes>
    </Suspense>
  );
};

export default App;