import React from 'react';

export default function RefundPolicy() {
    return (
        <main>
            <section className="page-header">
                <div className="container">
                    <h1>Refund & Cancellation Policy</h1>
                    <p>Last updated: July 16, 2026</p>
                </div>
            </section>

            <section className="policy-section">
                <div className="container">
                    <div className="policy-content">
                        <h2>1. Cancellation Policy</h2>
                        <p>
                            Since all dishes on Amma Ka Khanna are prepared fresh to order by independent home cooks, cancellations are restricted:
                        </p>
                        <ul>
                            <li>You can cancel your order and get a full refund within <strong>10 minutes</strong> of placing it.</li>
                            <li>Once the home cook begins preparing your meal, the order cannot be cancelled, and no refund will be issued.</li>
                        </ul>

                        <h2>2. Refund Eligibility</h2>
                        <p>
                            We want you to have a wonderful experience. You are eligible for a full refund or replacement credits under the following circumstances:
                        </p>
                        <ul>
                            <li>The home cook cancels the order due to personal emergency or ingredient unavailability.</li>
                            <li>The food provided differs significantly from the dish described (e.g., incorrect item or missing portions).</li>
                            <li>The food is found to have quality or hygiene issues (requires supporting photo feedback).</li>
                        </ul>

                        <h2>3. Non-Refundable Scenarios</h2>
                        <p>
                            We cannot issue refunds or credits if you:
                        </p>
                        <ul>
                            <li>Fail to pick up the food from the designated kitchen during the selected slot (Lunch: 12:00 PM - 3:00 PM / Dinner: 7:30 PM - 10:00 PM).</li>
                            <li>Provide an incorrect pickup location or make an error in order selection.</li>
                        </ul>

                        <h2>4. How to Request a Refund</h2>
                        <p>
                            To file a refund request, please send an email containing your Order ID, mobile number, and a description of the issue to:
                        </p>
                        <p style={{ fontWeight: '600', color: 'var(--primary)' }}>
                            support@ammakhanna.local
                        </p>
                        <p>
                            Refund requests must be raised within <strong>4 hours</strong> of the scheduled pickup slot. Once approved, refunds are processed back to your original payment method within 3 to 5 business days.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}
