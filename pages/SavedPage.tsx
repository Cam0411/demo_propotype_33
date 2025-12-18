
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Heart, ShoppingCart, Bell, Trash2, Tag } from 'lucide-react';

const SavedPage: React.FC = () => {
    const { savedItems, findProductById, toggleSavedItem, addToCart, navigateTo } = useAppContext();
    const [activeTab, setActiveTab] = useState('all');
    
    const savedProducts = savedItems.map(id => findProductById(id)).filter(p => p);

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
    }
    
    return (
        <div>
            <header className="sticky top-0 bg-[var(--white)] z-10 p-4 shadow-sm">
                <h1 className="text-xl font-bold text-center flex items-center justify-center gap-2"><Heart className="text-[var(--primary)]"/> Deals đã lưu ({savedProducts.length})</h1>
            </header>
            
            {savedProducts.length === 0 ? (
                <div className="flex flex-col h-[80vh] justify-center items-center text-center p-4 bg-gray-50">
                    <Heart size={80} className="text-gray-300 mb-4" />
                    <h2 className="text-xl font-bold text-gray-700 mb-2">Chưa có deal nào được lưu</h2>
                    <p className="text-gray-500 mb-6">Nhấn vào trái tim ở sản phẩm để lưu lại nhé!</p>
                    <button onClick={() => navigateTo('home')} className="btn-primary py-3 px-6 text-base">
                        Khám phá Deals
                    </button>
                </div>
            ) : (
                <div className="p-4 space-y-4">
                    {savedProducts.map(product => product && (
                        <div key={product.id} className="bg-white p-3 rounded-xl shadow-md flex gap-3 items-center">
                            <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center text-4xl cursor-pointer" onClick={() => navigateTo('productDetail', { productId: product.id })}>
                                {product.image}
                            </div>
                            <div className="flex-grow">
                                <p className="font-bold text-sm leading-tight">{product.name}</p>
                                <p className="text-xs text-gray-500">{product.store.name} - {product.store.distance}km</p>
                                <div className="flex items-baseline gap-2">
                                    <p className="font-price text-lg text-[var(--primary)]">{formatCurrency(product.salePrice)}</p>
                                    <p className="text-xs text-gray-400 line-through">{formatCurrency(product.originalPrice)}</p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2">
                                <button onClick={() => {addToCart(product.id, 1); navigateTo('cart')}} className="bg-[var(--primary)] text-white p-2 rounded-full"><ShoppingCart size={16}/></button>
                                <button onClick={() => toggleSavedItem(product.id)} className="bg-gray-200 text-gray-600 p-2 rounded-full"><Trash2 size={16}/></button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SavedPage;
