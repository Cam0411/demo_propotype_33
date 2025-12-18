
import React from 'react';
import { Home, Search, ShoppingCart, Heart, Package } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Page } from '../types';

const NavItem: React.FC<{ icon: React.ReactNode; label: string; pageName: Page; hasBadge?: boolean; badgeCount?: number }> = ({ icon, label, pageName, hasBadge, badgeCount }) => {
    const { page, navigateTo } = useAppContext();
    const isActive = page === pageName;
    return (
        <button
            onClick={() => navigateTo(pageName)}
            className={`flex flex-col items-center justify-center gap-1 w-full transition-colors duration-200 relative ${isActive ? 'text-[var(--primary)]' : 'text-gray-400'}`}
        >
            {hasBadge && badgeCount > 0 && (
                 <span className="absolute top-0 right-1/2 translate-x-4 bg-[var(--danger)] text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-bold">
                    {badgeCount}
                </span>
            )}
            {icon}
            <span className="text-xs font-medium">{label}</span>
        </button>
    );
};

const BottomNav: React.FC = () => {
    const { getCartTotal, savedItems, orders } = useAppContext();
    const { itemCount } = getCartTotal();
    const processingOrdersCount = orders.filter(o => o.status === 'ordered' || o.status === 'preparing' || o.status === 'ready').length;

    return (
        <nav className="fixed bottom-0 left-0 right-0 h-16 bg-[var(--white)] shadow-[0_-2px_10px_rgba(0,0,0,0.05)] flex items-center justify-around z-50 max-w-4xl mx-auto">
            <NavItem icon={<Home size={24} />} label="Trang chủ" pageName="home" />
            <NavItem icon={<Search size={24} />} label="Khám phá" pageName="explore" />
            <NavItem icon={<ShoppingCart size={24} />} label="Giỏ hàng" pageName="cart" hasBadge={true} badgeCount={itemCount} />
            <NavItem icon={<Heart size={24} />} label="Đã lưu" pageName="saved" hasBadge={true} badgeCount={savedItems.length} />
            <NavItem icon={<Package size={24} />} label="Đơn hàng" pageName="orders" hasBadge={true} badgeCount={processingOrdersCount} />
        </nav>
    );
};

export default BottomNav;
