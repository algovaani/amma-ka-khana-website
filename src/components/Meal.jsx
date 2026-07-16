import React from 'react';
import { MEAL_ITEMS } from '../MealData';

export default function Meal() {
    return (
        <main>
            <section className="section-padding" style={{ paddingTop: '50px' }}>
                <div className="container">
                    <div className="section-header" style={{ marginBottom: '30px' }}>
                        <h1 className="section-title" style={{ fontSize: '2.5rem' }}>Our Homestyle Meals</h1>
                        <p className="section-subtitle">Cooked fresh daily in limited quantities to maintain home purity. Check nearby pickup kitchen details for each dish.</p>
                    </div>

                    {/* Dishes Grid */}
                    <div className="menu-grid">
                        {MEAL_ITEMS.length === 0 ? (
                            <div className="kitchen-empty-msg">No meals found.</div>
                        ) : (
                            MEAL_ITEMS.map(item => (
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
