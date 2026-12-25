import { Link } from "react-router-dom";
import {
  Briefcase,
  MapPin,
  Mail,
  Phone,
  ArrowRight,
} from "lucide-react";

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Company Information */}
        <div className="footer-column footer-about">
          <Link to="/" className="footer-logo">
            <span className="footer-logo-icon">
              <Briefcase size={20} />
            </span>
            <span>
              Job<span className="footer-logo-highlight">Portal</span>
            </span>
          </Link>

          <p>
            Find your dream job and build your future.
            Connect with top companies and discover
            opportunities that match your skills.
          </p>

          <div className="footer-socials">
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
              f
            </a>

            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
              ◎
            </a>

            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              in
            </a>

            <a href="https://www.twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter">
              X
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/jobs">Find Jobs</Link></li>
            <li><Link to="/companies">Companies</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Job Seekers */}
        <div className="footer-column">
          <h3>For Job Seekers</h3>
          <ul>
            <li><Link to="/jobs">Browse Jobs</Link></li>
            <li><Link to="/jobs?type=remote">Remote Jobs</Link></li>
            <li><Link to="/jobs?type=internship">Internships</Link></li>
            <li><Link to="/jobs?type=full-time">Full Time Jobs</Link></li>
            <li><Link to="/register">Create Account</Link></li>
          </ul>
        </div>

        {/* Contact Information */}
        <div className="footer-column footer-contact">
          <h3>Contact Information</h3>

          <div className="footer-contact-item">
            <MapPin size={18} />
            <span>Bengaluru, Karnataka, India</span>
          </div>

          <div className="footer-contact-item">
            <Mail size={18} />
            <a href="mailto:support@jobportal.com">
              support@jobportal.com
            </a>
          </div>

          <div className="footer-contact-item">
            <Phone size={18} />
            <a href="tel:+919876543210">
              +91 98765 43210
            </a>
          </div>

          <Link to="/contact" className="footer-contact-link">
            Get in Touch
            <ArrowRight size={16} />
          </Link>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p>
            © {new Date().getFullYear()} JobPortal. All rights reserved.
          </p>

          <div className="footer-bottom-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;