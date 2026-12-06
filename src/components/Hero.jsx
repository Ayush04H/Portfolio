import React, { useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, ArrowUpRight, FileDown, Cpu, Activity, MapPin } from 'lucide-react';
import gsap from 'gsap';
import { trackClick, trackOutbound } from '../utils/analytics';
import './Hero.css';

const Hero = () => {
    const heroRef = useRef(null);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const ctx = gsap.context(() => {
            gsap.from('.hero-bento-item', {
                opacity: 0,
                scale: 0.97,
                y: 16,
                duration: 0.45,
                stagger: { each: 0.08, from: 'start', grid: 'auto' },
                ease: 'power2.out'
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="home" className="hero" ref={heroRef}>
            <div className="container">
                <div className="hero-bento-grid">
                    {/* Main Hero Tile (8 cols) */}
                    <div className="bento-tile hero-main-tile hero-bento-item">
                        <div className="hero-status">
                            <span className="status-dot" />
                            <span className="mono">SDE @ Street Surge · Gurugram, India</span>
                        </div>

                        <h1 className="hero-title">Ayush Srivastava</h1>

                        <p className="hero-subtitle">
                            Software Development Engineer with <strong>1.5 years</strong> of experience building
                            scalable backend platforms, spatial analytics tools, and transit optimization engines
                            in <strong>Java (Spring Boot)</strong>, <strong>Python</strong>, and <strong>AWS</strong>.
                        </p>

                        <div className="hero-actions">
                            <a
                                href="#contact"
                                className="btn btn-primary"
                                onClick={() => trackClick('Get In Touch', 'hero')}
                            >
                                Get in touch
                            </a>
                            <a
                                href="#projects"
                                className="btn btn-secondary"
                                onClick={() => trackClick('View Projects', 'hero')}
                            >
                                View projects
                            </a>
                            <a
                                href="/Ayush_Srivastava_Resume.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-outline"
                                onClick={() => trackClick('Download Resume', 'hero')}
                            >
                                <FileDown size={15} />
                                <span>Resume</span>
                            </a>
                        </div>

                        <div className="hero-links">
                            <a
                                href="https://github.com/Ayush04H"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hero-text-link"
                                onClick={() => trackOutbound('https://github.com/Ayush04H', 'hero_social_github')}
                            >
                                <Github size={15} />
                                <span>GitHub</span>
                                <ArrowUpRight size={13} />
                            </a>
                            <a
                                href="https://www.linkedin.com/in/ayush-srivastava-aks04102002"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hero-text-link"
                                onClick={() => trackOutbound('https://www.linkedin.com/in/ayush-srivastava-aks04102002', 'hero_social_linkedin')}
                            >
                                <Linkedin size={15} />
                                <span>LinkedIn</span>
                                <ArrowUpRight size={13} />
                            </a>
                            <a
                                href="mailto:ayush050419@gmail.com"
                                className="hero-text-link"
                                onClick={() => trackOutbound('mailto:ayush050419@gmail.com', 'hero_social_email')}
                            >
                                <Mail size={15} />
                                <span>ayush050419@gmail.com</span>
                            </a>
                        </div>
                    </div>

                    {/* Right Column Bento Stack (4 cols) */}
                    <div className="hero-side-stack">
                        <div className="bento-tile hero-kpi-tile hero-bento-item">
                            <div className="kpi-head">
                                <Activity size={16} className="kpi-icon" />
                                <span className="kpi-tag mono">Production Impact</span>
                            </div>
                            <div className="kpi-pair">
                                <div>
                                    <span className="kpi-val mono">&gt;95%</span>
                                    <span className="kpi-lbl">Heap Cut (1.5GB → 60MB)</span>
                                </div>
                                <div>
                                    <span className="kpi-val mono">13.3x</span>
                                    <span className="kpi-lbl">P90 Latency (68.5s → 5.1s)</span>
                                </div>
                            </div>
                        </div>

                        <div className="bento-tile hero-kpi-tile hero-bento-item">
                            <div className="kpi-head">
                                <Cpu size={16} className="kpi-icon" />
                                <span className="kpi-tag mono">Systems &amp; Scale</span>
                            </div>
                            <div className="kpi-pair">
                                <div>
                                    <span className="kpi-val mono">10TB+</span>
                                    <span className="kpi-lbl">Spatial GPS ETL</span>
                                </div>
                                <div>
                                    <span className="kpi-val mono">82%</span>
                                    <span className="kpi-lbl">Payload Cut (HTTP/2)</span>
                                </div>
                            </div>
                        </div>

                        <div className="bento-tile hero-loc-tile hero-bento-item">
                            <MapPin size={15} className="kpi-icon" />
                            <span className="mono">Gurugram, India · Open to Backend / SDE Roles</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
