
import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import FilterPanel from '../components/FilterPanel';
import { ChevronLeft, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { mockCategories } from '../data/mockData';

const CategoryDetailPage: React.FC = () => {
    const { pagePayload, products, navigateTo } = useAppContext();
    const { category: categoryName } = pagePayload;
    
    const [isFilterOpen, setFilterOpen] = useState(false);

    const categoryProducts = useMemo(() => {
        return products.filter(p => p.category === categoryName);
    }, [products, categoryName]);

    const category = mockCategories.find(c => c.name === categoryName);

    return (
        <>
            <FilterPanel isOpen={isFilterOpen} onClose={() => setFilterOpen(false)} />
            <div>
                <header className="sticky top-0 bg-white/80 backdrop-blur-sm z-10 p-4 flex items-center shadow-sm">
                    <button onClick={() => navigateTo('explore')}><ChevronLeft size={24} /></button>
                    <h1 className="text-xl font-bold text-center flex-grow flex items-center justify-center gap-2">
                        <span className="text-2xl">{category?.icon}</span> {categoryName}
                    </h1>
                </header>

                <div className="sticky top-[72px] bg-white z-9 p-2 flex gap-2 border-b">
                     <button onClick={() => setFilterOpen(true)} className="flex-1 flex items-center justify-center gap-2 py-2 bg-gray-100 rounded-lg text-sm font-bold">
                        <SlidersHorizontal size={16} /> Bộ lọc
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-gray-100 rounded-lg text-sm font-bold">
                        <ArrowUpDown size={16} /> Sắp xếp
                    </button>
                </div>

                <div className="p-4">
                    <p className="text-sm text-gray-500 mb-4">Tìm thấy <strong>{categoryProducts.length} sản phẩm</strong></p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {categoryProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default CategoryDetailPage;
