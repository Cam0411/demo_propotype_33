
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Order } from '../types';
import { ChevronRight, Package, History, QrCode, X, Star } from 'lucide-react';
import CancelOrderDialog from '../components/CancelOrderDialog';

const OrderCard: React.FC<{ order: Order; onCancel: (orderId: string) => void; }> = ({ order, onCancel }) => {
    const { navigateTo, findProductById } = useAppContext();
    
    const firstProduct = findProductById(order.items[0].productId);

    const getStatusInfo = () => {
        switch(order.status) {
            case 'ordered': return { text: 'Đã đặt hàng', color: 'text-blue-600', icon: '🟡' };
            case 'preparing': return { text: 'Đang chuẩn bị', color: 'text-blue-600', icon: '🟡' };
            case 'ready': return { text: 'Sẵn sàng', color: 'text-green-600', icon: '🟢' };
            case 'completed': return { text: 'Hoàn thành', color: 'text-gray-500', icon: '⚪' };
            case 'cancelled': return { text: 'Đã hủy', color: 'text-red-600', icon: '🔴' };
        }
    };
    
    const statusInfo = getStatusInfo();
    
    return (
        <div className="bg-white p-4 rounded-xl shadow-md">
             <div onClick={() => navigateTo('orderTracking', { orderId: order.id })} className="cursor-pointer">
                <div className="flex justify-between items-center border-b pb-3 mb-3">
                    <p className="font-bold text-sm">Đơn hàng #{order.id.slice(-6)}</p>
                    <p className={`text-sm font-bold ${statusInfo.color}`}>{statusInfo.icon} {statusInfo.text}</p>
                </div>
                <div className="flex gap-4">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-3xl">
                        {firstProduct?.image || '📦'}
                    </div>
                    <div className="flex-grow">
                        <p className="font-bold text-sm">{order.storeOrders.map(so => so.storeName).join(', ')}</p>
                        <p className="text-xs text-gray-500">{order.items.reduce((acc, item) => acc + item.quantity, 0)} sản phẩm</p>
                        <p className="font-price text-base mt-1">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.totalAmount)}</p>
                    </div>
                    <div className="flex items-center">
                        <ChevronRight className="text-gray-400"/>
                    </div>
                </div>
            </div>
            <div className="flex items-center justify-end gap-2 mt-3 pt-3 border-t">
                {order.status === 'completed' && <button className="text-xs font-bold border border-gray-300 rounded-full px-3 py-1.5 flex items-center gap-1"><Star size={14}/> Đánh giá</button>}
                {(order.status === 'ordered' || order.status === 'preparing') && <button onClick={() => onCancel(order.id)} className="text-xs font-bold border border-gray-300 rounded-full px-3 py-1.5 flex items-center gap-1"><X size={14}/> Hủy đơn</button>}
                <button onClick={() => navigateTo('orderTracking', { orderId: order.id })} className="text-xs font-bold bg-gray-800 text-white rounded-full px-3 py-1.5 flex items-center gap-1"><QrCode size={14}/> Chi tiết & QR</button>
            </div>
        </div>
    );
};

const OrdersListPage: React.FC = () => {
    const { orders } = useAppContext();
    const [activeTab, setActiveTab] = useState('processing');
    const [isCancelModalOpen, setCancelModalOpen] = useState(false);
    const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

    const handleCancelClick = (orderId: string) => {
        setSelectedOrderId(orderId);
        setCancelModalOpen(true);
    };

    const processingOrders = orders.filter(o => ['ordered', 'preparing', 'ready'].includes(o.status));
    const completedOrders = orders.filter(o => ['completed', 'cancelled'].includes(o.status));

    const tabs: { id: 'all' | 'processing' | 'completed'; label: string; }[] = [
        { id: 'all', label: 'Tất cả' },
        { id: 'processing', label: 'Đang xử lý' },
        { id: 'completed', label: 'Hoàn thành' },
    ];
    
    const displayedOrders = {
        all: orders,
        processing: processingOrders,
        completed: completedOrders,
    }[activeTab];
    
    return (
        <>
            {selectedOrderId && <CancelOrderDialog orderId={selectedOrderId} isOpen={isCancelModalOpen} onClose={() => setCancelModalOpen(false)} />}
            <div>
                <header className="sticky top-0 bg-[var(--white)] z-10 p-4 shadow-sm">
                    <h1 className="text-xl font-bold text-center">Đơn hàng của tôi</h1>
                     <div className="mt-4 flex bg-gray-100 rounded-xl p-1">
                        {tabs.map(tab => (
                            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full py-2 rounded-lg text-sm font-bold transition-colors ${activeTab === tab.id ? 'bg-white shadow text-[var(--primary)]' : 'text-gray-500'}`}>
                               {tab.label}
                            </button>
                        ))}
                    </div>
                </header>

                <div className="p-4 space-y-4">
                    {displayedOrders.length > 0 ? displayedOrders.map(order => <OrderCard key={order.id} order={order} onCancel={handleCancelClick} />)
                        : <div className="text-center py-16 text-gray-500">
                            <Package size={48} className="mx-auto mb-2"/>
                            <p>Không có đơn hàng nào.</p>
                          </div>
                    }
                </div>
            </div>
        </>
    );
};

export default OrdersListPage;
