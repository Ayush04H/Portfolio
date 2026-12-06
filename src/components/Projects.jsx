import React, { useState } from 'react';
import { ArrowUpRight, Github, X, Layers, Route, FileText, ShieldCheck } from 'lucide-react';
import { trackClick, trackOutbound } from '../utils/analytics';
import './Projects.css';

const Projects = () => {
    const [selected, setSelected] = useState(null);

    const projects = [
        {
            icon: <Route size={17} />,
            featured: true,
            title: 'Fleet Optimization',
            badge: 'Distributed Systems · Featured',
            description: 'Distributed backend and real-time telemetry platform processing live vehicle updates and high-concurrency booking validations.',
            features: [
                'Distributed backend processing simulated telemetry data via bidirectional WebSockets (<100ms latency for 500+ active connections).',
                'Concurrent booking-validation engine using database transaction isolation and row-level locking across 1,000+ simultaneous requests.'
            ],
            tech: ['Spring Boot', 'PostgreSQL', 'WebSockets', 'React'],
            link: 'https://fleet-optimization.ayushprojects.space/',
            github: 'https://github.com/Ayush04H/Fleet-Optimization',
            arch: {
                throughput: '1,000+ Concurrent Req',
                latency: '< 100ms WebSocket',
                database: 'PostgreSQL Row-Locking',
                impact: '500+ Active Streams'
            }
        },
        {
            icon: <FileText size={17} />,
            featured: false,
            title: 'LLM Doc Summarizer',
            badge: 'GenAI & Async API',
            description: 'Scalable FastAPI microservice with asynchronous document summarization endpoints and automated multi-stage Docker CI/CD.',
            features: [
                'Scalable FastAPI microservice with async endpoints handling up to 50 concurrent requests without thread blocking.',
                'Automated CI/CD pipeline via GitHub Actions and multi-stage Docker builds, reducing container image size by >40% and deploy time to <4 min.'
            ],
            tech: ['Python', 'FastAPI', 'Docker', 'React', 'GitHub Actions'],
            link: null,
            github: 'https://github.com/Ayush04H/LLM-Doc-Summarizer',
            arch: {
                throughput: '50 Concurrent Async',
                latency: 'Non-Blocking I/O',
                database: 'Multi-Stage Docker',
                impact: '< 4 Min CI/CD Deploy'
            }
        },
        {
            icon: <ShieldCheck size={17} />,
            featured: false,
            title: 'Pre-School AI Surveillance',
            badge: 'Freelance · Computer Vision',
            description: 'Freelance AI-powered computer vision surveillance and safety monitoring system built for a pre-school environment.',
            features: [
                'Real-time camera stream inference for campus and classroom safety monitoring with automated zone-boundary alerts.',
                'Lightweight Python & FastAPI backend built for low-latency alert dispatch on edge/local hardware.'
            ],
            tech: ['Python', 'Computer Vision', 'OpenCV / YOLO', 'FastAPI'],
            link: null,
            github: null,
            arch: {
                throughput: 'Real-Time RTSP Feeds',
                latency: 'Low-Latency Inference',
                database: 'Event Alert Logs',
                impact: 'Automated Safety Alerts'
            }
        }
    ];

    return (
        <section id="projects" className="section projects">
            <div className="container">
                <div className="section-header">
                    <span className="section-eyebrow">03 / Selected Work</span>
                    <h2 className="section-title">Projects</h2>
                    <p className="section-description">
                        Distributed backend platforms, asynchronous microservices, and applied computer vision systems.
                    </p>
                </div>

                <div className="projects-bento-grid">
                    {projects.map((p, i) => (
                        <article
                            key={i}
                            className={`bento-tile project-card ${p.featured ? 'project-featured' : ''}`}
                        >
                            <div className="proj-header">
                                <div className="proj-badge-group">
                                    <span className="proj-icon-well">{p.icon}</span>
                                    <span className="proj-badge mono">{p.badge}</span>
                                </div>
                                <button
                                    type="button"
                                    className="arch-trigger"
                                    onClick={() => {
                                        trackClick('View Architecture', 'projects', { project_title: p.title });
                                        setSelected(p);
                                    }}
                                >
                                    <Layers size={13} />
                                    <span>Specs</span>
                                </button>
                            </div>

                            <h3 className="proj-title">{p.title}</h3>
                            <p className="proj-desc">{p.description}</p>

                            <ul className="proj-features">
                                {p.features.map((f, fi) => (
                                    <li key={fi}>{f}</li>
                                ))}
                            </ul>

                            {p.featured && (
                                <div className="proj-featured-metrics">
                                    <div className="pf-metric">
                                        <span className="pf-val mono">{p.arch.throughput}</span>
                                        <span className="pf-lbl">Load Tested</span>
                                    </div>
                                    <div className="pf-metric">
                                        <span className="pf-val mono">{p.arch.latency}</span>
                                        <span className="pf-lbl">Streaming SLA</span>
                                    </div>
                                    <div className="pf-metric">
                                        <span className="pf-val mono">{p.arch.impact}</span>
                                        <span className="pf-lbl">Concurrency</span>
                                    </div>
                                </div>
                            )}

                            <div className="proj-footer">
                                <div className="proj-tech">
                                    {p.tech.map((t, ti) => (
                                        <span key={ti} className="tech-chip mono">{t}</span>
                                    ))}
                                </div>

                                {(p.link || p.github) && (
                                    <div className="proj-links">
                                        {p.link && (
                                            <a
                                                href={p.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="proj-link proj-link-primary"
                                                onClick={() => trackOutbound(p.link, `project_live_${p.title}`)}
                                            >
                                                <span>Live Demo</span>
                                                <ArrowUpRight size={14} />
                                            </a>
                                        )}
                                        {p.github && (
                                            <a
                                                href={p.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="proj-link"
                                                onClick={() => trackOutbound(p.github, `project_github_${p.title}`)}
                                            >
                                                <Github size={14} />
                                                <span>Source</span>
                                            </a>
                                        )}
                                    </div>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            {selected && (
                <div className="modal-overlay" onClick={() => setSelected(null)}>
                    <div className="bento-tile modal-panel" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true">
                        <div className="modal-head">
                            <div>
                                <span className="modal-sub mono">System Specifications</span>
                                <h3 className="modal-title">{selected.title}</h3>
                            </div>
                            <button type="button" className="modal-close" onClick={() => setSelected(null)} aria-label="Close modal">
                                <X size={18} />
                            </button>
                        </div>

                        <div className="modal-metrics">
                            <div className="metric-tile">
                                <span className="metric-lbl mono">Throughput</span>
                                <span className="metric-val">{selected.arch.throughput}</span>
                            </div>
                            <div className="metric-tile">
                                <span className="metric-lbl mono">Latency SLA</span>
                                <span className="metric-val">{selected.arch.latency}</span>
                            </div>
                            <div className="metric-tile">
                                <span className="metric-lbl mono">Data / Infra</span>
                                <span className="metric-val">{selected.arch.database}</span>
                            </div>
                            <div className="metric-tile">
                                <span className="metric-lbl mono">Outcome</span>
                                <span className="metric-val">{selected.arch.impact}</span>
                            </div>
                        </div>

                        {(selected.link || selected.github) && (
                            <div className="modal-footer">
                                {selected.link && (
                                    <a
                                        href={selected.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-primary"
                                        onClick={() => trackOutbound(selected.link, `modal_live_${selected.title}`)}
                                    >
                                        <span>Live Demo</span>
                                        <ArrowUpRight size={15} />
                                    </a>
                                )}
                                {selected.github && (
                                    <a
                                        href={selected.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-secondary"
                                        onClick={() => trackOutbound(selected.github, `modal_github_${selected.title}`)}
                                    >
                                        <Github size={15} />
                                        <span>View Code</span>
                                    </a>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </section>
    );
};

export default Projects;
