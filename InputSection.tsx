
import React from 'react';
import { Product, InventoryData } from '../types';

interface InputSectionProps {
  title: string;
  description?: string;
  products: Product[];
  data: InventoryData;
  field: keyof import('../types').InventoryState;
  onChange: (id: string, value: number) => void;
  accentColor: string;
}

export const InputSection: React.FC<InputSectionProps> = ({
  title,
  description,
  products,
  data,
  field,
  onChange,
  accentColor
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-8">
      <div className={`p-4 ${accentColor} text-white`}>
        <h2 className="text-xl font-bold">{title}</h2>
        {description && <p className="text-sm opacity-90 mt-1">{description}</p>}
      </div>
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product) => (
          <div key={product.id} className="flex flex-col space-y-2 p-3 rounded-lg bg-slate-50 border border-slate-100">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-slate-700 text-lg">商品 {product.name}</span>
              <span className="text-xs text-slate-400">
                {field === 'deliveryBalls' ? `1箱:${product.unitsPerBall}個` : `¥${product.price.toLocaleString()}`}
              </span>
            </div>
            <div className="relative">
              <input
                type="number"
                min="0"
                value={data[product.id][field] || ''}
                onChange={(e) => onChange(product.id, parseInt(e.target.value) || 0)}
                placeholder="0"
                className="w-full pl-3 pr-12 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-right font-mono text-lg"
              />
              <span className="absolute right-3 top-2.5 text-slate-400 pointer-events-none">
                {field === 'deliveryBalls' ? 'ボール' : '個'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
