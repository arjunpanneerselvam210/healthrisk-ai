function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div>
            <h3 style={{ color: 'white', marginBottom: 8 }}>HealthRisk AI</h3>
            <p style={{ maxWidth: 320, fontSize: '0.9rem' }}>
              An educational tool to help you understand and track basic
              health risk indicators over time.
            </p>
          </div>

          <div>
            <h4 style={{ color: 'white', marginBottom: 8 }}>Navigate</h4>
            <p style={{ fontSize: '0.9rem' }}>Home</p>
            <p style={{ fontSize: '0.9rem' }}>Login</p>
            <p style={{ fontSize: '0.9rem' }}>Register</p>
          </div>

          <div>
            <h4 style={{ color: 'white', marginBottom: 8 }}>Disclaimer</h4>
            <p style={{ fontSize: '0.85rem', maxWidth: 320 }}>
              This application is an educational health-risk assessment tool
              and does not provide medical diagnosis.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} HealthRisk AI. For educational purposes only.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
