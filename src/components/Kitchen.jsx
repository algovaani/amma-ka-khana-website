import React, { useState, useEffect, useRef } from 'react';

export default function Kitchen({ orders, onUpdateStatus, onClearHistory }) {
    const [soundEnabled, setSoundEnabled] = useState(true);
    const [historyCollapsed, setHistoryCollapsed] = useState(false);
    const prevPlacedCount = useRef(0);

    const newOrders = orders.filter(o => o.status === 'Placed');
    const preparingOrders = orders.filter(o => o.status === 'Preparing');
    const readyOrders = orders.filter(o => o.status === 'Ready');
    const completedOrders = orders.filter(o => o.status === 'Completed');

    // Chime player using Web Audio API
    const playChimeSound = () => {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            const audioCtx = new AudioContext();
            
            // Note 1 (G5)
            const osc1 = audioCtx.createOscillator();
            const gain1 = audioCtx.createGain();
            osc1.type = 'triangle';
            osc1.frequency.setValueAtTime(783.99, audioCtx.currentTime); 
            gain1.gain.setValueAtTime(0.12, audioCtx.currentTime);
            gain1.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
            osc1.connect(gain1);
            gain1.connect(audioCtx.destination);
            osc1.start();
            osc1.stop(audioCtx.currentTime + 0.35);
            
            // Note 2 (C6)
            setTimeout(() => {
                const osc2 = audioCtx.createOscillator();
                const gain2 = audioCtx.createGain();
                osc2.type = 'triangle';
                osc2.frequency.setValueAtTime(1046.50, audioCtx.currentTime); 
                gain2.gain.setValueAtTime(0.12, audioCtx.currentTime);
                gain2.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
                osc2.connect(gain2);
                gain2.connect(audioCtx.destination);
                osc2.start();
                osc2.stop(audioCtx.currentTime + 0.5);
            }, 180);
        } catch (e) {
            console.warn('Sound play blocked by browser. Interact with the page first.');
        }
    };

    // Watch for new incoming placed orders to trigger chime
    useEffect(() => {
        if (newOrders.length > prevPlacedCount.current) {
            playChimeSound();
        }
        prevPlacedCount.current = newOrders.length;
    }, [newOrders.length]);

    const handleSoundToggle = () => {
        const nextState = !soundEnabled;
        setSoundEnabled(nextState);
        if (nextState) {
            // Play a test chime
            setTimeout(playChimeSound, 100);
        }
    };

    const earnings = completedOrders.reduce((sum, o) => sum + o.total, 0);

    return (
        <div className="kitchen-body" style={{ padding: '30px 0' }}>
            <div className="container">
                
                {/* Header Sub Bar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--bg-white)', padding: '20px', borderRadius: '16px', boxShadow: 'var(--card-shadow)', marginBottom: '30px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontSize: '1.8rem' }}>👩‍🍳</span>
                        <div style={{ textAlign: 'left' }}>
                            <h2 style={{ fontSize: '1.3rem', margin: 0 }}>Amma's Live Kitchen Panel</h2>
                            <p style={{ fontSize: '0.8rem', color: 'var(--dark-light)', margin: 0 }}>Manage cooking & self-pickup stages</p>
                        </div>
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <button 
                            className="sound-toggle" 
                            onClick={handleSoundToggle}
                            style={!soundEnabled ? { backgroundColor: 'var(--danger)', color: 'var(--bg-white)' } : {}}
                        >
                            {soundEnabled ? '🔊 Sound Alerts On' : '🔇 Sound Alerts Muted'}
                        </button>
                        <div className="kitchen-status-indicator">
                            <span className="status-dot"></span> Live
                        </div>
                    </div>
                </div>

                {/* Statistics Bar */}
                <section className="stats-bar">
                    <div className="stat-card stat-orders">
                        <div>
                            <span className="stat-title">Total Orders</span>
                            <div className="stat-val">{orders.length}</div>
                        </div>
                        <span className="stat-icon">📋</span>
                    </div>
                    
                    <div className="stat-card stat-pending">
                        <div>
                            <span className="stat-title">In Progress</span>
                            <div className="stat-val">{newOrders.length + preparingOrders.length}</div>
                        </div>
                        <span className="stat-icon">🔥</span>
                    </div>

                    <div className="stat-card stat-revenue">
                        <div>
                            <span className="stat-title">Today's Earnings</span>
                            <div className="stat-val">₹{earnings}</div>
                        </div>
                        <span className="stat-icon">💰</span>
                    </div>
                </section>

                {/* Columns Grid */}
                <section className="kitchen-grid" style={{ marginTop: '20px' }}>
                    
                    {/* Column 1: New Orders */}
                    <div className="kitchen-col col-new">
                        <div className="col-header">
                            <h3 className="col-title">📥 New Requests</h3>
                            <span className="col-badge">{newOrders.length}</span>
                        </div>
                        <div className="orders-list">
                            {newOrders.length === 0 ? (
                                <div className="kitchen-empty-msg">No new orders waiting.</div>
                            ) : (
                                newOrders.map(o => (
                                    <div key={o.id} className="kitchen-order-card">
                                        <div className="order-card-header">
                                            <span className="order-code">{o.id}</span>
                                            <span className="order-time">⏰ Pickup: {o.pickupTime}</span>
                                        </div>
                                        <div className="order-cust-info">
                                            <div className="order-cust-name">{o.customerName}</div>
                                            <a href={`tel:${o.phone}`} className="order-cust-phone">📞 {o.phone}</a>
                                        </div>
                                        <div className="order-items">
                                            {o.items.map((item, idx) => (
                                                <div key={idx} className="order-item-row">
                                                    <span>{item.name}</span>
                                                    <strong>x{item.qty}</strong>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="order-total-price">Total: ₹{o.total}</div>
                                        <div className="order-actions">
                                            <button className="btn btn-primary btn-sm" onClick={() => onUpdateStatus(o.id, 'Preparing')}>Accept 🔥</button>
                                            <button className="btn btn-outline btn-sm" style={{ color: 'var(--danger)', borderColor: 'var(--danger)' }} onClick={() => onUpdateStatus(o.id, 'Rejected')}>Reject</button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Column 2: Cooking */}
                    <div className="kitchen-col col-preparing">
                        <div className="col-header">
                            <h3 className="col-title">🔥 In the Kadhai</h3>
                            <span className="col-badge">{preparingOrders.length}</span>
                        </div>
                        <div className="orders-list">
                            {preparingOrders.length === 0 ? (
                                <div className="kitchen-empty-msg">No active cooking.</div>
                            ) : (
                                preparingOrders.map(o => (
                                    <div key={o.id} className="kitchen-order-card">
                                        <div className="order-card-header">
                                            <span className="order-code">{o.id}</span>
                                            <span className="order-time">⏰ Pickup: {o.pickupTime}</span>
                                        </div>
                                        <div className="order-cust-info">
                                            <div className="order-cust-name">{o.customerName}</div>
                                            <a href={`tel:${o.phone}`} className="order-cust-phone">📞 {o.phone}</a>
                                        </div>
                                        <div className="order-items">
                                            {o.items.map((item, idx) => (
                                                <div key={idx} className="order-item-row">
                                                    <span>{item.name}</span>
                                                    <strong>x{item.qty}</strong>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="order-total-price">Total: ₹{o.total}</div>
                                        <div className="order-actions">
                                            <button className="btn btn-primary btn-sm" style={{ backgroundColor: 'var(--success)', boxShadow: 'none' }} onClick={() => onUpdateStatus(o.id, 'Ready')}>Mark Ready ✨</button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Column 3: Ready */}
                    <div className="kitchen-col col-ready">
                        <div className="col-header">
                            <h3 className="col-title">✨ Ready for Pickup</h3>
                            <span className="col-badge">{readyOrders.length}</span>
                        </div>
                        <div className="orders-list">
                            {readyOrders.length === 0 ? (
                                <div className="kitchen-empty-msg">No orders ready.</div>
                            ) : (
                                readyOrders.map(o => (
                                    <div key={o.id} className="kitchen-order-card">
                                        <div className="order-card-header">
                                            <span className="order-code">{o.id}</span>
                                            <span className="order-time">⏰ Pickup: {o.pickupTime}</span>
                                        </div>
                                        <div className="order-cust-info">
                                            <div className="order-cust-name">{o.customerName}</div>
                                            <a href={`tel:${o.phone}`} className="order-cust-phone">📞 {o.phone}</a>
                                        </div>
                                        <div className="order-items">
                                            {o.items.map((item, idx) => (
                                                <div key={idx} className="order-item-row">
                                                    <span>{item.name}</span>
                                                    <strong>x{item.qty}</strong>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="order-total-price">Total: ₹{o.total}</div>
                                        <div className="order-actions">
                                            <button className="btn btn-outline btn-sm" style={{ borderColor: 'var(--dark)', color: 'var(--dark)' }} onClick={() => onUpdateStatus(o.id, 'Completed')}>Mark Picked Up ✅</button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                </section>

                {/* History Section */}
                <section className="history-section">
                    <div className="history-header" onClick={() => setHistoryCollapsed(!historyCollapsed)}>
                        <h3 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-heading)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            ✅ Completed Orders History <span style={{ fontSize: '0.8rem', color: 'var(--gray-dark)' }}>{historyCollapsed ? '▲' : '▼'}</span>
                        </h3>
                        <button 
                            className="btn btn-outline btn-sm" 
                            onClick={(e) => { e.stopPropagation(); if (confirm('Clear today\'s history?')) onClearHistory(); }}
                            style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }}
                        >
                            Clear History
                        </button>
                    </div>
                    
                    {!historyCollapsed && (
                        <div className="history-grid">
                            {completedOrders.length === 0 ? (
                                <div className="kitchen-empty-msg" style={{ gridColumn: '1/-1' }}>No completed pickups today.</div>
                            ) : (
                                completedOrders.map(o => (
                                    <div key={o.id} className="history-order-card">
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontWeight: '700' }}>
                                            <span>{o.id}</span>
                                            <span style={{ color: 'var(--success)' }}>Completed</span>
                                        </div>
                                        <div style={{ textAlign: 'left' }}>Name: <strong>{o.customerName}</strong></div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--dark-light)', marginBottom: '5px', textAlign: 'left' }}>Phone: {o.phone} | Items: {o.items.map(i => `${i.name}(x${i.qty})`).join(', ')}</div>
                                        <div style={{ fontWeight: '700', color: 'var(--primary)', textAlign: 'left' }}>Earnings: ₹{o.total}</div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </section>

            </div>
        </div>
    );
}
