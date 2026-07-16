import React, { useState } from 'react';

export default function Cart({ isOpen, onClose, cart, onAdjustQty, onRemoveFromCart, onPlaceOrder }) {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [pickupTime, setPickupTime] = useState('');

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !phone || !pickupTime) {
            alert('Please fill out all fields.');
            return;
        }
        onPlaceOrder({ name, phone, pickupTime });
        // Reset local form states
        setName('');
        setPhone('');
        setPickupTime('');
    };

    return (
        <>
            {/* Backdrop */}
            <div 
                className={`cart-backdrop ${isOpen ? 'open' : ''}`}
                onClick={onClose}
            ></div>

            {/* Sidebar */}
            <aside className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
                <div className="cart-header">
                    <h3>Your Meal Basket</h3>
                    <button className="cart-close-btn" onClick={onClose} aria-label="Close Cart">&times;</button>
                </div>

                <div className="cart-items-container">
                    {cart.length === 0 ? (
                        <div className="empty-cart-msg">
                            <span style={{ fontSize: '3rem', display: 'block', marginBottom: '10px' }}>🛒</span>
                            Your cart is empty.<br />Add some warm food from the menu!
                        </div>
                    ) : (
                        cart.map(item => (
                            <div key={item.id} className="cart-item">
                                <img src={item.image} alt={item.name} className="cart-item-image" style={{ width: '50px', height: '50px', borderRadius: '8px', objectFit: 'cover' }} />
                                <div className="cart-item-details">
                                    <div className="cart-item-title">{item.name}</div>
                                    <div className="cart-item-price">₹{item.price}</div>
                                    <div className="cart-item-qty">
                                        <button className="qty-btn" onClick={() => onAdjustQty(item.id, -1)}>-</button>
                                        <span>{item.qty}</span>
                                        <button className="qty-btn" onClick={() => onAdjustQty(item.id, 1)}>+</button>
                                    </div>
                                </div>
                                <button className="cart-item-remove" onClick={() => onRemoveFromCart(item.id)}>🗑️</button>
                            </div>
                        ))
                    )}
                </div>

                {cart.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-summary-row">
                            <span>Subtotal</span>
                            <span className="cart-summary-total">₹{subtotal}</span>
                        </div>
                        <form className="cart-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="cust-name">Your Name</label>
                                <input 
                                    type="text" 
                                    id="cust-name" 
                                    className="form-input" 
                                    placeholder="e.g. Rahul Verma" 
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required 
                                />
                            </div>
                            <div class="form-group">
                                <label htmlFor="cust-phone">Phone Number</label>
                                <input 
                                    type="tel" 
                                    id="cust-phone" 
                                    className="form-input" 
                                    placeholder="e.g. 9876543210" 
                                    pattern="[0-9]{10}" 
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="pickup-time">Expected Pickup Time</label>
                                <select 
                                    id="pickup-time" 
                                    className="form-input"
                                    value={pickupTime}
                                    onChange={(e) => setPickupTime(e.target.value)}
                                    required
                                >
                                    <option value="" disabled>Select pickup slot</option>
                                    <option value="12:30 PM">12:30 PM (Lunch)</option>
                                    <option value="1:00 PM">1:00 PM (Lunch)</option>
                                    <option value="1:30 PM">1:30 PM (Lunch)</option>
                                    <option value="2:00 PM">2:00 PM (Lunch)</option>
                                    <option value="2:30 PM">2:30 PM (Lunch)</option>
                                    <option value="8:00 PM">8:00 PM (Dinner)</option>
                                    <option value="8:30 PM">8:30 PM (Dinner)</option>
                                    <option value="9:00 PM">9:00 PM (Dinner)</option>
                                    <option value="9:30 PM">9:30 PM (Dinner)</option>
                                </select>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ marginTop: '15px', width: '100%' }}>
                                Place Pickup Order 🚀
                            </button>
                        </form>
                    </div>
                )}
            </aside>
        </>
    );
}
