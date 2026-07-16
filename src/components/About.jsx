import React from 'react';

export default function About() {
    return (
        <main>
            <section class="section-padding" style={{ paddingTop: '50px' }}>
                <div class="container">
                    <div class="section-header" style={{ marginBottom: '50px' }}>
                        <h1 class="section-title" style={{ fontSize: '2.5rem' }}>The Story Behind Amma's Kitchen</h1>
                        <p class="section-subtitle">Bringing pure taste, health, and a mother's affection to the community.</p>
                    </div>

                    <div class="about-grid">
                        <div class="about-image">
                            <div class="about-image-emoji">👩‍🍳</div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>Cooked by Amma (Mrs. Savitri Devi)</h3>
                            <p style={{ color: 'var(--dark-light)', fontSize: '0.9rem' }}>Cooking with over 35 years of family experience.</p>
                        </div>
                        <div class="about-content">
                            <p class="story-lead">"Ghar Ka Khana Sabse Achha" — We believe that nothing compares to the comfort of home food.</p>
                            
                            <p class="story-text">
                                Amma Ka Khanna started during a conversation when Amma noticed that many young working professionals, students, and senior citizens in our apartment complex were relying on heavy restaurant food daily. They missed the light, nourishing taste of a home-cooked meal.
                            </p>
                            
                            <p class="story-text">
                                So, she opened her home kitchen to cook a limited number of meals every afternoon and evening. We make food exactly how it is prepared for family: using fresh vegetables sourced daily, pure cold-pressed oils, hand-ground spices, and absolutely zero MSG, food colorings, or artificial preservatives.
                            </p>

                            <h3 style={{ fontSize: '1.3rem', margin: '25px 0 10px 0' }}>Why Customer Self-Pickup?</h3>
                            <p class="story-text">
                                By asking customers to pick up their food directly from our home kitchen, we eliminate expensive commission fees charged by food delivery apps. This saves you 40-50% on every order! Most importantly, self-pickup ensures that your food goes from our hot tawa directly into your hands, fresh and piping hot.
                            </p>

                            <div class="hygiene-badge-list">
                                <span class="hygiene-badge">🟢 100% Pure Vegetarian Options</span>
                                <span class="hygiene-badge">🌾 Whole Wheat (No Maida)</span>
                                <span class="hygiene-badge">🧼 Sanitized Home Kitchen</span>
                                <span class="hygiene-badge">🥣 Pure Ghee Tempered Dal</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
