import React, { useState } from 'react';

export default function RegistrationSteps() {
    const [stepTab, setStepTab] = useState('customer');

    return (
        <main>
            <section className="page-header">
                <div className="container">
                    <h1>How to Register</h1>
                    <p>Get started with Amma Ka Khana in just a few simple steps</p>
                </div>
            </section>

            <section className="section-padding" style={{ backgroundColor: 'var(--bg-cream)' }}>
                <div className="container">
                    {/* Step Tabs */}
                    <div className="steps-tabs" style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '50px', flexWrap: 'wrap' }}>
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
        </main>
    );
}
