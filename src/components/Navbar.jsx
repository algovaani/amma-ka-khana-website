import React, { useState } from 'react';

export default function Navbar({ view, setView, cart, onCartOpen }) {
    const [mobileOpen, setMobileOpen] = useState(false);

    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

    const handleNavClick = (targetView) => {
        setView(targetView);
        setMobileOpen(false);
    };

    return (
        <header className="main-header">
            <div className="container">
                <nav className="nav-wrapper">
                    <div className="logo">
                        <span style={{ cursor: 'pointer' }} onClick={() => handleNavClick('home')} className="logo-link">
                            <img src="/logo.jpg" alt="Amma Ka Khanna Logo" className="logo-image" />
                            <div>
                                <span className="logo-text">Amma Ka Khanna</span>
                                <span className="logo-sub">Ghar Se, Ghar Tak</span>
                            </div>
                        </span>
                    </div>

                    <ul className={`nav-menu ${mobileOpen ? 'open' : ''}`}>
                        <li>
                            <span 
                                className={`nav-link ${view === 'home' ? 'active' : ''}`}
                                onClick={() => handleNavClick('home')}
                            >
                                Home
                            </span>
                        </li>
                        <li>
                            <span 
                                className={`nav-link ${view === 'menu' ? 'active' : ''}`}
                                onClick={() => handleNavClick('menu')}
                            >
                                Today's Menu
                            </span>
                        </li>
                        <li>
                            <span 
                                className={`nav-link ${view === 'about' ? 'active' : ''}`}
                                onClick={() => handleNavClick('about')}
                            >
                                Our Story
                            </span>
                        </li>
                        <li>
                            <span 
                                className={`nav-link ${view === 'contact' ? 'active' : ''}`}
                                onClick={() => handleNavClick('contact')}
                            >
                                Pickup Location
                            </span>
                        </li>
                        <li>
                            <span 
                                className="nav-link" 
                                style={{ 
                                    color: 'var(--primary)', 
                                    fontWeight: 700, 
                                    border: '1.5px dashed var(--primary)', 
                                    padding: '5px 14px', 
                                    borderRadius: '8px',
                                    display: 'inline-block'
                                }}
                                onClick={() => handleNavClick('kitchen')}
                            >
                                Amma's Kitchen Panel 👩‍🍳
                            </span>
                        </li>
                        <li>
                            <button 
                                className="nav-cart-btn" 
                                onClick={onCartOpen}
                                aria-label="Open shopping cart"
                            >
                                🛒 {totalQty > 0 && <span className="cart-count">{totalQty}</span>}
                            </button>
                        </li>
                    </ul>

                    <div 
                        className={`nav-toggle ${mobileOpen ? 'open' : ''}`}
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle mobile menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </nav>
            </div>
        </header>
    );
}
