
import React from 'react';
import { X } from 'lucide-react';

interface FilterPanelProps {
    isOpen: boolean;
    onClose: () => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-end animate-fadeIn">
            <div className="bg-white w-full max-w-md h-full flex flex-col">
                <header className="p-4 flex justify-between items-center border-b">
                    <h2 className="text-lg font-bold">Bộ lọc & Sắp xếp</h2>
                    <button onClick={onClose}><X size={24} /></button>
                </header>
                
                <div className="flex-grow p-4 space-y-6 overflow-y-auto">
                    {/* Sort Options */}
                    <div>
                        <h3 className="font-bold mb-2">Sắp xếp theo</h3>
                        <select className="w-full p-2 border border-gray-300 rounded-lg">
                            <option>Liên quan nhất</option>
                            <option>% Giảm giá (Cao → Thấp)</option>
                            <option>Giá (Thấp → Cao)</option>
                        </select>
                    </div>

                    {/* Price Range */}
                    <div>
                        <h3 className="font-bold mb-2">Khoảng giá</h3>
                        <div className="flex items-center gap-2">
                             <input type="number" placeholder="Từ" className="w-full p-2 border border-gray-300 rounded-lg"/>
                             <span>-</span>
                             <input type="number" placeholder="Đến" className="w-full p-2 border border-gray-300 rounded-lg"/>
                        </div>
                    </div>

                    {/* Discount Percentage */}
                    <div>
                         <h3 className="font-bold mb-2">% Giảm giá</h3>
                         <div className="space-y-2">
                            <label className="flex items-center gap-2"><input type="checkbox" className="form-checkbox rounded"/> Trên 30%</label>
                            <label className="flex items-center gap-2"><input type="checkbox" className="form-checkbox rounded"/> 20% - 30%</label>
                            <label className="flex items-center gap-2"><input type="checkbox" className="form-checkbox rounded"/> 10% - 20%</label>
                         </div>
                    </div>
                    
                     {/* Rating */}
                    <div>
                         <h3 className="font-bold mb-2">Đánh giá</h3>
                         <div className="space-y-2">
                            <label className="flex items-center gap-2"><input type="radio" name="rating" className="form-radio"/> ⭐⭐⭐⭐ 4 sao trở lên</label>
                            <label className="flex items-center gap-2"><input type="radio" name="rating" className="form-radio"/> ⭐⭐⭐ 3 sao trở lên</label>
                         </div>
                    </div>
                </div>

                <footer className="p-4 flex gap-3 border-t">
                    <button className="flex-1 py-3 border border-gray-300 rounded-xl font-bold">Xóa bộ lọc</button>
                    <button onClick={onClose} className="flex-1 py-3 bg-gray-800 text-white rounded-xl font-bold">Áp dụng</button>
                </footer>
            </div>
        </div>
    );
};

export default FilterPanel;
