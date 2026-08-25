import React, { useState, useMemo } from 'react';
import { Search, Grid, List, Layers, FileText, X } from 'lucide-react';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/products';
import { ProductCard } from '../components/products/ProductCard';
import { Product } from '../types';

interface ProductsPageProps {
  onSelectProduct: (productId: string) => void;
  onRequestRFQ: (prefill?: { productModel?: string; productName?: string }) => void;
  onViewDatasheet: (product: Product) => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onSelectProduct,
  onRequestRFQ,
  onViewDatasheet,
  onCursorChange
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedMetallurgy, setSelectedMetallurgy] = useState('All');
  const [selectedAutomation, setSelectedAutomation] = useState('All');
  const [sortBy, setSortBy] = useState<'featured' | 'model' | 'name'>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const metallurgies = ['All', 'FRP', 'SS 316L', 'SS 304', 'MSRL', 'Duplex', 'Steel'];
  const automations = ['All', 'Automatic', 'PLC', 'Manual'];

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const tagline = p.tagline || p.shortDescription || p.application || '';
      const description = p.description || p.fullDescription || '';
      const metallurgy = p.specifications.constructionMetallurgy || p.specifications.material || '';
      const automation = p.specifications.automationGrade || p.specifications.automation || '';
      const appList = p.applications || p.industries || (p.application ? [p.application] : []);

      // Search matches
      const matchesSearch = searchQuery === '' || 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        appList.some(a => a.toLowerCase().includes(searchQuery.toLowerCase()));

      // Category matches
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;

      // Metallurgy matches
      const matchesMetallurgy = selectedMetallurgy === 'All' || 
        metallurgy.toLowerCase().includes(selectedMetallurgy.toLowerCase());

      // Automation matches
      const matchesAutomation = selectedAutomation === 'All' ||
        automation.toLowerCase().includes(selectedAutomation.toLowerCase());

      return matchesSearch && matchesCategory && matchesMetallurgy && matchesAutomation;
    }).sort((a, b) => {
      if (sortBy === 'model') return a.model.localeCompare(b.model);
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });
  }, [searchQuery, selectedCategory, selectedMetallurgy, selectedAutomation, sortBy]);

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedMetallurgy('All');
    setSelectedAutomation('All');
  };

  const isFiltered = searchQuery !== '' || selectedCategory !== 'All' || selectedMetallurgy !== 'All' || selectedAutomation !== 'All';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-28 pb-20">
      
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="p-8 sm:p-12 rounded-2xl bg-white border border-slate-200 relative overflow-hidden shadow-2xs">
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-800 mb-3 px-3 py-1 rounded-full bg-sky-50 border border-sky-200">
              <Layers className="w-3.5 h-3.5 text-sky-600" />
              <span>Fabricated Water Treatment Equipment</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 font-heading tracking-tight">
              Industrial Equipment Catalog
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Explore 32+ pre-engineered skid-mounted reverse osmosis skids, heavy-duty pressure filter vessels, biological packaged wastewater plants, and Zero Liquid Discharge crystallizers.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Filter & Search Bar */}
        <div className="p-4 rounded-xl bg-white border border-slate-200 mb-8 space-y-4 shadow-2xs">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            
            {/* Search Input */}
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by equipment name, model code (e.g. AF-RO-100), or application..."
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Metallurgy Filter */}
            <div className="md:col-span-3">
              <select
                value={selectedMetallurgy}
                onChange={(e) => setSelectedMetallurgy(e.target.value)}
                className="w-full px-3 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:border-sky-500"
              >
                <option value="All">Metallurgy: All Materials</option>
                {metallurgies.filter(m => m !== 'All').map(m => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            {/* Sort & View Toggle */}
            <div className="md:col-span-3 flex items-center justify-end gap-2">
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="flex-1 px-3 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:border-sky-500"
              >
                <option value="featured">Sort: Featured</option>
                <option value="model">Sort: Model Code</option>
                <option value="name">Sort: Product Name</option>
              </select>

              <div className="flex border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2.5 cursor-pointer ${viewMode === 'grid' ? 'bg-sky-600 text-white' : 'text-slate-600 hover:text-slate-900'}`}
                  title="Grid View"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2.5 cursor-pointer ${viewMode === 'list' ? 'bg-sky-600 text-white' : 'text-slate-600 hover:text-slate-900'}`}
                  title="List View"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          {/* Category Horizontal Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-slate-100 no-scrollbar">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-3 py-1 text-xs font-mono font-bold uppercase rounded-lg whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-sky-600 text-white font-bold shadow-2xs'
                  : 'bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              All Categories ({PRODUCTS.length})
            </button>
            {PRODUCT_CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 text-xs font-mono font-bold uppercase rounded-lg whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-sky-600 text-white font-bold shadow-2xs'
                    : 'bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Active Filter Chips */}
          {isFiltered && (
            <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span>Showing <strong>{filteredProducts.length}</strong> of {PRODUCTS.length} equipment units</span>
                {selectedCategory !== 'All' && (
                  <span className="px-2 py-0.5 rounded bg-sky-50 text-sky-800 border border-sky-200 font-mono">
                    Category: {selectedCategory}
                  </span>
                )}
                {selectedMetallurgy !== 'All' && (
                  <span className="px-2 py-0.5 rounded bg-sky-50 text-sky-800 border border-sky-200 font-mono">
                    MOC: {selectedMetallurgy}
                  </span>
                )}
              </div>
              <button
                onClick={clearAllFilters}
                className="text-sky-700 hover:text-sky-900 font-semibold cursor-pointer underline"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* Product Cards Container */}
        {filteredProducts.length === 0 ? (
          <div className="p-12 text-center rounded-xl bg-white border border-slate-200 space-y-4 shadow-2xs">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-500 mx-auto flex items-center justify-center">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">No Equipment Matches Your Filter</h3>
            <p className="text-xs text-slate-600 max-w-md mx-auto">
              We engineer custom sizes and capacities. Submit an RFQ with your specific flow requirements and our engineering team will size a tailored solution.
            </p>
            <div className="pt-2">
              <button
                onClick={clearAllFilters}
                className="px-4 py-2 rounded-lg bg-sky-600 text-white font-bold text-xs font-mono uppercase cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
                onRequestRFQ={onRequestRFQ}
                onViewDatasheet={onViewDatasheet}
                onCursorChange={onCursorChange}
              />
            ))}
          </div>
        ) : (
          /* List View Mode */
          <div className="space-y-4">
            {filteredProducts.map((product) => {
              const metallurgy = product.specifications.constructionMetallurgy || product.specifications.material || 'SS 304 / FRP';
              const automation = product.specifications.automationGrade || product.specifications.automation || 'Fully Automatic PLC';
              const power = product.specifications.powerRequirement || '415V 3-Phase';
              const tagline = product.tagline || product.shortDescription || product.application || '';

              return (
                <div
                  key={product.id}
                  className="p-5 rounded-xl bg-white border border-slate-200 hover:border-sky-300 transition-all flex flex-col md:flex-row items-center justify-between gap-6 group shadow-2xs"
                >
                  <div className="flex items-center gap-4 w-full md:w-auto">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-24 h-24 rounded-lg object-cover shrink-0 cursor-pointer border border-slate-200"
                      onClick={() => onSelectProduct(product.id)}
                    />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-xs font-bold text-sky-800 px-2 py-0.5 rounded bg-sky-50 border border-sky-200">
                          {product.model}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500 uppercase">
                          {product.category}
                        </span>
                      </div>
                      <h3
                        onClick={() => onSelectProduct(product.id)}
                        className="text-base font-bold text-slate-900 group-hover:text-sky-700 cursor-pointer"
                      >
                        {product.name}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-1 max-w-xl">
                        {tagline}
                      </p>
                    </div>
                  </div>

                  {/* Specs quick pill strip */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono text-slate-700 w-full md:w-auto">
                    <div className="p-2 rounded bg-slate-50 border border-slate-200">
                      <span className="text-[10px] text-slate-500 block">Capacity</span>
                      <span className="font-bold text-sky-800">{product.capacity}</span>
                    </div>
                    <div className="p-2 rounded bg-slate-50 border border-slate-200">
                      <span className="text-[10px] text-slate-500 block">Metallurgy</span>
                      <span>{metallurgy}</span>
                    </div>
                    <div className="p-2 rounded bg-slate-50 border border-slate-200">
                      <span className="text-[10px] text-slate-500 block">Automation</span>
                      <span>{automation.split(' ')[0]}</span>
                    </div>
                    <div className="p-2 rounded bg-slate-50 border border-slate-200">
                      <span className="text-[10px] text-slate-500 block">Power</span>
                      <span>{power}</span>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center gap-2 w-full md:w-auto justify-end">
                    <button
                      onClick={() => onViewDatasheet(product)}
                      className="p-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer border border-slate-200"
                      title="View Technical Datasheet"
                    >
                      <FileText className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onSelectProduct(product.id)}
                      className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold cursor-pointer border border-slate-200"
                    >
                      Details
                    </button>
                    <button
                      onClick={() => onRequestRFQ({ productModel: product.model, productName: product.name })}
                      className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs font-mono uppercase cursor-pointer"
                    >
                      RFQ
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};

