import React from 'react';

export default function Tracker({ order, onClose }) {
    if (!order) return null;

    const steps = {
        'Placed': 1,
        'Preparing': 2,
        'Ready': 3,
        'Completed': 4
    };

    const currentStepIndex = steps[order.status] || 1;

    const getBannerMessage = (status) => {
        switch (status) {
            case 'Placed':
                return '❤️ Amma is looking at your order. Cooked fresh just for you!';
            case 'Preparing':
                return '🔥 Amma is preparing your meal! Spices are mixing, aroma is building!';
            case 'Ready':
                return '✨ Your order is ready! Please come and pick it up hot!';
            case 'Completed':
                return '🍽️ Meal picked up! Enjoy your homemade food. Thank you!';
            default:
                return 'Waiting for kitchen response...';
        }
    };

    const getStepClass = (index) => {
        if (index < currentStepIndex) return 'completed';
        if (index === currentStepIndex) return 'active';
        return '';
    };

    return (
        <>
            <div className="cart-backdrop open" onClick={onClose}></div>
            <div className="modal open" role="dialog" aria-modal="true">
                <div className="modal-header">
                    <h3 className="modal-title">📦 Order Tracking</h3>
                    <button className="modal-close" onClick={onClose} aria-label="Close tracking modal">&times;</button>
                </div>
                
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                    <p style={{ fontSize: '0.9rem', color: 'var(--gray-dark)', marginBottom: '5px' }}>Order ID</p>
                    <h2 style={{ fontSize: '1.8rem', color: 'var(--dark)', fontFamily: 'var(--font-heading)' }}>{order.id}</h2>
                </div>

                <div className="pickup-address-box" style={{ borderLeftColor: 'var(--primary)', backgroundColor: 'var(--primary-glow)', margin: '0 0 25px 0' }}>
                    <p style={{ fontSize: '0.95rem', textAlign: 'center', color: 'var(--dark)', fontWeight: 'bold' }}>
                        {getBannerMessage(order.status)}
                    </p>
                </div>

                {/* Timeline */}
                <div className="timeline">
                    <div className={`timeline-step ${getStepClass(1)}`}>
                        <span className="timeline-bullet"></span>
                        <div className="timeline-content">
                            <h4>Order Placed</h4>
                            <p>Sent to Amma's kitchen. Waiting for cooking approval.</p>
                        </div>
                    </div>
                    <div className={`timeline-step ${getStepClass(2)}`}>
                        <span className="timeline-bullet"></span>
                        <div className="timeline-content">
                            <h4>In the Kadhai (Cooking)</h4>
                            <p>Amma has started preparing your order with fresh organic spices.</p>
                        </div>
                    </div>
                    <div className={`timeline-step ${getStepClass(3)}`}>
                        <span className="timeline-bullet"></span>
                        <div className="timeline-content">
                            <h4>Ready for Pickup</h4>
                            <p>Your meal is fully cooked & packaged. Please walk/drive down to collect it.</p>
                        </div>
                    </div>
                    <div className={`timeline-step ${getStepClass(4)}`}>
                        <span className="timeline-bullet"></span>
                        <div className="timeline-content">
                            <h4>Picked Up</h4>
                            <p>Customer self-pickup completed. Taste the love of homestyle food!</p>
                        </div>
                    </div>
                </div>

                <div className="pickup-address-box">
                    <div className="pickup-address-title">📍 Pickup Location Details</div>
                    <div className="pickup-address-text" style={{ fontSize: '0.9rem' }}>
                        House No. 42, Green Avenue Society, Ground Floor, Sector 15. <br />
                        Come to the kitchen window and mention your Order ID!
                    </div>
                </div>

                <button className="btn btn-outline" style={{ width: '100%', marginTop: '25px' }} onClick={onClose}>
                    Keep Shopping
                </button>
            </div>
        </>
    );
}
