import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Droplets, ChevronDown, ArrowRight, Phone, ShieldCheck } from 'lucide-react';
import { MagneticButton } from '../common/MagneticButton';
import { SOLUTIONS } from '../../data/solutions';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onRequestRFQ: (prefill?: { productModel?: string; solutionName?: string }) => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  onNavigate,
  onRequestRFQ,
  onCursorChange
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsDropdownOpen, setSolutionsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Solutions', path: '/solutions', hasDropdown: true },
    { label: 'Products', path: '/products' },
    { label: 'Industries', path: '/industries' },
    { label: 'Projects', path: '/projects' },
    { label: 'About', path: '/about' },
    { label: 'Resources', path: '/resources' },
  ];

  const handleLinkClick = (path: string) => {
    setMobileMenuOpen(false);
    setSolutionsDropdownOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 py-3.5 shadow-xs'
            : 'bg-white/80 backdrop-blur-xs border-b border-slate-100 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div
              id="brand-logo"
              onClick={() => handleLinkClick('/')}
              onMouseEnter={() => onCursorChange?.('button')}
              onMouseLeave={() => onCursorChange?.('default')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-lg bg-sky-700 flex items-center justify-center shadow-xs border border-sky-800 group-hover:bg-sky-800 transition-colors">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 font-heading">
                    Aqua<span className="text-sky-700">Forge</span>
                  </span>
                  <span className="text-[9px] font-mono font-bold uppercase tracking-widest px-1.5 py-0.5 rounded bg-sky-50 text-sky-800 border border-sky-200">
                    IND
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 tracking-wider font-mono hidden sm:inline-block">
                  Engineering Water. Powering Industry.
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => {
                const isActive = currentPath === link.path || (link.path !== '/' && currentPath.startsWith(link.path));
                
                if (link.hasDropdown) {
                  return (
                    <div
                      key={link.path}
                      className="relative"
                      onMouseEnter={() => setSolutionsDropdownOpen(true)}
                      onMouseLeave={() => setSolutionsDropdownOpen(false)}
                    >
                      <button
                        id={`nav-${link.label.toLowerCase()}`}
                        onClick={() => handleLinkClick(link.path)}
                        onMouseEnter={() => onCursorChange?.('button')}
                        onMouseLeave={() => onCursorChange?.('default')}
                        className={`flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                          isActive
                            ? 'text-sky-800 bg-sky-50 border border-sky-200'
                            : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                        }`}
                      >
                        {link.label}
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${solutionsDropdownOpen ? 'rotate-180 text-sky-700' : 'text-slate-500'}`} />
                      </button>

                      {/* Dropdown Menu */}
                      <AnimatePresence>
                        {solutionsDropdownOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.99 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.99 }}
                            transition={{ duration: 0.15, ease: 'easeOut' }}
                            className="absolute top-full left-0 mt-1.5 w-[560px] bg-white rounded-xl p-4 shadow-xl border border-slate-200 grid grid-cols-2 gap-2 z-50"
                          >
                            {SOLUTIONS.map((sol) => (
                              <div
                                key={sol.id}
                                onClick={() => handleLinkClick(`/solutions/${sol.id}`)}
                                onMouseEnter={() => onCursorChange?.('button')}
                                onMouseLeave={() => onCursorChange?.('default')}
                                className="p-2.5 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer border border-transparent hover:border-slate-200 flex items-start gap-3 group"
                              >
                                <div className="w-8 h-8 rounded bg-sky-50 text-sky-800 border border-sky-200 flex items-center justify-center font-mono text-xs font-bold shrink-0 group-hover:bg-sky-700 group-hover:text-white transition-colors">
                                  {sol.code}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="text-xs font-bold text-slate-900 group-hover:text-sky-700 transition-colors truncate">
                                    {sol.name}
                                  </div>
                                  <div className="text-[11px] text-slate-500 truncate">
                                    {sol.typicalCapacityRange}
                                  </div>
                                </div>
                              </div>
                            ))}
                            <div className="col-span-2 pt-2 mt-1 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 px-2">
                              <span>All plants compliant with CPCB/SPCB norms</span>
                              <button
                                onClick={() => handleLinkClick('/solutions')}
                                className="text-sky-700 hover:text-sky-900 font-semibold flex items-center gap-1 cursor-pointer"
                              >
                                View All Solutions <ArrowRight className="w-3 h-3" />
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <button
                    key={link.path}
                    id={`nav-${link.label.toLowerCase()}`}
                    onClick={() => handleLinkClick(link.path)}
                    onMouseEnter={() => onCursorChange?.('button')}
                    onMouseLeave={() => onCursorChange?.('default')}
                    className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                      isActive
                        ? 'text-sky-800 bg-sky-50 border border-sky-200'
                        : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>

            {/* Right Action */}
            <div className="hidden lg:flex items-center gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-600 font-mono pr-3 border-r border-slate-200">
                <Phone className="w-3.5 h-3.5 text-sky-700" />
                <span>+91 98200 XXXXX</span>
              </div>
              <MagneticButton
                id="header-rfq-button"
                variant="primary"
                size="md"
                onClick={() => onRequestRFQ()}
                onMouseEnter={() => onCursorChange?.('rfq', 'GET RFQ')}
                onMouseLeave={() => onCursorChange?.('default')}
              >
                <span>Request an RFQ</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                id="mobile-rfq-quick-btn"
                onClick={() => onRequestRFQ()}
                className="px-3 py-1.5 text-xs font-semibold rounded bg-sky-700 text-white"
              >
                RFQ
              </button>
              <button
                id="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-slate-900"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[65px] bg-white border-b border-slate-200 z-40 lg:hidden overflow-hidden shadow-xl"
          >
            <div className="px-5 py-6 space-y-3 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-100">
                {navLinks.map((link) => (
                  <button
                    key={link.path}
                    onClick={() => handleLinkClick(link.path)}
                    className={`text-left px-3.5 py-2.5 rounded-lg text-sm font-medium ${
                      currentPath === link.path
                        ? 'bg-sky-50 text-sky-800 border border-sky-200 font-semibold'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>

              <div className="space-y-1 pt-1">
                <div className="text-xs font-mono font-bold text-slate-500 uppercase px-2 mb-2">
                  Featured Solutions
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {SOLUTIONS.slice(0, 6).map((sol) => (
                    <button
                      key={sol.id}
                      onClick={() => handleLinkClick(`/solutions/${sol.id}`)}
                      className="text-left px-2.5 py-1.5 rounded text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-100 truncate"
                    >
                      <span className="font-mono text-sky-700 font-bold mr-1.5">{sol.code}:</span>
                      {sol.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onRequestRFQ();
                  }}
                  className="w-full py-3 rounded-lg bg-sky-700 hover:bg-sky-800 text-white font-bold text-sm shadow-xs flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Request an RFQ Proposal
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
