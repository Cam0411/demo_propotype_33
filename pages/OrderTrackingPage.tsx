
import React from 'react';
import { useAppContext } from '../context/AppContext';
import { ChevronLeft, Phone, XCircle, MapPin, Download, Share2 } from 'lucide-react';

const OrderTrackingPage: React.FC = () => {
    const { navigateTo, pagePayload, getOrderByID, findProductById } = useAppContext();
    const order = getOrderByID(pagePayload.orderId);
    
    if (!order) {
        return (
            <div className="p-4">
                 <header className="p-4 flex items-center shadow-sm -mx-4 -mt-4 mb-4 bg-white">
                    <button onClick={() => navigateTo('orders')}><ChevronLeft size={24} /></button>
                    <h1 className="text-xl font-bold text-center flex-grow">Theo dõi đơn hàng</h1>
                </header>
                <p>Không tìm thấy đơn hàng.</p>
            </div>
        );
    }
    
    const formatCurrency = (amount: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
    
    const statuses = [
        { key: 'ordered', label: 'Đã đặt hàng', icon: '📦' },
        { key: 'preparing', label: 'Đang chuẩn bị', icon: '⏳' },
        { key: 'ready', label: 'Sẵn sàng lấy hàng', icon: '✅' },
        { key: 'completed', label: 'Đã hoàn thành', icon: '🎉' },
    ];
    
    const currentStatusIndex = statuses.findIndex(s => s.key === order.status);

    return (
        <div className="pb-4">
            <header className="sticky top-0 bg-[var(--white)] z-10 p-4 flex items-center shadow-sm">
                <button onClick={() => navigateTo('orders')}><ChevronLeft size={24} /></button>
                <h1 className="text-xl font-bold text-center flex-grow">Đơn hàng #{order.id.slice(-6)}</h1>
            </header>

            <div className="p-4 space-y-4">
                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h3 className="font-bold mb-4">Trạng thái đơn hàng</h3>
                    <div className="relative pl-8">
                        {statuses.map((status, index) => (
                            <div key={status.key} className={`relative pb-8 ${index === statuses.length - 1 ? 'pb-0' : ''}`}>
                                {index < statuses.length - 1 && <div className={`absolute top-4 left-4 -ml-px mt-0.5 h-full w-0.5 ${index < currentStatusIndex ? 'bg-[var(--primary)]' : 'bg-gray-200'}`}></div>}
                                <div className="flex items-center">
                                    <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-sm ${index <= currentStatusIndex ? 'bg-[var(--primary)] text-white' : 'bg-gray-200 text-gray-500'}`}>
                                       {status.icon}
                                    </div>
                                    <div className="ml-4">
                                        <p className={`font-bold ${index <= currentStatusIndex ? 'text-[var(--dark)]' : 'text-gray-500'}`}>{status.label}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-md">
                    <h3 className="font-bold mb-2">Chi tiết đơn hàng</h3>
                    <div className="space-y-2">
                        {order.items.map(item => {
                            const product = findProductById(item.productId);
                            return product ? (
                                <div key={item.productId} className="flex justify-between text-sm">
                                    <span className="text-gray-600 pr-4">{product.name} x{item.quantity}</span>
                                    <span className="font-medium text-right">{formatCurrency(product.salePrice * item.quantity)}</span>
                                </div>
                            ) : null
                        })}
                    </div>
                    <div className="border-t my-3"></div>
                    <div className="space-y-1 text-sm">
                        <div className="flex justify-between"><span className="text-gray-600">Tạm tính</span><span>{formatCurrency(order.totalAmount + order.totalSavings)}</span></div>
                        <div className="flex justify-between"><span className="text-gray-600">Giảm giá</span><span className="text-[var(--success)]">-{formatCurrency(order.totalSavings)}</span></div>
                        <div className="flex justify-between font-bold text-base mt-2"><span >Tổng cộng</span><span className="text-[var(--primary)]">{formatCurrency(order.totalAmount)}</span></div>
                    </div>
                </div>

                {order.storeOrders.map(storeOrder => (
                    <div key={storeOrder.storeName} className="bg-white p-4 rounded-xl shadow-md">
                        <h3 className="font-bold mb-3">Mã QR tại {storeOrder.storeName}</h3>
                         <div className="w-48 h-48 bg-gray-200 mx-auto my-4 flex items-center justify-center font-mono text-gray-500 text-center p-2 text-xs">
                           {storeOrder.qrCode}
                        </div>
                        <div className="flex gap-2">
                            <button className="flex-1 flex items-center justify-center gap-2 py-2 border-2 border-gray-300 rounded-lg text-sm font-bold text-gray-700"><Download size={16} /> Lưu ảnh</button>
                            <button className="flex-1 flex items-center justify-center gap-2 py-2 border-2 border-gray-300 rounded-lg text-sm font-bold text-gray-700"><Share2 size={16} /> Chia sẻ</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default OrderTrackingPage;
