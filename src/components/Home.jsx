import React, { useState } from 'react';
import { MEAL_ITEMS } from '../MealData';

export default function Home({ setView }) {
    const featuredDishes = MEAL_ITEMS.slice(0, 3);
    const [stepTab, setStepTab] = useState('customer');

    return (
        <main>
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-grid">
                        <div className="hero-content">
                            <div className="badge-tag">
                                <span>🟢</span> 100% Pure Veg & Homemade Food
                            </div>
                            <h1 className="hero-title">Ghar Ka Swad, <br/><span>Amma Ke Hath Se</span></h1>
                            <p className="hero-subtitle">
                                Experience the purity and love of home-cooked meals. No chemical preservatives, no heavy oils—just fresh, delicious food made in a warm home kitchen. Order now and pick it up hot from our doorstep.
                            </p>
                            <div className="hero-buttons">
                                <button onClick={() => setView('menu')} className="btn btn-primary">Browse Meals 🍽️</button>
                                <button onClick={() => setView('about')} className="btn btn-secondary">Read Our Story 📖</button>
                            </div>
                        </div>
                        <div className="hero-image-wrapper">
                            <div className="hero-circle-bg"></div>
                            <div className="hero-img-card" style={{ transform: 'rotate(2deg)', padding: '0', overflow: 'hidden' }}>
                                <img src="/images/special_veg_thali.jpg" alt="Homemade Special Veg Thali" style={{ width: '100%', height: '240px', objectFit: 'cover' }} />
                                <div className="hero-food-caption" style={{ padding: '15px' }}>Homemade Special Veg Thali</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="section-padding" style={{ backgroundColor: 'var(--bg-white)' }}>
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">How Amma Ka Khana Works</h2>
                        <p className="section-subtitle">A simple, direct, and zero-fee approach to eating healthy homemade food daily.</p>
                    </div>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">👩‍🍳</div>
                            <h3>1. Ammas Cook Fresh</h3>
                            <p>Independent home cooks (Ammas) source fresh vegetables and prepare homestyle food daily in their own kitchens.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">📱</div>
                            <h3>2. Browse Nearby Kitchens</h3>
                            <p>Browse our active daily meals, check which local home kitchen is cooking your dish, and order directly.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🚶</div>
                            <h3>3. Customer Self-Pickup</h3>
                            <p>Skip delivery charges! Walk or drive down to the respective Amma's house to collect your piping-hot home food.</p>
                        </div>
                    </div>
                </div>
            </section>


            {/* Registration Steps Gallery */}
            <section className="section-padding" style={{ backgroundColor: 'var(--bg-cream)', borderTop: '1px solid rgba(43, 45, 66, 0.05)', borderBottom: '1px solid rgba(43, 45, 66, 0.05)' }}>
                <div className="container">
                    <div className="section-header" style={{ marginBottom: '40px' }}>
                        <h2 className="section-title">Registration Steps Gallery</h2>
                        <p className="section-subtitle">Get started in just a few simple steps. Select your registration type below to see how it works.</p>
                    </div>

                    {/* Step Tabs */}
                    <div className="steps-tabs" style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '40px', flexWrap: 'wrap' }}>
                        <button 
                            className={`btn ${stepTab === 'customer' ? 'btn-primary' : 'btn-outline'}`}
                            onClick={() => setStepTab('customer')}
                            style={{ minWidth: '220px' }}
                        >
                            📱 Customer Registration
                        </button>
                        <button 
                            className={`btn ${stepTab === 'cook' ? 'btn-primary' : 'btn-outline'}`}
                            onClick={() => setStepTab('cook')}
                            style={{ minWidth: '220px' }}
                        >
                            👩‍🍳 Partner Cook (Amma)
                        </button>
                    </div>

                    {/* Steps Gallery Grid */}
                    {stepTab === 'customer' ? (
                        <div className="steps-grid">
                            <div className="step-card">
                                <div className="step-badge">Step 01</div>
                                <div className="step-image-box">
                                    <img src="/images/reg_customer_1.jpg" alt="Download App" className="step-image" />
                                </div>
                                <div className="step-info">
                                    <h3>Download the App</h3>
                                    <p>Download our secure Android APK from our website and install it on your smartphone.</p>
                                </div>
                            </div>
                            <div className="step-card">
                                <div className="step-badge">Step 02</div>
                                <div className="step-image-box">
                                    <img src="/images/reg_customer_2.jpg" alt="OTP Verification" className="step-image" />
                                </div>
                                <div className="step-info">
                                    <h3>Quick OTP Sign In</h3>
                                    <p>Enter your mobile number to receive a secure one-time passcode for instant account setup.</p>
                                </div>
                            </div>
                            <div className="step-card">
                                <div className="step-badge">Step 03</div>
                                <div className="step-image-box">
                                    <img src="/images/reg_customer_3.jpg" alt="Find Kitchen" className="step-image" />
                                </div>
                                <div className="step-info">
                                    <h3>Locate Nearby Kitchens</h3>
                                    <p>Set your location block to search active home-kitchens preparing meals in your neighborhood.</p>
                                </div>
                            </div>
                            <div className="step-card">
                                <div className="step-badge">Step 04</div>
                                <div className="step-image-box">
                                    <img src="/images/reg_customer_4.jpg" alt="Order Meal" className="step-image" />
                                </div>
                                <div className="step-info">
                                    <h3>Enjoy Homestyle Meals</h3>
                                    <p>Select your favorite traditional veg thalis, order directly, and pick up hot from Amma's doorstep!</p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="steps-grid">
                            <div className="step-card">
                                <div className="step-badge">Step 01</div>
                                <div className="step-image-box">
                                    <img src="/images/reg_cook_1.jpg" alt="Apply Online" className="step-image" />
                                </div>
                                <div className="step-info">
                                    <h3>Submit Application</h3>
                                    <p>Fill out the basic details on our registration page or contact us to apply as a home cook partner.</p>
                                </div>
                            </div>
                            <div className="step-card">
                                <div className="step-badge">Step 02</div>
                                <div className="step-image-box">
                                    <img src="/images/reg_cook_2.jpg" alt="Hygiene Audit" className="step-image" />
                                </div>
                                <div className="step-info">
                                    <h3>Kitchen Hygiene Audit</h3>
                                    <p>Our verification team schedules a quick visit to inspect safety, cleanliness, and food quality standards.</p>
                                </div>
                            </div>
                            <div className="step-card">
                                <div className="step-badge">Step 03</div>
                                <div className="step-image-box">
                                    <img src="/images/reg_cook_3.jpg" alt="Upload Menu" className="step-image" />
                                </div>
                                <div className="step-info">
                                    <h3>Upload Your Menu</h3>
                                    <p>Configure your signature dishes, select pricing, and set cooking slots (lunch/dinner schedules).</p>
                                </div>
                            </div>
                            <div className="step-card">
                                <div className="step-badge">Step 04</div>
                                <div className="step-image-box">
                                    <img src="/images/reg_cook_4.jpg" alt="Start Earning" className="step-image" />
                                </div>
                                <div className="step-info">
                                    <h3>Serve & Earn</h3>
                                    <p>Accept nearby orders, cook fresh meals in your home kitchen, and hand them over to pickup customers!</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Specialties Section */}
            <section className="section-padding" style={{ backgroundColor: 'var(--bg-white)' }}>
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Today's Specialties</h2>
                        <p className="section-subtitle">A preview of what our home cooks are preparing today. Clean, light, and delicious.</p>
                    </div>
                    <div className="menu-grid">
                        {featuredDishes.map(item => (
                            <div key={item.id} className="food-card">
                                <div className="food-image-placeholder" style={{ backgroundColor: 'var(--gray-light)', height: '200px' }}>
                                    <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div className="food-details">
                                    <h3 className="food-name">{item.name}</h3>
                                    <p className="food-desc">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '50px' }}>
                        <button onClick={() => setView('menu')} className="btn btn-outline">View Full Meals & Locations</button>
                    </div>
                </div>
            </section>


            {/* App Download Banner */}
            <section className="app-download-section">
                <div className="container">
                    <div className="app-download-card">
                        <div className="app-download-content">
                            <h2 className="app-download-title">For better experience, download the Amma Ka Khana app now 📱</h2>
                            <p className="app-download-subtitle">Get instant notifications when your meals are prepared, track your pickup orders easily, and browse local home kitchens right from your phone.</p>
                            <div className="app-download-buttons">
                                <a href="/apk/AmmaKaKhana.apk" download="AmmaKaKhana.apk" className="btn btn-app-android">
                                    <span>🤖</span> Download Android App
                                </a>
                                <a href="#" onClick={(e) => { e.preventDefault(); alert("iOS App is coming soon to the App Store!"); }} className="btn btn-app-ios">
                                    <span>🍎</span> Download iOS App
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section-padding" style={{ backgroundColor: 'var(--bg-white)' }}>
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Loved by the Neighborhood</h2>
                        <p className="section-subtitle">Here is what our regular self-pickup customers have to say about our meals.</p>
                    </div>
                    <div className="features-grid">
                        <div className="feature-card" style={{ textAlign: 'left', padding: '30px' }}>
                            <div style={{ color: 'var(--secondary)', fontSize: '1.2rem', marginBottom: '10px' }}>⭐⭐⭐⭐⭐</div>
                            <p style={{ fontStyle: 'italic', color: 'var(--dark-light)', marginBottom: '15px' }}>"Since I started ordering from Amma Ka Khana, my stomach issues have completely stopped. It feels exactly like my mother's cooking in Delhi. And the pickup is so easy since her kitchen is just 5 minutes away!"</p>
                            <h4 style={{ fontSize: '1rem' }}>- Rohan Sharma (Software Engineer)</h4>
                        </div>
                        <div className="feature-card" style={{ textAlign: 'left', padding: '30px' }}>
                            <div style={{ color: 'var(--secondary)', fontSize: '1.2rem', marginBottom: '10px' }}>⭐⭐⭐⭐⭐</div>
                            <p style={{ fontStyle: 'italic', color: 'var(--dark-light)', marginBottom: '15px' }}>"Her Phulkas are so soft and puff up beautifully even after reaching home. Amma's Dal Tadka has that simple ghee aroma that you can never get in commercial restaurants. Pure hygiene!"</p>
                            <h4 style={{ fontSize: '1rem' }}>- Sneha Patel (College Student)</h4>
                        </div>
                        <div className="feature-card" style={{ textAlign: 'left', padding: '30px' }}>
                            <div style={{ color: 'var(--secondary)', fontSize: '1.2rem', marginBottom: '10px' }}>⭐⭐⭐⭐⭐</div>
                            <p style={{ fontStyle: 'italic', color: 'var(--dark-light)', marginBottom: '15px' }}>"The pickup model is excellent because the food stays hot, and I don't pay 50 Rupees extra for delivery apps. The tracking shows exactly when food is ready. Highly recommended!"</p>
                            <h4 style={{ fontSize: '1rem' }}>- Uncle Verma (Retired Banker)</h4>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
