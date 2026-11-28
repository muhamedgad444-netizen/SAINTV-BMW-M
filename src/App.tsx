import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { AtelierProvider, useAtelier } from './context/AtelierContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/HeroSection';
import { BmwCollabSection } from './sections/BmwCollabSection';
import { CapsuleSection } from './sections/CapsuleSection';
import { BranchesSection } from './sections/BranchesSection';
import { Footer } from './components/Footer';
import { GarageDrawer } from './components/GarageDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AdminPage } from './pages/AdminPage';

const MainCapsuleStorePage: React.FC = () => {
  return (
    <main className="min-h-screen bg-[#e0e0e0] text-[#030405]">
      <HeroSection />
      <BmwCollabSection />
      <CapsuleSection />
      <BranchesSection />
      <Footer />
    </main>
  );
};

const GlobalPolishOverlays: React.FC = () => {
  const {
    toastMessage,
    capsuleBagCount,
    bagSubtotalEgp,
    bagSubtotalUsd,
    formatPrice,
    bagOpen,
    checkoutOpen,
    setBagOpen,
  } = useAtelier();

  return (
    <>
      {/* Tactile Obsidian Toast Pill */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-[90] px-5 py-2.5 rounded-pill bg-[#020303] text-[#fcfcfc] border border-white/15 shadow-2xl font-mono text-[10.5px] tracking-[0.15em] uppercase whitespace-nowrap flex items-center gap-2 pointer-events-none"
          >
            <i className="live-red-dot" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Sticky 1-Thumb Quick-Bag Checkout Pill */}
      {capsuleBagCount > 0 && !bagOpen && !checkoutOpen && (
        <div className="sm:hidden fixed bottom-4 inset-x-4 z-40">
          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className="w-full py-3.5 px-5 rounded-pill bg-[#020303] text-[#fcfcfc] border border-white/15 shadow-2xl flex items-center justify-between font-mono text-xs uppercase"
          >
            <span className="inline-flex items-center gap-2 font-bold">
              <ShoppingBag className="w-4 h-4 text-[#ef3333]" />
              <span>VIEW BAG [{capsuleBagCount}]</span>
            </span>
            <span className="font-bold text-[#ef3333]">
              {formatPrice(bagSubtotalEgp, bagSubtotalUsd)} →
            </span>
          </button>
        </div>
      )}
    </>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AtelierProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<MainCapsuleStorePage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
        <GarageDrawer />
        <CheckoutModal />
        <GlobalPolishOverlays />
      </AtelierProvider>
    </BrowserRouter>
  );
};

export default App;
