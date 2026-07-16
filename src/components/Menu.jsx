import React, { useState } from 'react';
import { MENU_ITEMS } from '../MenuData';

export default function Menu({ cart, onAddToCart, onAdjustQty }) {
    const [activeFilter, setActiveFilter] = useState('all');

    const filteredItems = activeFilter === 'all'
        ? MENU_ITEMS
        : MENU_ITEMS.filter(item => item.category === activeFilter);

    const getItemQuantityInCart = (itemId) => {
        const item = cart.find(ci => ci.id === itemId);
        return item ? item.qty : 0;
    };

    return (
        <main>
            <section class="section-padding" style={{ paddingTop: '50px' }}>
                <div class="container">
                    <div class="section-header" style={{ marginBottom: '30px' }}>
                        <h1 class="section-title" style={{ fontSize: '2.5rem' }}>Today's Homestyle Menu</h1>
                        <p class="section-subtitle">Cooked fresh daily in limited quantities to maintain home purity. Select dishes and check out.</p>
                    </div>

                    {/* Filter Tabs */}
                    <div class="category-filter">
                        <button 
                            class={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
                            onClick={() => setActiveFilter('all')}
                        >
                            🔍 All Dishes
                        </button>
                        <button 
                            class={`filter-btn ${activeFilter === 'veg' ? 'active' : ''}`}
                            onClick={() => setActiveFilter('veg')}
                        >
                            🟢 Pure Veg
                        </button>
                        <button 
                            class={`filter-btn ${activeFilter === 'nonveg' ? 'active' : ''}`}
                            onClick={() => setActiveFilter('nonveg')}
                        >
                            🔴 Non-Veg Specialties
                        </button>
                    </div>

                    {/* Dishes Grid */}
                    <div class="menu-grid">
                        {filteredItems.length === 0 ? (
                            <div class="kitchen-empty-msg">No dishes found in this category.</div>
                        ) : (
                            filteredItems.map(item => {
                                const qty = getItemQuantityInCart(item.id);
                                return (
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
                                                {qty > 0 ? (
                                                    <div class="cart-item-qty" style={{ marginTop: 0 }}>
                                                        <button class="qty-btn" onClick={() => onAdjustQty(item.id, -1)}>-</button>
                                                        <span style={{ fontWeight: 600, minWidth: '20px', textAlign: 'center' }}>{qty}</span>
                                                        <button class="qty-btn" onClick={() => onAdjustQty(item.id, 1)}>+</button>
                                                    </div>
                                                ) : (
                                                    <button class="btn btn-primary btn-sm" onClick={() => onAddToCart(item.id)}>
                                                        Add to Cart
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
}
