import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Meal from './components/Meal';
import About from './components/About';
import Contact from './components/Contact';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsConditions from './components/TermsConditions';
import RefundPolicy from './components/RefundPolicy';

export default function App() {
    const [view, setView] = useState('home');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [view]);

    const renderMainView = () => {
        switch (view) {
            case 'home':
                return <Home setView={setView} />;
            case 'menu':
                return <Meal />;
            case 'about':
                return <About />;
            case 'contact':
                return <Contact />;
            case 'privacy':
                return <PrivacyPolicy />;
            case 'terms':
                return <TermsConditions />;
            case 'refund':
                return <RefundPolicy />;
            default:
                return <Home setView={setView} />;
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            {/* Header navbar */}
            <Navbar view={view} setView={setView} />

            {/* Main content viewport */}
            <div style={{ flexGrow: 1 }}>
                {renderMainView()}
            </div>

            {/* Footer */}
            <footer className="main-footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-section">
                            <div className="footer-logo">
                                <img src="/logo.jpg" alt="Amma Ka Khanna Logo" className="logo-image" style={{ height: '40px', width: '40px', border: '1.5px solid var(--secondary)' }} />
                                <span className="footer-logo-text">Amma Ka Khanna</span>
                            </div>
                            <p style={{ marginTop: '15px' }}>A community-driven initiative bringing healthy, pure, homestyle food from local mothers' kitchens straight to your plates via customer self-pickup.</p>
                        </div>
                        <div className="footer-section">
                            <h3>Quick Links</h3>
                            <ul>
                                <li><span style={{ cursor: 'pointer' }} onClick={() => setView('home')}>Home</span></li>
                                <li><span style={{ cursor: 'pointer' }} onClick={() => setView('menu')}>Meal</span></li>
                                <li><span style={{ cursor: 'pointer' }} onClick={() => setView('about')}>Our Story</span></li>
                                <li><span style={{ cursor: 'pointer' }} onClick={() => setView('contact')}>Contact Us</span></li>
                            </ul>
                        </div>
                        <div className="footer-section">
                            <h3>Policies</h3>
                            <ul>
                                <li><span style={{ cursor: 'pointer' }} onClick={() => setView('privacy')}>Privacy Policy</span></li>
                                <li><span style={{ cursor: 'pointer' }} onClick={() => setView('terms')}>Terms & Conditions</span></li>
                                <li><span style={{ cursor: 'pointer' }} onClick={() => setView('refund')}>Refund Policy</span></li>
                            </ul>
                        </div>
                        <div className="footer-section">
                            <h3>Pickup Timings</h3>
                            <p style={{ color: 'var(--gray-dark)', marginBottom: '8px' }}><strong>Lunch:</strong> 12:00 PM - 3:00 PM</p>
                            <p style={{ color: 'var(--gray-dark)', marginBottom: '15px' }}><strong>Dinner:</strong> 7:30 PM - 10:00 PM</p>
                            <div className="social-links">
                                <a href="https://www.facebook.com/profile.php?id=61591907310839" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                                    <svg fill="currentColor" viewBox="0 0 24 24" width="18" height="18"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                                </a>
                                <a href="https://www.instagram.com/ammakakhana/" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                                    <svg fill="currentColor" viewBox="0 0 24 24" width="18" height="18"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                                </a>
                                <a href="https://www.youtube.com/@AmmaKaKhana-Meal" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                                    <svg fill="currentColor" viewBox="0 0 24 24" width="18" height="18"><path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.519 0-9.388.508a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.869.508 9.388.508 9.388.508s7.519 0 9.388-.508a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; 2026 Amma Ka Khanna. Made with ❤️ for delicious home food. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
