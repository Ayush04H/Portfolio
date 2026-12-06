import React, { useState, useEffect } from 'react';
import { Menu, X, FileDown } from 'lucide-react';
import { trackClick, trackSectionView } from '../utils/analytics';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 24);
            const sections = ['home', 'about', 'experience', 'projects', 'skills', 'education', 'achievements', 'contact'];
            const current = sections.find(section => {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    return rect.top <= 110 && rect.bottom >= 110;
                }
                return false;
            });
            if (current) setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Experience', href: '#experience' },
        { name: 'Projects', href: '#projects' },
        { name: 'Skills', href: '#skills' },
        { name: 'Contact', href: '#contact' },
    ];

    const handleLinkClick = (link) => {
        setIsMobileMenuOpen(false);
        if (link) {
            trackClick(`Nav - ${link.name}`, 'navbar');
            trackSectionView(link.href.replace('#', ''));
        }
    };

    return (
        <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container navbar-container">
                <a href="#home" className="navbar-logo" onClick={() => trackClick('Nav - Logo', 'navbar')}>
                    <span className="logo-dot" />
                    <span className="logo-text">ayush.srivastava</span>
                </a>

                <nav className="desktop-menu" aria-label="Primary navigation">
                    <ul className="navbar-menu">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    className={`nav-link ${activeSection === link.href.substring(1) ? 'active' : ''}`}
                                    onClick={() => handleLinkClick(link)}
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                        <li>
                            <a
                                href="/Ayush_Srivastava_Resume.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="nav-resume-btn"
                                onClick={() => trackClick('Resume PDF', 'navbar')}
                            >
                                <FileDown size={14} />
                                <span>Resume</span>
                            </a>
                        </li>
                    </ul>
                </nav>

                <button
                    className="mobile-menu-toggle"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle menu"
                    aria-expanded={isMobileMenuOpen}
                >
                    {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {isMobileMenuOpen && (
                <div className="mobile-menu">
                    <ul className="mobile-nav-list">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    className={`mobile-nav-link ${activeSection === link.href.substring(1) ? 'active' : ''}`}
                                    onClick={() => handleLinkClick(link)}
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                        <li>
                            <a
                                href="/Ayush_Srivastava_Resume.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mobile-nav-link"
                                onClick={() => {
                                    setIsMobileMenuOpen(false);
                                    trackClick('Resume PDF', 'navbar_mobile');
                                }}
                            >
                                Resume (PDF)
                            </a>
                        </li>
                    </ul>
                </div>
            )}
        </header>
    );
};

export default Navbar;
