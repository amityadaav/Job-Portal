import { useState } from "react";
import { Mail, ArrowRight, CheckCircle } from "lucide-react";
import "./Newsletter.css";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    // Demo behavior: connect this to your backend API later.
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-container">
        <div className="newsletter-content">
          <span className="newsletter-tag">CAREER UPDATES</span>

          <h2>Get the Latest Jobs in Your Inbox</h2>

          <p>
            Subscribe to receive new job opportunities, career tips,
            and updates from top companies.
          </p>

          {subscribed ? (
            <div className="newsletter-success" role="alert">
              <CheckCircle size={22} />
              <span>Thanks for subscribing!</span>
            </div>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <div className="newsletter-input-wrapper">
                <Mail size={20} />
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Email address"
                  required
                />
              </div>

              <button type="submit">
                Subscribe
                <ArrowRight size={18} />
              </button>
            </form>
          )}

          <small>No spam. Unsubscribe anytime.</small>
        </div>

        <div className="newsletter-decoration">
          <div className="newsletter-icon-circle">
            <Mail size={64} strokeWidth={1.5} />
          </div>
          <div className="newsletter-floating-card">
            <CheckCircle size={18} />
            <span>New opportunities await!</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;