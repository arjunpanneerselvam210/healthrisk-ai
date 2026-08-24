import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <h1>Understand Your Health Risk</h1>
            <p>
              HealthRisk AI helps you track simple health indicators like
              blood pressure, glucose, cholesterol and BMI, and gives you an
              easy-to-understand risk category based on your numbers.
            </p>
            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary">
                Get Started
              </Link>
              <Link to="/assessment" className="btn btn-outline">
                Try an Assessment
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual-box">🩺</div>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="disclaimer">
          <strong>Disclaimer:</strong> This application is an educational
          health-risk assessment tool and does not provide medical diagnosis.
        </div>
      </div>

      {/* PROBLEM */}
      <section className="section container">
        <h2 className="section-title">The Problem</h2>
        <p className="section-subtitle">
          Most people only check their health numbers — blood pressure,
          glucose, cholesterol — once a year, if at all. Without regular
          tracking, it's hard to notice small changes before they become
          bigger issues.
        </p>
      </section>

      {/* SOLUTION */}
      <section className="section container" style={{ paddingTop: 0 }}>
        <h2 className="section-title">Our Solution</h2>
        <p className="section-subtitle">
          HealthRisk AI lets you log your health numbers whenever you want,
          instantly see a simple risk category, and track how your numbers
          change over time with easy-to-read charts.
        </p>
      </section>

      {/* FEATURES */}
      <section className="section container" style={{ paddingTop: 0 }}>
        <h2 className="section-title">Features</h2>
        <div className="feature-grid">
          <div className="card">
            <div className="feature-icon">📝</div>
            <h3>Simple Assessment Form</h3>
            <p>Enter basic personal and health details in one easy form.</p>
          </div>
          <div className="card">
            <div className="feature-icon">📊</div>
            <h3>Risk Result</h3>
            <p>Get a clear LOW / MODERATE / HIGH risk category instantly.</p>
          </div>
          <div className="card">
            <div className="feature-icon">📈</div>
            <h3>Progress Charts</h3>
            <p>See how your BMI, blood pressure and more change over time.</p>
          </div>
          <div className="card">
            <div className="feature-icon">🗂️</div>
            <h3>Assessment History</h3>
            <p>Look back at all your previous assessments in one table.</p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section container" style={{ paddingTop: 0 }}>
        <h2 className="section-title">How It Works</h2>
        <div className="steps-grid">
          <div className="card">
            <div className="step-number">1</div>
            <h3>Create an Account</h3>
            <p>Register with your name, email and password.</p>
          </div>
          <div className="card">
            <div className="step-number">2</div>
            <h3>Fill the Assessment</h3>
            <p>Enter your age, height, weight and basic health numbers.</p>
          </div>
          <div className="card">
            <div className="step-number">3</div>
            <h3>View Your Result</h3>
            <p>See your risk level and which values were out of range.</p>
          </div>
          <div className="card">
            <div className="step-number">4</div>
            <h3>Track Over Time</h3>
            <p>Return anytime to log a new assessment and watch your trend.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container" style={{ paddingBottom: 60 }}>
        <div className="cta-section">
          <h2>Ready to check your health risk?</h2>
          <p>It only takes a couple of minutes to get your first result.</p>
          <Link to="/register" className="btn btn-primary">
            Create Free Account
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
