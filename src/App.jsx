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
        </div>
    );
}
