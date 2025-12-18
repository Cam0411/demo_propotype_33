
import React from 'react';
import { useAppContext } from '../context/AppContext';
import { mockCategories } from '../data/mockData';
import { Search, Mic, Camera, Settings2 } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const ExplorePage: React.FC = () => {
    const { navigateTo, products } = useAppContext();
    const hotDeals = products.filter(p => p.isHotDeal).slice(0, 4);
    const brands = [...new Set(products.map(p => p.brand))].slice(0, 6);

    const handleVisualSearch = () => {
        alert('Visual Search is coming soon!');
    };

    return (
        <div className="animate-fadeIn">
            <header className="sticky top-0 bg-white/80 backdrop-blur-sm z-10 p-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Tìm sữa, dầu ăn, gạo..."
                        className="w-full bg-[var(--light)] border-2 border-transparent rounded-lg py-3 pl-10 pr-24 focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                        <button onClick={handleVisualSearch} className="text-gray-500"><Camera size={20} /></button>
                        <button className="text-gray-500"><Mic size={20} /></button>
                    </div>
                </div>
            </header>

            <div className="p-4">
                <div className="my-2">
                    <h3 className="text-xl font-bold mb-4">Danh mục phổ biến</h3>
                    <div className="grid grid-cols-4 sm:grid-cols-5 gap-4">
                        {mockCategories.map(category => (
                            <div key={category.id} onClick={() => navigateTo('categoryDetail', { category: category.name })} className="flex flex-col items-center gap-2 text-center cursor-pointer">
                                <div className="w-16 h-16 bg-[var(--light)] rounded-2xl flex items-center justify-center text-3xl hover:scale-105 transition-transform">{category.icon}</div>
                                <p className="text-xs font-medium">{category.name}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="my-8">
                     <h3 className="text-xl font-bold mb-4">🔥 Deals hot theo danh mục</h3>
                     <div className="grid grid-cols-2 gap-4">
                        <div onClick={() => navigateTo('categoryDetail', { category: 'Sữa' })} className="h-24 rounded-xl bg-gradient-to-br from-blue-400 to-blue-500 text-white p-4 flex flex-col justify-between cursor-pointer">
                            <div><p className="text-4xl">🥛</p><p className="font-bold">Sữa</p></div>
                            <p className="text-xs font-bold bg-white/30 px-2 py-0.5 rounded-full self-start">-29%</p>
                        </div>
                         <div onClick={() => navigateTo('categoryDetail', { category: 'Đồ uống' })} className="h-24 rounded-xl bg-gradient-to-br from-red-400 to-red-500 text-white p-4 flex flex-col justify-between cursor-pointer">
                            <div><p className="text-4xl">🥤</p><p className="font-bold">Đồ uống</p></div>
                             <p className="text-xs font-bold bg-white/30 px-2 py-0.5 rounded-full self-start">-25%</p>
                        </div>
                     </div>
                </div>
                
                <div className="my-8">
                    <h3 className="text-xl font-bold mb-4">📊 Thương hiệu nổi bật</h3>
                    <div className="flex flex-wrap gap-2">
                        {brands.map(brand => (
                            <button key={brand} className="bg-gray-100 text-gray-700 font-bold text-sm px-4 py-2 rounded-lg">{brand}</button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExplorePage;
