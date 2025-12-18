
import React from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import OrdersListPage from './pages/OrdersListPage';
import BottomNav from './components/BottomNav';
import ExplorePage from './pages/ExplorePage';
import SavedPage from './pages/SavedPage';
import CategoryDetailPage from './pages/CategoryDetailPage';

const PageRenderer: React.FC = () => {
    const { page } = useAppContext();

    switch (page) {
        case 'home':
            return <HomePage />;
        case 'explore':
            return <ExplorePage />;
        case 'cart':
            return <CartPage />;
        case 'saved':
            return <SavedPage />;
        case 'orders':
            return <OrdersListPage />;
        case 'productDetail':
            return <ProductDetailPage />;
        case 'categoryDetail':
             return <CategoryDetailPage />;
        case 'checkout':
            return <CheckoutPage />;
        case 'orderSuccess':
            return <OrderSuccessPage />;
        case 'orderTracking':
            return <OrderTrackingPage />;
        default:
            return <HomePage />;
    }
};

const App: React.FC = () => {
    return (
        <AppProvider>
            <div className="bg-[var(--light)] min-h-screen font-sans">
                <main className="pb-20 max-w-4xl mx-auto bg-[var(--white)] shadow-lg">
                    <PageRenderer />
                </main>
                <BottomNav />
            </div>
        </AppProvider>
    );
};

export default App;
