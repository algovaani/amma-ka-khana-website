import React from 'react';
import { MENU_ITEMS } from '../MenuData';

export default function Home({ setView }) {
    const featuredDishes = MENU_ITEMS.slice(0, 3);

    return (
        <main>
            {/* Hero Section */}
            <section className="hero">
                <div class="container">
                    <div class="hero-grid">
                        <div class="hero-content">
                            <div class="badge-tag">
                                <span>❤️</span> 100% Hygienic & Homemade Food
                            </div>
                            <h1 class="hero-title">Ghar Ka Swad, <br/><span>Amma Ke Hath Se</span></h1>
                            <p class="hero-subtitle">
                                Experience the purity and love of home-cooked meals. No chemical preservatives, no heavy oils—just fresh, delicious food made in a warm home kitchen. Order now and pick it up hot from our doorstep.
                            </p>
                            <div class="hero-buttons">
                                <button onClick={() => setView('menu')} class="btn btn-primary">Browse Today's Menu 🍽️</button>
                                <button onClick={() => setView('kitchen')} class="btn btn-secondary">View Kitchen Dashboard 👩‍🍳</button>
                            </div>
                        </div>
                        <div class="hero-image-wrapper">
                            <div class="hero-circle-bg"></div>
                            <div class="hero-img-card" style={{ transform: 'rotate(2deg)', padding: '0', overflow: 'hidden' }}>
                                <img src="/images/dal_tadka.jpg" alt="Fresh Dal Tadka" style={{ width: '100%', height: '240px', objectFit: 'cover' }} />
                                <div class="hero-food-caption" style={{ padding: '15px' }}>Fresh Dal Tadka & Jeera Rice</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section class="section-padding" style={{ backgroundColor: 'var(--bg-white)' }}>
                <div class="container">
                    <div class="section-header">
                        <h2 class="section-title">How Amma Ka Khanna Works</h2>
                        <p class="section-subtitle">A simple, direct, and zero-fee approach to eating healthy homemade food daily.</p>
                    </div>
                    <div class="features-grid">
                        <div class="feature-card">
                            <div class="feature-icon">👩‍🍳</div>
                            <h3>1. Amma Cooks Fresh</h3>
                            <p>Every morning, Amma sources fresh vegetables and cooks homestyle food in her kitchen with minimal oil and spices.</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">📱</div>
                            <h3>2. Order via Website</h3>
                            <p>Browse today's menu, select your favorite dishes, specify your self-pickup time, and place your order instantly.</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">🚶</div>
                            <h3>3. Customer Self-Pickup</h3>
                            <p>Skip delivery charges! Walk or drive down to Amma's house at your selected time and receive your piping-hot home food.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Specialties Section */}
            <section class="section-padding">
                <div class="container">
                    <div class="section-header">
                        <h2 class="section-title">Today's Specialties</h2>
                        <p class="section-subtitle">A preview of what Amma is cooking today. Clean, light, and delicious.</p>
                    </div>
                    <div class="menu-grid">
                        {featuredDishes.map(item => (
                            <div key={item.id} class="food-card">
                                <div class="food-image-placeholder" style={{ backgroundColor: 'var(--gray-light)', height: '200px' }}>
                                    <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    <span class={item.category === 'veg' ? 'badge-veg' : 'badge-nonveg'}>
                                        {item.category === 'veg' ? '🟢 VEG' : '🔴 NON-VEG'}
                                    </span>
                                </div>
                                <div class="food-details">
                                    <h3 class="food-name">{item.name}</h3>
                                    <p class="food-desc">{item.desc}</p>
                                    <div class="food-footer">
                                        <span class="food-price">₹{item.price}</span>
                                        <button onClick={() => setView('menu')} class="btn btn-primary btn-sm">Order Now</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '50px' }}>
                        <button onClick={() => setView('menu')} class="btn btn-outline">View Full Menu & Prices</button>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section class="section-padding" style={{ backgroundColor: 'var(--bg-white)' }}>
                <div class="container">
                    <div class="section-header">
                        <h2 class="section-title">Loved by the Neighborhood</h2>
                        <p class="section-subtitle">Here is what our regular self-pickup customers have to say about our meals.</p>
                    </div>
                    <div class="features-grid">
                        <div class="feature-card" style={{ textAlign: 'left', padding: '30px' }}>
                            <div style={{ color: 'var(--secondary)', fontSize: '1.2rem', marginBottom: '10px' }}>⭐⭐⭐⭐⭐</div>
                            <p style={{ fontStyle: 'italic', color: 'var(--dark-light)', marginBottom: '15px' }}>"Since I started ordering from Amma Ka Khanna, my stomach issues have completely stopped. It feels exactly like my mother's cooking in Delhi. And the pickup is so easy since her kitchen is just 5 minutes away!"</p>
                            <h4 style={{ fontSize: '1rem' }}>- Rohan Sharma (Software Engineer)</h4>
                        </div>
                        <div class="feature-card" style={{ textAlign: 'left', padding: '30px' }}>
                            <div style={{ color: 'var(--secondary)', fontSize: '1.2rem', marginBottom: '10px' }}>⭐⭐⭐⭐⭐</div>
                            <p style={{ fontStyle: 'italic', color: 'var(--dark-light)', marginBottom: '15px' }}>"Her Phulkas are so soft and puff up beautifully even after reaching home. Amma's Dal Tadka has that simple ghee aroma that you can never get in commercial restaurants. Pure hygiene!"</p>
                            <h4 style={{ fontSize: '1rem' }}>- Sneha Patel (College Student)</h4>
                        </div>
                        <div class="feature-card" style={{ textAlign: 'left', padding: '30px' }}>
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
