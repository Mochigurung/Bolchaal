//landing.jsx
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="landing-page">
            <Navbar />

            {/* Hero Section */}
            <section className="hero-section">
                <div className="container">
                    <div className="hero-grid">
                        <div className="hero-content">
                            <div className="badge">
                                🇳🇵 Designed for Nepali Learners
                            </div>
                            <h1 className="hero-title">
                                Master English Through <span className="gradient-text">AI Conversations</span>
                            </h1>
                            <p className="hero-description">
                                Practice real-life English conversations with your personal AI tutor.
                                Get instant feedback on grammar, pronunciation, and fluency.
                            </p>
                            <div className="hero-buttons">
                                <button onClick={() => navigate('/signup')} className="btn-primary btn-large">
                                    Start Learning Free →
                                </button>
                                <button className="btn-outline btn-large">
                                    ▶ Watch Demo
                                </button>
                            </div>
                            <div className="hero-stats">
                                <div className="stat-item">
                                    <span>⭐⭐⭐⭐⭐</span>
                                    <span>10,000+ learners</span>
                                </div>
                                <div className="stat-item">
                                    <span>4.9/5 rating</span>
                                </div>
                            </div>
                        </div>

                        <div className="hero-demo">
                            <div className="demo-card">
                                <div className="chat-message ai-message">
                                    <div className="message-icon">🤖</div>
                                    <p>Hello! Let's practice ordering food at a restaurant. What would you like to order?</p>
                                </div>
                                <div className="chat-message user-message">
                                    <p>I wants to order pizza please</p>
                                </div>
                                <div className="grammar-tip">
                                    <p className="tip-title">✨ Grammar Tip</p>
                                    <p>Try: "I <strong>want</strong> to order pizza, please"</p>
                                    <p className="tip-explanation">Use "want" instead of "wants" with "I"</p>
                                </div>
                                <div className="xp-badge">+25 XP 🏆</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="features-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Everything You Need to Master English</h2>
                        <p>Powered by cutting-edge AI technology</p>
                    </div>

                    <div className="features-grid">
                        <FeatureCard
                            icon="💬"
                            title="Real Conversations"
                            description="Practice realistic scenarios like ordering food, job interviews, and travel situations."
                            features={['Airport & travel', 'Restaurant & shopping', 'Job interviews']}
                        />
                        <FeatureCard
                            icon="🎤"
                            title="Voice Practice"
                            description="Speak naturally and get instant feedback on your pronunciation."
                            features={['Pronunciation analysis', 'Accent adaptation', 'Voice recognition']}
                        />
                        <FeatureCard
                            icon="✅"
                            title="Instant Corrections"
                            description="Get real-time grammar corrections and explanations."
                            features={['Grammar analysis', 'Vocabulary suggestions', 'Clear explanations']}
                        />
                        <FeatureCard
                            icon="⚡"
                            title="Gamified Learning"
                            description="Stay motivated with XP points, badges, and streaks."
                            features={['Earn XP & level up', 'Unlock achievements', 'Daily streaks']}
                        />
                        <FeatureCard
                            icon="📊"
                            title="Track Progress"
                            description="Detailed analytics show your improvement over time."
                            features={['Performance metrics', 'Weekly reports', 'Skill breakdown']}
                        />
                        <FeatureCard
                            icon="🌍"
                            title="Cultural Context"
                            description="Learn English with examples relevant to Nepali culture."
                            features={['Nepali-specific content', 'Local scenarios', 'Cultural adaptation']}
                        />
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section id="how-it-works" className="how-section">
                <div className="container">
                    <div className="section-header">
                        <h2>How Bolchaal Works</h2>
                        <p>Start learning in three simple steps</p>
                    </div>

                    <div className="steps-grid">
                        <div className="step-card">
                            <div className="step-number">1</div>
                            <h3>Choose a Scenario</h3>
                            <p>Select from real-life situations like travel, shopping, interviews, or casual conversation.</p>
                        </div>
                        <div className="step-card">
                            <div className="step-number">2</div>
                            <h3>Start Talking</h3>
                            <p>Have a natural conversation with the AI tutor using voice or text. Practice as much as you want.</p>
                        </div>
                        <div className="step-card">
                            <div className="step-number">3</div>
                            <h3>Get Feedback & Improve</h3>
                            <p>Receive instant corrections, explanations, and tips. Track your progress and watch yourself improve.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing */}
            <section id="pricing" className="pricing-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Simple, Affordable Pricing</h2>
                        <p>Choose the plan that fits your learning goals</p>
                    </div>

                    <div className="pricing-grid">
                        <PricingCard
                            name="Free"
                            price="Rs 0"
                            period="/month"
                            features={[
                                '5 conversations/day',
                                'Basic scenarios',
                                'Grammar corrections',
                                'Progress tracking'
                            ]}
                            buttonText="Get Started"
                            onClick={() => navigate('/signup')}
                        />
                        <PricingCard
                            name="Premium"
                            price="Rs 499"
                            period="/month"
                            features={[
                                'Unlimited conversations',
                                'All scenarios & lessons',
                                'Voice practice',
                                'Pronunciation feedback',
                                'Advanced analytics',
                                'Priority support'
                            ]}
                            buttonText="Start Free Trial"
                            onClick={() => navigate('/signup')}
                            popular={true}
                        />
                        <PricingCard
                            name="Pro"
                            price="Rs 999"
                            period="/month"
                            features={[
                                'Everything in Premium',
                                'Personal learning plan',
                                'Certificate of completion',
                                '1-on-1 sessions (2/month)'
                            ]}
                            buttonText="Get Started"
                            onClick={() => navigate('/signup')}
                        />
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <h2>Ready to Master English?</h2>
                    <p>Join thousands of Nepali learners improving their English every day</p>
                    <button onClick={() => navigate('/signup')} className="btn-primary btn-large">
                        Start Learning for Free →
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-brand">
                            <div className="logo-icon">💬</div>
                            <span className="logo-text">Bolchaal</span>
                            <p>AI-powered English tutoring for Nepali learners</p>
                        </div>
                        <div className="footer-links">
                            <div>
                                <h4>Product</h4>
                                <a href="#features">Features</a>
                                <a href="#pricing">Pricing</a>
                                <a href="#">Demo</a>
                            </div>
                            <div>
                                <h4>Company</h4>
                                <a href="#">About</a>
                                <a href="#">Contact</a>
                                <a href="#">Careers</a>
                            </div>
                            <div>
                                <h4>Legal</h4>
                                <a href="#">Privacy</a>
                                <a href="#">Terms</a>
                            </div>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; 2025 Bolchaal. Made with ❤️ for Nepali learners.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

const FeatureCard = ({ icon, title, description, features }) => (
    <div className="feature-card">
        <div className="feature-icon">{icon}</div>
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="feature-list">
            {features.map((feature, index) => (
                <li key={index}>
                    <span className="checkmark">✓</span>
                    <span>{feature}</span>
                </li>
            ))}
        </ul>
    </div>
);

const PricingCard = ({ name, price, period, features, buttonText, onClick, popular }) => (
    <div className={`pricing-card ${popular ? 'popular' : ''}`}>
        {popular && <div className="popular-badge">Most Popular</div>}
        <h3>{name}</h3>
        <div className="price">
            <span className="amount">{price}</span>
            <span className="period">{period}</span>
        </div>
        <ul className="features-list">
            {features.map((feature, index) => (
                <li key={index}>
                    <span className="checkmark">✓</span>
                    <span>{feature}</span>
                </li>
            ))}
        </ul>
        <button onClick={onClick} className={popular ? 'btn-primary btn-full' : 'btn-outline btn-full'}>
            {buttonText}
        </button>
    </div>
);

export default Landing; 