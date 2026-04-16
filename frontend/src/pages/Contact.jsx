export function Contact() {
    return (
        <div className="page-container animate-in">
            <div className="form-card">
                <h1 className="form-title">Get in Touch</h1>
                <p style={{textAlign: 'center', color: 'var(--text)', marginBottom: '32px'}}>We'd love to hear from you. Send us a message!</p>
                
                <form className="form-group" style={{gap: '24px'}} onSubmit={(e) => e.preventDefault()}>
                    <div className="form-group">
                        <label className="form-label">Your Name</label>
                        <input className="form-input" type="text" placeholder="Jane Doe" required />
                    </div>
                    
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input className="form-input" type="email" placeholder="jane@example.com" required />
                    </div>
                    
                    <div className="form-group">
                        <label className="form-label">Your Message</label>
                        <textarea className="form-textarea" placeholder="How can we help you?" required />
                    </div>
                    
                    <button className="btn-primary" type="submit">Send Message</button>
                </form>
            </div>
        </div>
    )
}