
import React from 'react';
import { Product, InventoryData, SalesRecord } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface SalesSummaryProps {
  products: Product[];
  data: InventoryData;
}

export const SalesSummary: React.FC<SalesSummaryProps> = ({ products, data }) => {
  const salesRecords: SalesRecord[] = products.map((p) => {
    const state = data[p.id];
    // Formula: (Opening + (DeliveryBalls * UnitsPerBall)) - CurrentStock
    const totalIn = state.openingStock + (state.deliveryBalls * p.unitsPerBall);
    const sold = Math.max(0, totalIn - state.currentStock);
    return {
      productId: p.id,
      productName: p.name,
      soldQuantity: sold,
      revenue: sold * p.price,
    };
  });

  const totalRevenue = salesRecords.reduce((sum, r) => sum + r.revenue, 0);
  const totalSold = salesRecords.reduce((sum, r) => sum + r.soldQuantity, 0);

  return (
    <div className="space-y-8 pb-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm text-slate-500 mb-1">合計売上高</p>
          <p className="text-4xl font-extrabold text-blue-600">¥ {totalRevenue.toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm text-slate-500 mb-1">合計販売個数</p>
          <p className="text-4xl font-extrabold text-emerald-600">{totalSold.toLocaleString()} <span className="text-xl font-normal text-slate-400">個</span></p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-800 mb-4">商品別売上分析</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salesRecords}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="productName" />
              <YAxis />
              <Tooltip 
                formatter={(value: number) => [`¥${value.toLocaleString()}`, '売上']}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="revenue" radius={[4, 4, 0, 0]}>
                {salesRecords.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={`hsl(${210 + index * 10}, 70%, 50%)`} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-600 uppercase text-xs font-semibold">
            <tr>
              <th className="px-6 py-4">商品名</th>
              <th className="px-6 py-4 text-right">単価</th>
              <th className="px-6 py-4 text-right">販売数</th>
              <th className="px-6 py-4 text-right">小計</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {salesRecords.map((record) => {
              const product = products.find(p => p.id === record.productId)!;
              return (
                <tr key={record.productId} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-800">{record.productName}</td>
                  <td className="px-6 py-4 text-right text-slate-500">¥ {product.price.toLocaleString()}</td>
                  <td className="px-6 py-4 text-right font-semibold text-emerald-600">{record.soldQuantity} 個</td>
                  <td className="px-6 py-4 text-right font-bold text-slate-900">¥ {record.revenue.toLocaleString()}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Sticky Bottom Total Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-slate-900 text-white p-4 shadow-2xl flex justify-between items-center z-50">
        <div className="flex flex-col">
          <span className="text-xs text-slate-400">CURRENT TOTAL REVENUE</span>
          <span className="text-2xl font-bold text-blue-400">¥ {totalRevenue.toLocaleString()}</span>
        </div>
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg text-sm transition-colors"
        >
          トップへ
        </button>
      </div>
    </div>
  );
};
