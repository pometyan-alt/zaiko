
import React, { useState, useCallback } from 'react';
import { PRODUCTS, INITIAL_INVENTORY } from './constants';
import { InventoryData } from './types';
import { InputSection } from './components/InputSection';
import { SalesSummary } from './components/SalesSummary';

const App: React.FC = () => {
  const [inventory, setInventory] = useState<InventoryData>(INITIAL_INVENTORY);
  const [activeTab, setActiveTab] = useState<'inputs' | 'summary'>('inputs');

  const updateInventory = useCallback((id: string, field: string, value: number) => {
    setInventory(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: value
      }
    }));
  }, []);

  const handleOpeningChange = (id: string, val: number) => updateInventory(id, 'openingStock', val);
  const handleDeliveryChange = (id: string, val: number) => updateInventory(id, 'deliveryBalls', val);
  const handleCurrentChange = (id: string, val: number) => updateInventory(id, 'currentStock', val);

  const resetData = () => {
    if (confirm('全てのデータをリセットしますか？')) {
      setInventory(INITIAL_INVENTORY);
    }
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">Inventory Sales Tracker</h1>
          </div>
          <button 
            onClick={resetData}
            className="text-xs font-semibold text-slate-400 hover:text-red-500 transition-colors uppercase"
          >
            Reset
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="flex p-1 bg-slate-200 rounded-xl mb-8">
          <button
            onClick={() => setActiveTab('inputs')}
            className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${
              activeTab === 'inputs' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            在庫入力
          </button>
          <button
            onClick={() => setActiveTab('summary')}
            className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${
              activeTab === 'summary' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            売上レポート
          </button>
        </div>

        {activeTab === 'inputs' ? (
          <div className="space-y-4">
            <InputSection
              title="開店時在庫"
              description="一日の始まりの在庫数を個数で入力してください。"
              products={PRODUCTS}
              data={inventory}
              field="openingStock"
              onChange={handleOpeningChange}
              accentColor="bg-slate-700"
            />
            
            <InputSection
              title="12時納品数"
              description="ボール数で入力してください。"
              products={PRODUCTS}
              data={inventory}
              field="deliveryBalls"
              onChange={handleDeliveryChange}
              accentColor="bg-blue-600"
            />
            
            <InputSection
              title="現在の在庫"
              description="現時点の在庫数を個数で入力してください。"
              products={PRODUCTS}
              data={inventory}
              field="currentStock"
              onChange={handleCurrentChange}
              accentColor="bg-emerald-600"
            />
            
            <div className="mt-8 flex justify-center">
              <button
                onClick={() => {
                  setActiveTab('summary');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold text-lg shadow-lg hover:shadow-blue-200 transition-all transform hover:-translate-y-0.5"
              >
                売上を計算する
              </button>
            </div>
          </div>
        ) : (
          <SalesSummary products={PRODUCTS} data={inventory} />
        )}
      </main>
    </div>
  );
};

export default App;
