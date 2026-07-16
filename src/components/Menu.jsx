import React from 'react';
import { MENU_ITEMS } from '../MenuData';

export default function Menu() {
    return (
        <main>
            <section className="section-padding" style={{ paddingTop: '50px' }}>
                <div className="container">
                    <div className="section-header" style={{ marginBottom: '30px' }}>
                        <h1 className="section-title" style={{ fontSize: '2.5rem' }}>Today's Homestyle Menu</h1>
                        <p className="section-subtitle">Cooked fresh daily in limited quantities to maintain home purity. Check nearby pickup kitchen details for each dish.</p>
                    </div>

                    {/* Dishes Grid */}
                    <div className="menu-grid">
                        {MENU_ITEMS.length === 0 ? (
                            <div className="kitchen-empty-msg">No dishes found in the menu.</div>
                        ) : (
                            MENU_ITEMS.map(item => (
                                <div key={item.id} className="food-card">
                                    <div className="food-image-placeholder" style={{ backgroundColor: 'var(--gray-light)', height: '200px' }}>
                                        <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    </div>
                                    <div className="food-details">
                                        <h3 className="food-name">{item.name}</h3>
                                        <p className="food-desc">{item.desc}</p>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
}
