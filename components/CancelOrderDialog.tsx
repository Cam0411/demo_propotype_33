
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { X } from 'lucide-react';

interface CancelOrderDialogProps {
    isOpen: boolean;
    onClose: () => void;
    orderId: string;
}

const CancelOrderDialog: React.FC<CancelOrderDialogProps> = ({ isOpen, onClose, orderId }) => {
    const { cancelOrder, navigateTo } = useAppContext();
    const [reason, setReason] = useState('');

    const handleConfirmCancel = () => {
        cancelOrder(orderId, reason || 'Không có lý do');
        onClose();
    };

    if (!isOpen) return null;

    const reasons = [
        'Đổi ý không mua nữa',
        'Tìm được giá rẻ hơn',
        'Thời gian nhận không phù hợp',
        'Khác...'
    ];

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fadeIn">
            <div className="bg-white rounded-2xl p-6 w-full max-w-sm relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400">
                    <X size={24} />
                </button>
                <h2 className="text-xl font-bold text-center mb-2">Xác nhận hủy đơn</h2>
                <p className="text-center text-gray-600 mb-4">Bạn có chắc muốn hủy đơn hàng #{orderId.slice(-6)}?</p>
                
                <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 text-sm p-3 rounded-lg mb-4">
                    <p><strong>Lưu ý:</strong> Đơn hàng đang được chuẩn bị. Phí hủy hiện tại là <strong>0đ</strong>.</p>
                </div>

                <div>
                    <h3 className="font-bold text-sm mb-2">Lý do hủy (tùy chọn)</h3>
                    <div className="space-y-2">
                        {reasons.map(r => (
                             <label key={r} className="flex items-center gap-2 text-sm p-2 rounded-lg has-[:checked]:bg-orange-100">
                                <input type="radio" name="cancel-reason" value={r} onChange={e => setReason(e.target.value)} className="form-radio text-[var(--primary)] focus:ring-[var(--primary)]" />
                                {r}
                            </label>
                        ))}
                    </div>
                </div>

                <div className="flex gap-3 mt-6">
                    <button onClick={onClose} className="flex-1 py-3 border border-gray-300 rounded-xl font-bold">Không</button>
                    <button onClick={handleConfirmCancel} className="flex-1 py-3 bg-red-500 text-white rounded-xl font-bold">Xác nhận hủy</button>
                </div>
            </div>
        </div>
    );
};

export default CancelOrderDialog;
