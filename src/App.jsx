import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Menu from './components/Menu';
import About from './components/About';
import Contact from './components/Contact';
import Kitchen from './components/Kitchen';
import Cart from './components/Cart';
import Tracker from './components/Tracker';
import { MENU_ITEMS } from './MenuData';

export default function App() {
    const [view, setView] = useState('home');
    const [cart, setCart] = useState([]);
    const [orders, setOrders] = useState([]);
    const [activeOrder, setActiveOrder] = useState(null);
    const [cartOpen, setCartOpen] = useState(false);

    // 1. Initial State Load
    useEffect(() => {
        // Load cart
        const savedCart = localStorage.getItem('akk_cart');
        if (savedCart) {
            try { setCart(JSON.parse(savedCart)); } catch (e) { setCart([]); }
        }

        // Load orders
        const savedOrders = localStorage.getItem('ammaka_khanna_orders');
        if (savedOrders) {
            try { setOrders(JSON.parse(savedOrders)); } catch (e) { setOrders([]); }
        }

        // Check active order tracker
        const activeId = localStorage.getItem('akk_active_order_id');
        if (activeId && savedOrders) {
            try {
                const parsedOrders = JSON.parse(savedOrders);
                const found = parsedOrders.find(o => o.id === activeId);
                if (found) setActiveOrder(found);
            } catch (e) {
                console.error(e);
            }
        }
    }, []);

    // 2. Synchronize activeOrder state with localStorage changes (Interval + Event)
    useEffect(() => {
        const syncState = () => {
            const savedOrders = localStorage.getItem('ammaka_khanna_orders');
            const activeId = localStorage.getItem('akk_active_order_id');
            if (savedOrders) {
                try {
                    const parsedOrders = JSON.parse(savedOrders);
                    setOrders(parsedOrders);
                    if (activeId) {
                        const found = parsedOrders.find(o => o.id === activeId);
                        if (found) {
                            setActiveOrder(found);
                        } else {
                            setActiveOrder(null);
                        }
                    } else {
                        setActiveOrder(null);
                    }
                } catch (e) {
                    console.error(e);
                }
            } else {
                setOrders([]);
                setActiveOrder(null);
            }
        };

        const interval = setInterval(syncState, 2000);
        window.addEventListener('storage', syncState);

        return () => {
            clearInterval(interval);
            window.removeEventListener('storage', syncState);
        };
    }, []);

    // Cart modification handlers
    const handleAddToCart = (itemId) => {
        const item = MENU_ITEMS.find(i => i.id === itemId);
        if (!item) return;

        let nextCart;
        const existing = cart.find(ci => ci.id === itemId);
        if (existing) {
            nextCart = cart.map(ci => ci.id === itemId ? { ...ci, qty: ci.qty + 1 } : ci);
        } else {
            nextCart = [...cart, { id: item.id, name: item.name, price: item.price, emoji: item.emoji, image: item.image, qty: 1 }];
        }
        setCart(nextCart);
        localStorage.setItem('akk_cart', JSON.stringify(nextCart));
        setCartOpen(true);
    };

    const handleAdjustQty = (itemId, amount) => {
        const nextCart = cart.map(ci => {
            if (ci.id === itemId) {
                return { ...ci, qty: ci.qty + amount };
            }
            return ci;
        }).filter(ci => ci.qty > 0);

        setCart(nextCart);
        localStorage.setItem('akk_cart', JSON.stringify(nextCart));
    };

    const handleRemoveFromCart = (itemId) => {
        const nextCart = cart.filter(ci => ci.id !== itemId);
        setCart(nextCart);
        localStorage.setItem('akk_cart', JSON.stringify(nextCart));
    };

    const handlePlaceOrder = ({ name, phone, pickupTime }) => {
        const orderId = 'AKK-' + Math.floor(1000 + Math.random() * 9000);
        const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

        const newOrder = {
            id: orderId,
            customerName: name,
            phone: phone,
            pickupTime: pickupTime,
            items: [...cart],
            total: total,
            status: 'Placed',
            timestamp: Date.now()
        };

        const nextOrders = [...orders, newOrder];
        setOrders(nextOrders);
        localStorage.setItem('ammaka_khanna_orders', JSON.stringify(nextOrders));
        
        localStorage.setItem('akk_active_order_id', orderId);
        setActiveOrder(newOrder);

        // Clear cart
        setCart([]);
        localStorage.removeItem('akk_cart');
        setCartOpen(false);
    };

    const handleUpdateStatus = (orderId, newStatus) => {
        let nextOrders;
        if (newStatus === 'Rejected') {
            nextOrders = orders.filter(o => o.id !== orderId);
        } else {
            nextOrders = orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o);
        }
        setOrders(nextOrders);
        localStorage.setItem('ammaka_khanna_orders', JSON.stringify(nextOrders));

        // Sync local active order state immediately
        const activeId = localStorage.getItem('akk_active_order_id');
        if (activeId === orderId) {
            if (newStatus === 'Rejected' || newStatus === 'Completed') {
                localStorage.removeItem('akk_active_order_id');
                setActiveOrder(null);
            } else {
                const found = nextOrders.find(o => o.id === orderId);
                if (found) setActiveOrder(found);
            }
        }
    };

    const handleClearHistory = () => {
        const nextOrders = orders.filter(o => o.status !== 'Completed');
        setOrders(nextOrders);
        localStorage.setItem('ammaka_khanna_orders', JSON.stringify(nextOrders));
    };

    const renderMainView = () => {
        switch (view) {
            case 'home':
                return <Home setView={setView} />;
            case 'menu':
                return <Menu cart={cart} onAddToCart={handleAddToCart} onAdjustQty={handleAdjustQty} />;
            case 'about':
                return <About />;
            case 'contact':
                return <Contact />;
            case 'kitchen':
                return <Kitchen orders={orders} onUpdateStatus={handleUpdateStatus} onClearHistory={handleClearHistory} />;
            default:
                return <Home setView={setView} />;
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            {/* Header navbar - visible everywhere */}
            <Navbar 
                view={view} 
                setView={setView} 
                cart={cart} 
                onCartOpen={() => setCartOpen(true)} 
            />

            {/* Main content viewport */}
            <div style={{ flexGrow: 1 }}>
                {renderMainView()}
            </div>

            {/* Global Drawer Cart */}
            <Cart 
                isOpen={cartOpen} 
                onClose={() => setCartOpen(false)} 
                cart={cart}
                onAdjustQty={handleAdjustQty}
                onRemoveFromCart={handleRemoveFromCart}
                onPlaceOrder={handlePlaceOrder}
            />

            {/* Global Tracker modal popup */}
            {activeOrder && (
                <Tracker 
                    order={activeOrder} 
                    onClose={() => {
                        if (activeOrder.status === 'Completed') {
                            localStorage.removeItem('akk_active_order_id');
                            setActiveOrder(null);
                        } else {
                            setActiveOrder(null); // Temporarily hide, can re-open from menu or storage sync
                        }
                    }} 
                />
            )}

            {/* Footer - Only visible for consumer pages */}
            {view !== 'kitchen' && (
                <footer className="main-footer">
                    <div className="container">
                        <div className="footer-content">
                            <div className="footer-section">
                                <div className="footer-logo">
                                    <img src="/logo.jpg" alt="Amma Ka Khanna Logo" className="logo-image" style={{ height: '40px', width: '40px', border: '1.5px solid var(--secondary)' }} />
                                    <span className="footer-logo-text">Amma Ka Khanna</span>
                                </div>
                                <p style={{ marginTop: '15px' }}>A community-driven initiative bringing healthy, pure, homestyle food from a mother's kitchen straight to your plates via customer pickup.</p>
                            </div>
                            <div className="footer-section">
                                <h3>Quick Links</h3>
                                <ul>
                                    <li><span style={{ cursor: 'pointer' }} onClick={() => setView('home')}>Home</span></li>
                                    <li><span style={{ cursor: 'pointer' }} onClick={() => setView('menu')}>Today's Menu</span></li>
                                    <li><span style={{ cursor: 'pointer' }} onClick={() => setView('about')}>Our Story</span></li>
                                    <li><span style={{ cursor: 'pointer' }} onClick={() => setView('contact')}>Contact & Location</span></li>
                                </ul>
                            </div>
                            <div className="footer-section">
                                <h3>Kitchen Address</h3>
                                <p style={{ color: 'var(--gray-dark)', marginBottom: '10px' }}>📍 House No. 42, Green Avenue Society, Ground Floor, Sector 15, Near City Park</p>
                                <p style={{ color: 'var(--gray-dark)', marginBottom: '5px' }}>📞 Phone: +91 98765 43210</p>
                                <p style={{ color: 'var(--gray-dark)' }}>✉️ Email: kitchen@ammakhanna.local</p>
                            </div>
                            <div className="footer-section">
                                <h3>Pickup Timings</h3>
                                <p style={{ color: 'var(--gray-dark)', marginBottom: '8px' }}><strong>Lunch:</strong> 12:00 PM - 3:00 PM</p>
                                <p style={{ color: 'var(--gray-dark)', marginBottom: '15px' }}><strong>Dinner:</strong> 7:30 PM - 10:00 PM</p>
                                <div className="social-links">
                                    <a href="#" className="social-link" aria-label="Facebook">FB</a>
                                    <a href="#" className="social-link" aria-label="Instagram">IG</a>
                                    <a href="#" className="social-link" aria-label="Twitter">TW</a>
                                </div>
                            </div>
                        </div>
                        <div className="footer-bottom">
                            <p>&copy; 2026 Amma Ka Khanna. Made with ❤️ for delicious home food. All rights reserved.</p>
                        </div>
                    </div>
                </footer>
            )}
        </div>
    );
}
