import React from 'react';

export default function Contact() {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Thank you! Your message has been sent successfully.");
        e.target.reset();
    };

    return (
        <main>
            <section className="page-header">
                <div className="container">
                    <h1>Contact Us</h1>
                    <p>We'd love to hear from you</p>
                </div>
            </section>

            <section className="contact-section">
                <div className="container">
                    <div className="contact-wrapper">
                        <div className="contact-info">
                            <h2>Get in Touch</h2>
                            <p>Have a question or feedback? Contact us using the email below or fill out the message form.</p>
                            
                            <div className="contact-details">
                                <div className="contact-item">
                                    <div className="contact-icon">✉️</div>
                                    <div>
                                        <h3>Email</h3>
                                        <p>app.ammakakhana@gmail.com</p>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <div className="contact-icon">🕐</div>
                                    <div>
                                        <h3>Hours</h3>
                                        <p>Lunch Slot: 07:00 AM - 10:30 AM<br />
                                           Dinner Slot: 7:30 PM - 10:00 PM<br />
                                           Daily (Mon - Sun)</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="contact-form-wrapper">
                            <h2>Send us a Message</h2>
                                            
                            <form onSubmit={handleSubmit} className="contact-form">
                                <div className="form-group">
                                    <label htmlFor="name">Name *</label>
                                    <input type="text" id="name" name="name" required />
                                </div>
                                
                                <div className="form-group">
                                    <label htmlFor="email">Email *</label>
                                    <input type="email" id="email" name="email" required />
                                </div>
                                
                                <div className="form-group">
                                    <label htmlFor="phone">Phone</label>
                                    <input type="tel" id="phone" name="phone" />
                                </div>
                                
                                <div className="form-group">
                                    <label htmlFor="subject">Subject</label>
                                    <select id="subject" name="subject">
                                        <option value="">Select a subject</option>
                                        <option value="reservation">Reservation</option>
                                        <option value="catering">Catering</option>
                                        <option value="feedback">Feedback</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                
                                <div className="form-group">
                                    <label htmlFor="message">Message *</label>
                                    <textarea id="message" name="message" rows="5" required></textarea>
                                </div>
                                
                                <button type="submit" className="btn btn-primary">Send Message</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
