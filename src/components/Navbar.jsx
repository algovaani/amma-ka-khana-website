import React, { useState } from 'react';

export default function Navbar({ view, setView }) {
    const [mobileOpen, setMobileOpen] = useState(false);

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
                            <img src="/logo.jpg" alt="Amma Ka Khana Logo" className="logo-image" />
                            <div>
                                <span className="logo-text">Amma Ka Khana</span>
                                <span className="logo-sub">Ghar Jaisa Swaad</span>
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
                                Meal
                            </span>
                        </li>
                        <li>
                            <span 
                                className={`nav-link ${view === 'registration' ? 'active' : ''}`}
                                onClick={() => handleNavClick('registration')}
                            >
                                How to Register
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
                                Contact Us
                            </span>
                        </li>
                        <li>
                            <a 
                                href="/apk/AmmaKaKhana.apk" 
                                className="nav-link"
                                download="AmmaKaKhana.apk"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                            >
                                User App 📱
                            </a>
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
