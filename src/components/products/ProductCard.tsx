import React from 'react';
import { motion } from 'motion/react';
import { FileText, ArrowRight } from 'lucide-react';
import { Product } from '../../types';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (productId: string) => void;
  onRequestRFQ: (prefill?: { productModel?: string; productName?: string }) => void;
  onViewDatasheet?: (product: Product) => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onRequestRFQ,
  onViewDatasheet,
  onCursorChange
}) => {
  const metallurgy = product.specifications.constructionMetallurgy || product.specifications.material || 'SS 304 / FRP';
  const automation = product.specifications.automationGrade || product.specifications.automation || 'Fully Automatic PLC';
  const mounting = product.specifications.skidOrMounting || product.specifications.footprint || 'Skid Mounted';
  const power = product.specifications.powerRequirement || '415V 3-Phase';
  const tagline = product.tagline || product.shortDescription || product.application || 'Industrial Water Treatment';

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group rounded-xl bg-white border border-slate-200 hover:border-sky-300 transition-all duration-200 flex flex-col justify-between overflow-hidden shadow-2xs hover:shadow-md"
    >
      {/* Product Image Banner */}
      <div
        className="relative h-48 w-full overflow-hidden cursor-pointer"
        onClick={() => onSelectProduct(product.id)}
        onMouseEnter={() => onCursorChange?.('view', 'SPECS')}
        onMouseLeave={() => onCursorChange?.('default')}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Model Tag */}
        <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-white/95 border border-slate-300 text-sky-800 font-mono text-xs font-bold tracking-wider shadow-2xs">
          {product.model}
        </div>

        {/* Category Pill */}
        <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-slate-900/90 text-white text-[10px] font-mono uppercase tracking-wider">
          {product.category}
        </div>

        {/* Capacity Strip */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono text-slate-800 bg-white/95 px-3 py-1 rounded border border-slate-200 shadow-2xs">
          <span className="text-slate-500">Capacity:</span>
          <span className="font-bold text-sky-800">{product.capacity}</span>
        </div>
      </div>

      {/* Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3
            onClick={() => onSelectProduct(product.id)}
            className="text-base font-bold text-slate-900 group-hover:text-sky-800 transition-colors font-heading cursor-pointer line-clamp-1"
          >
            {product.name}
          </h3>

          <p className="mt-1.5 text-xs text-slate-600 line-clamp-2 leading-relaxed">
            {tagline}
          </p>

          {/* Key Specs Matrix */}
          <div className="mt-4 grid grid-cols-2 gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-mono">
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Metallurgy</span>
              <span className="text-slate-800 truncate block font-medium">{metallurgy}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Automation</span>
              <span className="text-slate-800 truncate block font-medium">{automation.split(' ')[0]} {automation.split(' ')[1] || ''}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Mounting</span>
              <span className="text-slate-800 truncate block font-medium">{mounting}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Power Rating</span>
              <span className="text-slate-800 truncate block font-medium">{power}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <button
            onClick={() => onSelectProduct(product.id)}
            onMouseEnter={() => onCursorChange?.('button')}
            onMouseLeave={() => onCursorChange?.('default')}
            className="text-xs font-semibold text-sky-700 hover:text-sky-900 flex items-center gap-1 transition-colors cursor-pointer"
          >
            <span>Technical Specs</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>

          <div className="flex items-center gap-1.5">
            {onViewDatasheet && (
              <button
                type="button"
                onClick={() => onViewDatasheet(product)}
                title="View Technical Datasheet"
                onMouseEnter={() => onCursorChange?.('button')}
                onMouseLeave={() => onCursorChange?.('default')}
                className="p-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer border border-slate-200"
              >
                <FileText className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              onClick={() => onRequestRFQ({ productModel: product.model, productName: product.name })}
              onMouseEnter={() => onCursorChange?.('rfq', 'GET RFQ')}
              onMouseLeave={() => onCursorChange?.('default')}
              className="px-3 py-1 text-xs font-mono font-bold uppercase rounded bg-sky-600 hover:bg-sky-500 text-white transition-colors cursor-pointer shadow-2xs"
            >
              Get Quote
            </button>
          </div>
        </div>

      </div>
    </motion.div>
  );
};

