export function About() {
    return (
        <div className="page-container animate-in" style={{flexDirection: 'column'}}>
            <div className="page-header" style={{textAlign: 'center', marginBottom: '60px'}}>
                <h1 className="form-title" style={{fontSize: '3rem'}}>Our Mission</h1>
                <p style={{fontSize: '1.2rem', color: 'var(--text)', maxWidth: '600px', margin: '0 auto'}}>
                    Empowering voices and bridging connections through modern technology.
                </p>
            </div>
            
            <div className="posts" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', width: '100%'}}>
                <div className="post-card">
                    <div style={{fontSize: '40px', marginBottom: '16px'}}>🌍</div>
                    <h1 style={{fontSize: '24px'}}>Who We Are</h1>
                    <h2 style={{fontSize: '16px', color: 'var(--text)'}}>
                        We are a passionate team of developers and writers dedicated to building platforms that help people share ideas seamlessly and beautifully.
                    </h2>
                </div>
                <div className="post-card">
                    <div style={{fontSize: '40px', marginBottom: '16px'}}>💡</div>
                    <h1 style={{fontSize: '24px'}}>Our Vision</h1>
                    <h2 style={{fontSize: '16px', color: 'var(--text)'}}>
                        We believe everyone has a story worth telling. Our goal is to provide the perfect, aesthetically pleasing canvas for your creativity.
                    </h2>
                </div>
                <div className="post-card">
                    <div style={{fontSize: '40px', marginBottom: '16px'}}>🤝</div>
                    <h1 style={{fontSize: '24px'}}>Our Community</h1>
                    <h2 style={{fontSize: '16px', color: 'var(--text)'}}>
                        Join thousands of readers and writers who engage in thoughtful discussions and create meaningful connections every single day.
                    </h2>
                </div>
            </div>
        </div>
    )
}