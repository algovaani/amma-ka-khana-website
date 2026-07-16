import React from 'react';

export default function PrivacyPolicy() {
    return (
        <main>
            <section className="page-header">
                <div className="container">
                    <h1>Privacy Policy</h1>
                    <p>Last updated: July 16, 2026</p>
                </div>
            </section>

            <section className="policy-section">
                <div className="container">
                    <div className="policy-content">
                        <h2>1. Introduction</h2>
                        <p>
                            Welcome to Amma Ka Khanna ("we," "our," or "us"). We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, and safeguard your data when you visit our website or use our self-pickup mobile application.
                        </p>

                        <h2>2. Information We Collect</h2>
                        <p>
                            Since our platform operates on a customer self-pickup model, we collect only the essential information needed to prepare and verify your orders:
                        </p>
                        <ul>
                            <li><strong>Personal Details:</strong> Name, email address, and mobile number.</li>
                            <li><strong>Order Information:</strong> The items you select, special instructions for the home cooks, and pickup slot selections.</li>
                            <li><strong>Location Data:</strong> Approximate coordinates to show you nearby active home kitchens. We do not track your location in the background.</li>
                        </ul>

                        <h2>3. How We Use Your Information</h2>
                        <p>
                            We use your personal data solely to facilitate the ordering and pickup process:
                        </p>
                        <ul>
                            <li>To share your order details and name with the respective home cook (Amma) preparing your meal.</li>
                            <li>To send you order status notifications (when the food is being cooked and when it is ready for pickup).</li>
                            <li>To support customer service requests and gather feedback to improve our meals.</li>
                        </ul>

                        <h2>4. Sharing Your Data</h2>
                        <p>
                            We respect your privacy. We do not sell, rent, or trade your personal information with third-party marketing companies. Your data is only shared with the specific home cook you order from so they can identify you when you arrive at their doorstep for pickup.
                        </p>

                        <h2>5. Data Security</h2>
                        <p>
                            We implement appropriate technical and organizational security measures to protect your personal data against unauthorized access, loss, or alteration. All transaction and communication channels are encrypted.
                        </p>

                        <h2>6. Contact Us</h2>
                        <p>
                            If you have questions, comments, or concerns about this Privacy Policy, please reach out to us at:
                        </p>
                        <p style={{ fontWeight: '600' }}>
                            Email: app.ammakakhana@gmail.com
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}
