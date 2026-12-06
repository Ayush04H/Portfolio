import React from 'react';
import { GraduationCap } from 'lucide-react';
import './Education.css';

const Education = () => {
    const coursework = [
        'Data Structures & Algorithms',
        'Operating Systems',
        'DBMS',
        'System Design'
    ];

    return (
        <section id="education" className="section education">
            <div className="container">
                <div className="section-header">
                    <span className="section-eyebrow">05 / Academics</span>
                    <h2 className="section-title">Education</h2>
                </div>

                <div className="bento-tile edu-row">
                    <div className="edu-left">
                        <div className="edu-badge-row">
                            <GraduationCap size={16} className="edu-icon" />
                            <span className="edu-period mono">09/2021 – 06/2025</span>
                        </div>
                        <span className="edu-location">Pune, India</span>
                        <span className="edu-cgpa mono">CGPA 8.90 / 10.00</span>
                    </div>

                    <div className="edu-right">
                        <h3 className="edu-degree">Bachelor of Technology (BTech), Computer Science and Engineering</h3>
                        <p className="edu-institution">Bharati Vidyapeeth University College of Engineering</p>

                        <div className="edu-coursework">
                            <span className="coursework-lbl mono">Coursework:</span>
                            <div className="coursework-tags">
                                {coursework.map((c, idx) => (
                                    <span key={idx} className="coursework-tag mono">{c}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;
