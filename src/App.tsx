import React, { useState, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CustomCursor } from './components/common/CustomCursor';
import { RFQModal } from './components/rfq/RFQModal';
import { DatasheetModal } from './components/products/DatasheetModal';
import { CalculatorModal } from './components/resources/CalculatorModal';

// Pages
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { SolutionDetailPage } from './pages/SolutionDetailPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { IndustryDetailPage } from './pages/IndustryDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AboutPage } from './pages/AboutPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { RFQPage } from './pages/RFQPage';
import { Product } from './types';
import { Calculator, FileText } from 'lucide-react';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>('/');
  const [cursorVariant, setCursorVariant] = useState<'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden'>('default');
  const [cursorText, setCursorText] = useState<string>('');

  // Modals state
  const [isRFQModalOpen, setIsRFQModalOpen] = useState(false);
  const [rfqPrefill, setRfqPrefill] = useState<{ productModel?: string; solutionName?: string; industryName?: string }>({});
  
  const [selectedDatasheetProduct, setSelectedDatasheetProduct] = useState<Product | null>(null);
  const [isDatasheetOpen, setIsDatasheetOpen] = useState(false);

  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);

  // Initialize and handle browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };

    // Set initial path
    if (window.location.pathname) {
      setCurrentPath(window.location.pathname);
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentPath(path);
    window.history.pushState({}, '', path);
  };

  const handleCursorChange = (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => {
    setCursorVariant(variant);
    setCursorText(text || '');
  };

  const openRFQ = (prefill?: { productModel?: string; solutionName?: string; industryName?: string }) => {
    setRfqPrefill(prefill || {});
    setIsRFQModalOpen(true);
  };

  const openDatasheet = (product: Product) => {
    setSelectedDatasheetProduct(product);
    setIsDatasheetOpen(true);
  };

  // Simple Route Parser
  const renderCurrentPage = () => {
    // Product Detail: /products/:id
    if (currentPath.startsWith('/products/')) {
      const prodId = currentPath.replace('/products/', '');
      return (
        <ProductDetailPage
          productId={prodId}
          onNavigate={navigate}
          onRequestRFQ={openRFQ}
          onViewDatasheet={openDatasheet}
          onCursorChange={handleCursorChange}
        />
      );
    }

    // Solution Detail: /solutions/:id
    if (currentPath.startsWith('/solutions/')) {
      const solId = currentPath.replace('/solutions/', '');
      return (
        <SolutionDetailPage
          solutionId={solId}
          onNavigate={navigate}
          onRequestRFQ={openRFQ}
          onViewDatasheet={openDatasheet}
          onCursorChange={handleCursorChange}
        />
      );
    }

    // Industry Detail: /industries/:id
    if (currentPath.startsWith('/industries/')) {
      const indId = currentPath.replace('/industries/', '');
      return (
        <IndustryDetailPage
          industryId={indId}
          onNavigate={navigate}
          onRequestRFQ={openRFQ}
          onViewDatasheet={openDatasheet}
          onCursorChange={handleCursorChange}
        />
      );
    }

    // Standard Routes
    switch (currentPath) {
      case '/products':
        return (
          <ProductsPage
            onSelectProduct={(id) => navigate(`/products/${id}`)}
            onRequestRFQ={openRFQ}
            onViewDatasheet={openDatasheet}
            onCursorChange={handleCursorChange}
          />
        );

      case '/solutions':
        return (
          <SolutionsPage
            onSelectSolution={(id) => navigate(`/solutions/${id}`)}
            onRequestRFQ={openRFQ}
            onCursorChange={handleCursorChange}
          />
        );

      case '/industries':
        return (
          <IndustriesPage
            onSelectIndustry={(id) => navigate(`/industries/${id}`)}
            onRequestRFQ={openRFQ}
            onCursorChange={handleCursorChange}
          />
        );

      case '/projects':
        return (
          <ProjectsPage
            onRequestRFQ={openRFQ}
            onCursorChange={handleCursorChange}
          />
        );

      case '/about':
        return (
          <AboutPage
            onNavigate={navigate}
            onRequestRFQ={() => openRFQ()}
            onCursorChange={handleCursorChange}
          />
        );

      case '/resources':
        return (
          <ResourcesPage
            onOpenCalculator={() => setIsCalculatorOpen(true)}
            onRequestRFQ={openRFQ}
            onCursorChange={handleCursorChange}
          />
        );

      case '/rfq':
        return (
          <RFQPage
            onCursorChange={handleCursorChange}
          />
        );

      case '/':
      default:
        return (
          <HomePage
            onNavigate={navigate}
            onRequestRFQ={openRFQ}
            onViewDatasheet={openDatasheet}
            onCursorChange={handleCursorChange}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-sky-600 selection:text-white">
      
      {/* Custom Desktop Interactive Cursor */}
      <CustomCursor
        variant={cursorVariant}
        text={cursorText}
      />

      {/* Main Navigation Header */}
      <Header
        currentPath={currentPath}
        onNavigate={navigate}
        onRequestRFQ={() => openRFQ()}
        onCursorChange={handleCursorChange}
      />

      {/* Main Viewport Content */}
      <main className="flex-1">
        {renderCurrentPage()}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={navigate}
        onRequestRFQ={() => openRFQ()}
      />

      {/* Floating Quick Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5">
        {/* Quick Sizing Calculator Trigger */}
        <button
          onClick={() => setIsCalculatorOpen(true)}
          className="px-3.5 py-2 rounded-full bg-white hover:bg-slate-50 text-sky-800 border border-slate-300 text-xs font-mono font-bold shadow-md flex items-center gap-2 cursor-pointer transition-all hover:scale-105"
          title="Open Engineering Sizing Calculator"
        >
          <Calculator className="w-4 h-4 text-sky-600" />
          <span className="hidden sm:inline">Sizing Calculator</span>
        </button>

        {/* Quick RFQ Trigger */}
        <button
          onClick={() => openRFQ()}
          className="px-4 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-mono font-bold uppercase tracking-wider shadow-md flex items-center gap-2 cursor-pointer transition-all hover:scale-105"
        >
          <FileText className="w-4 h-4 text-sky-400" />
          <span>Get RFQ Quote</span>
        </button>
      </div>

      {/* Global RFQ Modal */}
      <RFQModal
        isOpen={isRFQModalOpen}
        onClose={() => setIsRFQModalOpen(false)}
        initialProductModel={rfqPrefill.productModel}
        initialSolutionName={rfqPrefill.solutionName}
        initialIndustryName={rfqPrefill.industryName}
      />

      {/* Global Datasheet Viewer Modal */}
      <DatasheetModal
        isOpen={isDatasheetOpen}
        product={selectedDatasheetProduct}
        onClose={() => setIsDatasheetOpen(false)}
        onRequestRFQ={(prefill) => {
          setIsDatasheetOpen(false);
          openRFQ(prefill);
        }}
      />

      {/* Global Process Sizing Calculator Modal */}
      <CalculatorModal
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
        onRequestRFQ={(prefill) => {
          setIsCalculatorOpen(false);
          openRFQ(prefill);
        }}
      />

    </div>
  );
}
