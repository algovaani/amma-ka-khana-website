import React from 'react';

export default function About() {
    return (
        <main>
            <section className="section-padding" style={{ paddingTop: '50px' }}>
                <div className="container">
                    <div className="section-header" style={{ marginBottom: '50px' }}>
                        <h1 className="section-title" style={{ fontSize: '2.5rem' }}>The Story Behind Amma's Kitchen</h1>
                        <p className="section-subtitle">Bringing pure taste, health, and a mother's affection to the community.</p>
                    </div>

                    <div className="about-grid">
                        <div className="about-image">
                            <div className="about-image-emoji">👩‍🍳</div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>Cooked by Amma (Mrs. Savitri Devi)</h3>
                            <p style={{ color: 'var(--dark-light)', fontSize: '0.9rem' }}>Cooking with over 35 years of family experience.</p>
                        </div>
                        <div className="about-content">
                            <p className="story-lead">"Ghar Ka Khana Sabse Achha" — We believe that nothing compares to the comfort of home food.</p>
                            
                            <p className="story-text">
                                Amma Ka Khanna started during a conversation when Amma noticed that many young working professionals, students, and senior citizens in our apartment complex were relying on heavy restaurant food daily. They missed the light, nourishing taste of a home-cooked meal.
                            </p>
                            
                            <p className="story-text">
                                So, she opened her home kitchen to cook a limited number of meals every afternoon and evening. We make food exactly how it is prepared for family: using fresh vegetables sourced daily, pure cold-pressed oils, hand-ground spices, and absolutely zero MSG, food colorings, or artificial preservatives.
                            </p>

                            <h3 style={{ fontSize: '1.3rem', margin: '25px 0 10px 0' }}>Why Customer Self-Pickup?</h3>
                            <p className="story-text">
                                By asking customers to pick up their food directly from our home kitchen, we eliminate expensive commission fees charged by food delivery apps. This saves you 40-50% on every order! Most importantly, self-pickup ensures that your food goes from our hot tawa directly into your hands, fresh and piping hot.
                            </p>

                            <div className="hygiene-badge-list">
                                <span className="hygiene-badge">🟢 100% Pure Vegetarian Options</span>
                                <span className="hygiene-badge">🌾 Whole Wheat (No Maida)</span>
                                <span className="hygiene-badge">🧼 Sanitized Home Kitchen</span>
                                <span className="hygiene-badge">🥣 Pure Ghee Tempered Dal</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
