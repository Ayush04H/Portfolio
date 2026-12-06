import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { trackClick, trackOutbound } from '../utils/analytics';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const scrollToTop = () => {
        trackClick('Footer - Back to top', 'footer');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="footer">
            <div className="container footer-inner">
                <div className="footer-left">
                    <span className="footer-copy mono">
                        © {currentYear} Ayush Srivastava · Gurugram, India
                    </span>
                </div>

                <div className="footer-right">
                    <a
                        href="https://github.com/Ayush04H"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-link"
                        onClick={() => trackOutbound('https://github.com/Ayush04H', 'footer_social_github')}
                        aria-label="GitHub"
                    >
                        <Github size={16} />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/ayush-srivastava-aks04102002"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-link"
                        onClick={() => trackOutbound('https://www.linkedin.com/in/ayush-srivastava-aks04102002', 'footer_social_linkedin')}
                        aria-label="LinkedIn"
                    >
                        <Linkedin size={16} />
                    </a>
                    <a
                        href="mailto:ayush050419@gmail.com"
                        className="footer-link"
                        onClick={() => trackOutbound('mailto:ayush050419@gmail.com', 'footer_social_email')}
                        aria-label="Email"
                    >
                        <Mail size={16} />
                    </a>
                    <button type="button" onClick={scrollToTop} className="footer-top-btn mono" aria-label="Back to top">
                        <span>Top</span>
                        <ArrowUp size={14} />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
