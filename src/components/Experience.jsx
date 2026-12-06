import React from 'react';
import { Briefcase, Database, Eye, FlaskConical, Calendar, MapPin } from 'lucide-react';
import './Experience.css';

const Experience = () => {
    const experiences = [
        {
            icon: <Briefcase size={16} />,
            company: 'Street Surge',
            role: 'Software Development Engineer',
            period: '07/2025 – Present',
            location: 'Gurugram, India',
            type: 'Full-Time',
            achievements: [
                'Resolved OutOfMemory crashes in a high-scale GIS routing engine by implementing Spring Data JPA Projections and Jackson zero-allocation streaming, reducing heap footprint from 1.5GB to 60MB (>95%) and improving P90 API burst latency by 13.3x (68.5s to 5.1s).',
                'Built the Schedio transit scheduling suite using Spring Boot and React, leveraging Timefold solvers and OR-Tools to automate vehicle routing, reducing manual scheduling cycles by over 75% and optimizing multi-depot fleet assignments.',
                'Developed FLUX, a multi-tenant geospatial platform featuring dual-level Role-Based Access Control (RBAC) and a dynamic billing engine, integrating a Python microservice backend with a React/TypeScript frontend.',
                'Consolidated 10+ Java and Python microservices onto a single AWS EC2 instance using Docker and NGINX with HTTP/2 and GZIP compression to reduce network payloads by 82%, while enforcing strict CI/CD pipelines.',
                'Fortified system reliability by engineering comprehensive unit and integration test suites using JUnit and Mockito, ensuring robust code coverage and preventing regression issues across 3 core production modules.'
            ]
        },
        {
            icon: <Database size={16} />,
            company: 'Street Surge',
            role: 'Data Scientist & Machine Learning Intern',
            period: '02/2025 – 06/2025',
            location: 'Pune, India',
            type: 'Internship',
            achievements: [
                'Engineered scalable Python ETL pipelines to extract, process, and load 10TB+ of raw spatial GPS telemetry data into Google BigQuery for downstream analytics.',
                'Automated batch data workflows, reducing the overall processing pipeline time from 15 hours to 6 hours (a 60% reduction).'
            ]
        },
        {
            icon: <Eye size={16} />,
            company: 'Pre-School AI Surveillance',
            role: 'AI & Computer Vision Engineer',
            period: 'Freelance',
            location: 'Remote, India',
            type: 'Freelance',
            achievements: [
                'Designed and delivered an AI-powered computer vision surveillance system for a pre-school to monitor classroom and campus safety feeds in real time.',
                'Built automated detection and alerting pipelines using Python and Computer Vision models to flag safety anomalies and notify staff promptly.'
            ]
        },
        {
            icon: <FlaskConical size={16} />,
            company: 'Cere Labs',
            role: 'Software Engineer Intern',
            period: '06/2024 – 08/2024',
            location: 'Mumbai, India',
            type: 'Internship',
            achievements: [
                'Engineered an automated Python testing framework utilizing pytest to systematically validate over 1,200 system prompts.',
                'Developed vector-search indexing workflows using FAISS and OpenAI embeddings, significantly reducing large database retrieval latency by 45%.'
            ]
        }
    ];

    return (
        <section id="experience" className="section experience">
            <div className="container">
                <div className="section-header">
                    <span className="section-eyebrow">02 / Career</span>
                    <h2 className="section-title">Experience</h2>
                    <p className="section-description">
                        Production backend engineering, spatial optimization, data pipelines, and freelance computer vision.
                    </p>
                </div>

                <div className="exp-list">
                    {experiences.map((exp, idx) => (
                        <article key={idx} className="bento-tile exp-row">
                            <div className="exp-left">
                                <div className="exp-meta-line">
                                    <Calendar size={13} className="exp-meta-icon" />
                                    <span className="exp-period mono">{exp.period}</span>
                                </div>
                                <div className="exp-meta-line">
                                    <MapPin size={13} className="exp-meta-icon" />
                                    <span className="exp-location">{exp.location}</span>
                                </div>
                                <span className={`exp-type mono ${exp.type === 'Full-Time' ? 'active' : ''}`}>
                                    {exp.icon}
                                    <span>{exp.type}</span>
                                </span>
                            </div>

                            <div className="exp-right">
                                <div className="exp-title-group">
                                    <h3 className="exp-role">{exp.role}</h3>
                                    <span className="exp-company">{exp.company}</span>
                                </div>

                                <ul className="exp-bullets">
                                    {exp.achievements.map((item, bIdx) => (
                                        <li key={bIdx}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
