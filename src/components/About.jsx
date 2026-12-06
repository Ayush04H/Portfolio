import React from 'react';
import { Server, Map, Cloud, Eye } from 'lucide-react';
import './About.css';

const About = () => {
    const pillars = [
        {
            icon: <Server size={18} />,
            title: 'Distributed Backend',
            desc: 'Spring Boot, FastAPI, JPA optimization & zero-allocation streaming.'
        },
        {
            icon: <Map size={18} />,
            title: 'GIS & Routing Solvers',
            desc: 'PostGIS spatial queries, Timefold & OR-Tools fleet scheduling.'
        },
        {
            icon: <Cloud size={18} />,
            title: 'AWS & DevOps',
            desc: 'EC2, RDS, Cognito, Docker, NGINX HTTP/2 & GitHub Actions CI/CD.'
        },
        {
            icon: <Eye size={18} />,
            title: 'Applied AI & CV',
            desc: 'FAISS vector search, pytest LLM evals & real-time CV surveillance.'
        }
    ];

    return (
        <section id="about" className="section about">
            <div className="container">
                <div className="section-header">
                    <span className="section-eyebrow">01 / Profile</span>
                    <h2 className="section-title">Engineering Focus</h2>
                </div>

                <div className="about-bento-grid">
                    <div className="bento-tile about-prose-tile">
                        <p>
                            I'm a <strong>Software Development Engineer</strong> with 1.5 years of experience
                            architecting scalable backend platforms, spatial analytics tools, and transit optimization engines.
                        </p>
                        <p>
                            At <strong>Street Surge</strong>, I specialize in solving high-scale performance and routing
                            bottlenecks—cutting GIS engine heap usage by over 95% (1.5GB to 60MB), building the
                            <strong> Schedio</strong> Timefold/OR-Tools scheduling suite, and consolidating 10+ microservices
                            onto AWS EC2 with Docker and NGINX.
                        </p>
                        <p>
                            Outside of core backend engineering, I've built automated LLM evaluation frameworks at
                            <strong> Cere Labs</strong> and delivered a freelance <strong>Pre-School AI Surveillance</strong> computer
                            vision system.
                        </p>
                    </div>

                    <div className="about-pillars-grid">
                        {pillars.map((p, idx) => (
                            <div key={idx} className="bento-tile pillar-tile">
                                <div className="pillar-icon">{p.icon}</div>
                                <h3 className="pillar-title">{p.title}</h3>
                                <p className="pillar-desc">{p.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
