import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { ProductCard } from '../products/ProductCard';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../../data/products';
import { Product } from '../../types';

interface ProductCatalogSectionProps {
  onNavigateToProducts: () => void;
  onSelectProduct: (productId: string) => void;
  onRequestRFQ: (prefill?: { productModel?: string; productName?: string }) => void;
  onViewDatasheet?: (product: Product) => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const ProductCatalogSection: React.FC<ProductCatalogSectionProps> = ({
  onNavigateToProducts,
  onSelectProduct,
  onRequestRFQ,
  onViewDatasheet,
  onCursorChange
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Filter top featured products
  const filteredProducts = selectedCategory === 'All'
    ? PRODUCTS.slice(0, 8)
    : PRODUCTS.filter(p => p.category === selectedCategory).slice(0, 8);

  return (
    <section id="products-catalog-section" className="py-20 lg:py-28 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <SectionHeading
          badge="Fabricated Equipment"
          title="Engineered Water Treatment Equipment Catalog"
          subtitle="Pre-engineered skid-mounted systems, heavy-duty pressure vessels, and modular process packages manufactured to stringent dimensional and metallurgic tolerances."
          align="center"
        />

        {/* Category Pills */}
        <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-4 py-2 text-xs font-mono font-bold uppercase rounded-lg transition-all whitespace-nowrap cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-sky-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
            }`}
          >
            All Categories ({PRODUCTS.length})
          </button>
          {PRODUCT_CATEGORIES.slice(0, 6).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-sky-600 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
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

        {/* View All CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={onNavigateToProducts}
            onMouseEnter={() => onCursorChange?.('button')}
            onMouseLeave={() => onCursorChange?.('default')}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-white border border-slate-300 hover:border-sky-600 text-slate-800 hover:text-sky-800 text-sm font-semibold tracking-wide shadow-2xs transition-all group cursor-pointer"
          >
            <span>Explore Full 32+ Product Catalog & Technical Datasheets</span>
            <ArrowRight className="w-4 h-4 text-sky-600 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};

