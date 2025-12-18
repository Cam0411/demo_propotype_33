
import React from 'react';
import { useAppContext } from '../context/AppContext';
import { ChevronLeft, Minus, Plus, Trash2, Tag, Truck, ShoppingCart, Heart, MessageSquare, Gift } from 'lucide-react';

const CartPage: React.FC = () => {
    const { cart, findProductById, updateCartQuantity, removeFromCart, getCartTotal, navigateTo, toggleSavedItem } = useAppContext();

    const { total, savings, itemCount } = getCartTotal();
    
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
    }
    
    const cartByStore: { [key: string]: { product: any; quantity: number }[] } = cart.reduce((acc, item) => {
        const product = findProductById(item.productId);
        if (product) {
            const storeName = product.store.name;
            if (!acc[storeName]) {
                acc[storeName] = [];
            }
            acc[storeName].push({ product, quantity: item.quantity });
        }
        return acc;
    }, {} as { [key: string]: { product: any; quantity: number }[] });

    if (itemCount === 0) {
        return (
            <div className="flex flex-col h-screen justify-center items-center text-center p-4 bg-gray-50">
                <ShoppingCart size={80} className="text-gray-300 mb-4" />
                <h2 className="text-xl font-bold text-gray-700 mb-2">Giỏ hàng của bạn đang trống</h2>
                <p className="text-gray-500 mb-6">Hãy lấp đầy giỏ hàng với các deal hot nhé!</p>
                <button onClick={() => navigateTo('home')} className="btn-primary py-3 px-6 text-base">
                    Săn Deal ngay
                </button>
            </div>
        );
    }

    return (
        <div className="pb-48">
            <header className="sticky top-0 bg-[var(--white)] z-10 p-4 flex items-center shadow-sm">
                <button onClick={() => navigateTo('home')}><ChevronLeft size={24} /></button>
                <h1 className="text-xl font-bold text-center flex-grow">Giỏ hàng ({itemCount})</h1>
            </header>

            <div className="p-4 space-y-4">
                <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded-r-lg">
                    <h3 className="font-bold text-blue-800">💡 Gợi ý thông minh</h3>
                    <p className="text-sm text-blue-700">Mua thêm {formatCurrency(150000 - total)} để nhận voucher giảm 15K!</p>
                </div>
                
                {Object.entries(cartByStore).map(([storeName, items]) => (
                    <div key={storeName} className="bg-white rounded-xl shadow-md overflow-hidden">
                        <h2 className="p-3 font-bold text-gray-700 border-b">{storeName}</h2>
                        <div className="divide-y">
                            {items.map(({ product, quantity }) => (
                                <div key={product.id} className="p-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-3xl">{product.image}</div>
                                        <div className="flex-grow">
                                            <p className="font-bold text-sm leading-tight">{product.name}</p>
                                            <p className="font-price text-[var(--primary)] text-sm">{formatCurrency(product.salePrice)}</p>
                                        </div>
                                        <div className="flex items-center border border-gray-200 rounded">
                                            <button onClick={() => updateCartQuantity(product.id, quantity - 1)} className="p-1.5"><Minus size={14}/></button>
                                            <span className="px-2 text-sm font-bold">{quantity}</span>
                                            <button onClick={() => updateCartQuantity(product.id, quantity + 1)} className="p-1.5"><Plus size={14}/></button>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-end gap-3 mt-2 pt-2 border-t border-dashed">
                                        <button onClick={() => {removeFromCart(product.id); toggleSavedItem(product.id)}} className="flex items-center gap-1 text-xs text-gray-500 hover:text-[var(--primary)]"><Heart size={14}/> Lưu</button>
                                        <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-[var(--primary)]"><MessageSquare size={14}/> Ghi chú</button>
                                        <button onClick={() => removeFromCart(product.id)} className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700"><Trash2 size={14}/> Xóa</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="fixed bottom-16 left-0 right-0 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.1)] p-4 max-w-4xl mx-auto rounded-t-2xl">
                 <div className="flex justify-between items-center text-sm mb-3">
                    <span className="flex items-center gap-2 text-gray-600"><Gift size={16}/> Mã giảm giá</span>
                    <button className="font-bold text-[var(--primary)]">Chọn hoặc nhập mã</button>
                </div>

                <div className="flex justify-between items-center text-sm mb-2">
                    <span className="flex items-center gap-2 text-gray-600"><Tag size={16}/> Tạm tính</span>
                    <span>{formatCurrency(total)}</span>
                </div>
                <div className="flex justify-between items-center text-sm mb-3">
                    <span className="flex items-center gap-2 text-[var(--success)]"><Tag size={16}/> Giảm giá deals</span>
                    <span className="text-[var(--success)]">-{formatCurrency(savings)}</span>
                </div>
                
                <div className="border-t pt-3 flex justify-between items-center">
                    <div>
                        <p className="text-gray-600">Tổng cộng</p>
                        <p className="text-2xl font-bold font-price text-[var(--primary)]">{formatCurrency(total)}</p>
                        <p className="text-xs text-gray-500">Tiết kiệm {formatCurrency(savings)}</p>
                    </div>
                    <button onClick={() => navigateTo('checkout')} className="btn-primary py-3 px-8 text-base rounded-full">
                        Đặt hàng
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
