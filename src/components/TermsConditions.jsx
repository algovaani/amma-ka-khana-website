import React from 'react';

export default function TermsConditions() {
    return (
        <main>
            <section className="page-header">
                <div className="container">
                    <h1>Terms & Conditions</h1>
                    <p>Last updated: July 16, 2026</p>
                </div>
            </section>

            <section className="policy-section">
                <div className="container">
                    <div className="policy-content">
                        <h2>1. Acceptance of Terms</h2>
                        <p>
                            By accessing and using the Amma Ka Khanna website or mobile application, you agree to comply with and be bound by these Terms & Conditions. If you do not agree, please do not use our services.
                        </p>

                        <h2>2. Description of Service</h2>
                        <p>
                            Amma Ka Khanna is a community platform that connects local home cooks ("Ammas") who cook fresh, pure vegetarian meals in their home kitchens with neighborhood customers. 
                        </p>
                        <p style={{ fontWeight: '600', color: 'var(--primary)' }}>
                            ⚠️ CRITICAL: We operate exclusively on a customer self-pickup model. We do not provide home delivery services. Customers are fully responsible for collecting their ordered food directly from the kitchen address shown at checkout.
                        </p>

                        <h2>3. Ordering and Pickups</h2>
                        <ul>
                            <li><strong>Quantities:</strong> Food is prepared in small, limited quantities daily to preserve home purity. Items are subject to availability.</li>
                            <li><strong>Timings:</strong> You must select a pickup slot (Lunch: 12:00 PM - 3:00 PM or Dinner: 7:30 PM - 10:00 PM) when ordering. You must pick up your food within this slot.</li>
                            <li><strong>Preparation:</strong> The home cook will start preparing the food fresh. Please check the app status to see when it is ready before heading out.</li>
                        </ul>

                        <h2>4. Quality and Hygiene</h2>
                        <p>
                            Our home cooks prepare food under clean, hygienic household environments, using standard domestic cooking materials. While we perform baseline community checks on kitchen hygiene, customers acknowledge that food is cooked in independent residential kitchens and not commercial restaurants.
                        </p>

                        <h2>5. Termination of Access</h2>
                        <p>
                            We reserve the right to suspend or block user accounts that repeatedly fail to pick up their confirmed orders, behave inappropriately at kitchen pickup locations, or violate any terms of this agreement.
                        </p>

                        <h2>6. Governing Law</h2>
                        <p>
                            These terms shall be governed by and construed in accordance with the local consumer protection laws and regulations. For any disputes or suggestions, please contact us at app.ammakakhana@gmail.com.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}
