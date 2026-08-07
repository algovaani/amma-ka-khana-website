import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Meal from './components/Meal';
import About from './components/About';
import Contact from './components/Contact';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsConditions from './components/TermsConditions';
import RefundPolicy from './components/RefundPolicy';
import RegistrationSteps from './components/RegistrationSteps';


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
            case 'registration':
                return <RegistrationSteps />;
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
                                <img src="/logo.jpg" alt="GHAR SWAAD Logo" className="logo-image" style={{ height: '40px', width: '40px', border: '1.5px solid var(--secondary)' }} />
                                <span className="footer-logo-text">GHAR SWAAD</span>
                            </div>
                            <p style={{ marginTop: '15px' }}>A community-driven initiative bringing healthy, pure, homestyle food from local mothers' kitchens straight to your plates via customer self-pickup.</p>
                            <div className="footer-app-downloads" style={{ marginTop: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                                <a href="/apk/gharswaad.apk" download="gharswaad.apk" className="footer-app-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(255,255,255,0.06)', padding: '8px 12px', borderRadius: '8px', fontSize: '0.85rem', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--gray-light)', transition: 'var(--transition)' }}>
                                    <svg fill="currentColor" viewBox="0 0 24 24" width="16" height="16" style={{ flexShrink: 0 }}><path d="M17.523 15.3l1.816 3.146a.5.5 0 01-.176.682l-.482.279a.5.5 0 01-.683-.177L16.16 16.05a11.954 11.954 0 01-8.319 0l-1.82 3.179a.5.5 0 01-.682.177l-.482-.278a.5.5 0 01-.177-.683L6.48 15.3A10.957 10.957 0 012 5.923H22a10.957 10.957 0 01-4.477 9.377zM7.5 10a1 1 0 100-2 1 1 0 000 2zm9 0a1 1 0 100-2 1 1 0 000 2z"/></svg>
                                    Android App
                                </a>
                                <a href="#" onClick={(e) => { e.preventDefault(); alert("iOS App is coming soon to the App Store!"); }} className="footer-app-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(255,255,255,0.06)', padding: '8px 12px', borderRadius: '8px', fontSize: '0.85rem', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--gray-light)', transition: 'var(--transition)' }}>
                                    <svg fill="currentColor" viewBox="0 0 24 24" width="16" height="16" style={{ flexShrink: 0 }}><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.12.09 2.27-.58 2.95-1.39z"/></svg>
                                    iOS App
                                </a>
                            </div>
                        </div>
                        <div className="footer-section">
                            <h3>Quick Links</h3>
                            <ul>
                                <li><span style={{ cursor: 'pointer' }} onClick={() => setView('home')}>Home</span></li>
                                <li><span style={{ cursor: 'pointer' }} onClick={() => setView('menu')}>Meal</span></li>
                                <li><span style={{ cursor: 'pointer' }} onClick={() => setView('registration')}>How to Register</span></li>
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
                            <p style={{ color: 'var(--gray-dark)', marginBottom: '8px' }}><strong>Lunch:</strong> 07:00 AM - 10:30 AM</p>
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
                        <p>&copy; 2026 Ghar Swaad. Made with ❤️ by Ghar Swaad for delicious home food. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
