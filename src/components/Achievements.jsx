import React from 'react';
import { Award, Code, Trophy, Users, ArrowUpRight } from 'lucide-react';
import { trackOutbound } from '../utils/analytics';
import './Achievements.css';

const Achievements = () => {
    const achievements = [
        {
            icon: <Code size={18} />,
            title: 'ACES Coding Challenge Finalist',
            description: 'Finalist in the ACES Coding Challenge, ranking among the top competitors out of over 250 students.'
        },
        {
            icon: <Code size={18} />,
            title: 'AICTE Hackathon',
            description: 'Cleared Group Stages of the AICTE Computer Science Hackathon.'
        },
        {
            icon: <Users size={18} />,
            title: 'EPST Head & Active Member',
            description: 'EPST Head and Active Member at ITSA (Information Technology Students\' Association).'
        },
        {
            icon: <Trophy size={18} />,
            title: 'Volleyball Tournaments',
            description: 'Competed in over 10 volleyball tournaments, winning 3 gold medals, 1 silver, and 2 personal awards.'
        }
    ];

    const certifications = [
        {
            name: 'Database Structures and Management with MySQL',
            issuer: 'Coursera',
            link: 'https://coursera.org/share/982cbbdd0a3455f86ccc34eb4f06559b'
        },
        {
            name: 'MLOps Bootcamp: Mastering AI Operations',
            issuer: 'Udemy',
            link: 'https://www.udemy.com/course/mlops-bootcamp-mastering-ai-operations-for-success-aiops/'
        }
    ];

    return (
        <section id="achievements" className="section achievements">
            <div className="container">
                <div className="section-header">
                    <span className="section-eyebrow">06 / Recognition</span>
                    <h2 className="section-title">Achievements &amp; Certifications</h2>
                </div>

                <div className="ach-grid">
                    {achievements.map((item, i) => (
                        <div key={i} className="bento-tile ach-card">
                            <div className="ach-icon-wrap">{item.icon}</div>
                            <div>
                                <h3 className="ach-title">{item.title}</h3>
                                <p className="ach-desc">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="cert-block">
                    <h3 className="cert-heading mono">Certifications</h3>
                    <div className="cert-list">
                        {certifications.map((cert, i) => (
                            <a
                                key={i}
                                href={cert.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bento-tile cert-row"
                                onClick={() => trackOutbound(cert.link, `cert_verify_${cert.issuer}_${cert.name}`)}
                            >
                                <div className="cert-left">
                                    <Award size={17} className="cert-icon" />
                                    <div>
                                        <span className="cert-name">{cert.name}</span>
                                        <span className="cert-issuer mono">{cert.issuer}</span>
                                    </div>
                                </div>
                                <span className="cert-verify mono">
                                    Verify <ArrowUpRight size={14} />
                                </span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Achievements;
