import React from 'react';

export default function Contact() {
    return (
        <main>
            <section class="section-padding" style={{ paddingTop: '50px' }}>
                <div class="container">
                    <div class="section-header" style={{ marginBottom: '50px' }}>
                        <h1 class="section-title" style={{ fontSize: '2.5rem' }}>How to Reach Us for Pickup</h1>
                        <p class="section-subtitle">We are located in Sector 15. Check instructions and directions below.</p>
                    </div>

                    <div class="contact-grid">
                        
                        {/* Left: Contact Details and Directions */}
                        <div class="contact-info-card">
                            <h3 style={{ fontSize: '1.4rem', marginBottom: '25px' }}>Contact Info</h3>
                            
                            <div class="contact-method">
                                <span class="contact-method-icon">📍</span>
                                <div>
                                    <h4>Kitchen Address</h4>
                                    <p>House No. 42, Green Avenue Society, Ground Floor, Sector 15, Near City Park, Noida - 201301</p>
                                </div>
                            </div>

                            <div class="contact-method">
                                <span class="contact-method-icon">📞</span>
                                <div>
                                    <h4>Call or WhatsApp</h4>
                                    <p>+91 98765 43210 <br/><em>(Please call only if you are lost or delayed for pickup)</em></p>
                                </div>
                            </div>

                            <div class="contact-method">
                                <span class="contact-method-icon">✉️</span>
                                <div>
                                    <h4>Email Us</h4>
                                    <p>kitchen@ammakhanna.local</p>
                                </div>
                            </div>

                            <div class="pickup-address-box" style={{ marginTop: '30px' }}>
                                <div class="pickup-address-title">🚶 Self-Pickup Guidelines</div>
                                <ul style={{ fontSize: '0.9rem', color: 'var(--dark-light)', display: 'flex', flexDirection: 'column', gap: '8px', listStyle: 'decimal', paddingLeft: '15px' }}>
                                    <li>Place your order online and choose your time slot.</li>
                                    <li>Arrive at Green Avenue Society Block B within 15 minutes of your slot.</li>
                                    <li>Follow the society signs to Ground Floor, House No. 42.</li>
                                    <li>Show your Order ID at the kitchen window and collect your warm food!</li>
                                </ul>
                            </div>
                        </div>

                        {/* Right: Contact Form */}
                        <div class="contact-form-card">
                            <h3 style={{ fontSize: '1.4rem', marginBottom: '25px' }}>Send Amma a Message</h3>
                            <form class="contact-form" onSubmit={(e) => { e.preventDefault(); alert("Thank you! Amma received your message and will read it after cooking!"); e.target.reset(); }}>
                                <div class="form-group">
                                    <label for="contact-name">Your Name</label>
                                    <input type="text" id="contact-name" class="form-input" placeholder="e.g. Amit Kumar" required />
                                </div>
                                <div class="form-group">
                                    <label for="contact-email">Email Address</label>
                                    <input type="email" id="contact-email" class="form-input" placeholder="e.g. amit@example.com" required />
                                </div>
                                <div class="form-group">
                                    <label for="contact-msg">Message or Feedback</label>
                                    <textarea id="contact-msg" class="form-input" rows="4" placeholder="Missing some dish? Or want to send Amma a thank you note?" style={{ resize: 'none' }} required></textarea>
                                </div>
                                <button type="submit" class="btn btn-primary">Send Message ✉️</button>
                            </form>
                        </div>

                    </div>

                    {/* Custom Styled Map Visual */}
                    <div style={{ marginTop: '50px', backgroundColor: 'var(--bg-white)', padding: '25px', borderRadius: 'var(--border-radius-lg)', boxShadow: 'var(--card-shadow)', border: '1px solid rgba(0,0,0,0.02)' }}>
                        <h3 style={{ marginBottom: '15px', fontSize: '1.25rem' }}>Visual Map Guide</h3>
                        <div style={{ background: 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)', height: '350px', borderRadius: 'var(--border-radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                            
                            {/* Mini SVG Map elements */}
                            <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0 }}>
                                <line x1="0" y1="180" x2="1200" y2="180" stroke="#ffffff" strokeWidth="30" />
                                <line x1="450" y1="0" x2="450" y2="400" stroke="#ffffff" strokeWidth="30" />
                                <line x1="850" y1="0" x2="850" y2="400" stroke="#ffffff" strokeWidth="25" />
                                
                                <text x="50" y="185" fill="#64748b" fontFamily="Poppins" fontSize="12" fontWeight="600">MAIN SECTOR ROAD</text>
                                <text x="465" y="50" fill="#64748b" fontFamily="Poppins" fontSize="12" fontWeight="600" transform="rotate(90, 465, 50)">CITY PARK ROAD</text>
                                
                                <rect x="50" y="30" width="300" height="120" rx="10" fill="#dcfce7" />
                                <text x="140" y="90" fill="#15803d" fontFamily="Poppins" fontSize="14" fontWeight="600">Sector 15 City Park</text>
                                
                                <rect x="520" y="220" width="280" height="120" rx="10" fill="#ffedd5" />
                                <text x="560" y="270" fill="#c2410c" fontFamily="Poppins" fontSize="14" fontWeight="700">Green Avenue Society</text>
                                <text x="610" y="295" fill="#ea580c" fontFamily="Poppins" fontSize="12" fontWeight="500">Block B, House 42</text>
                            </svg>
                            
                            {/* Pin */}
                            <div style={{
                                position: 'absolute',
                                left: '630px',
                                top: '180px',
                                fontSize: '2.2rem',
                                transform: 'translate(-50%, -100%)',
                                filter: 'drop-shadow(0 5px 5px rgba(0,0,0,0.25))',
                                animation: 'bounce 2s infinite'
                            }}>
                                📍
                            </div>
                            <div style={{ position: 'absolute', left: '630px', top: '140px', backgroundColor: 'var(--primary)', color: 'var(--bg-white)', padding: '5px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 700, boxShadow: '0 4px 10px rgba(0,0,0,0.15)' }}>
                                AMMA'S KITCHEN
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* Styled animation keyframe */}
            <style>{`
                @keyframes bounce {
                    0%, 100% { transform: translate(-50%, -100%) translateY(0); }
                    50% { transform: translate(-50%, -100%) translateY(-10px); }
                }
            `}</style>
        </main>
    );
}
