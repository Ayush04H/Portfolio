import React from 'react';
import { Code2, Layers, Database, Cloud } from 'lucide-react';
import './Skills.css';

const Skills = () => {
    const skillCategories = [
        {
            icon: <Code2 size={17} />,
            category: 'Languages',
            skills: ['Java', 'Python', 'SQL', 'JavaScript', 'TypeScript', 'Bash']
        },
        {
            icon: <Layers size={17} />,
            category: 'Frameworks & Libraries',
            skills: ['Spring Boot', 'REST APIs', 'JPA / Hibernate', 'FastAPI', 'React', 'JUnit', 'Mockito']
        },
        {
            icon: <Database size={17} />,
            category: 'Databases & Caching',
            skills: ['PostgreSQL', 'PostGIS', 'Redis', 'AWS RDS', 'BigQuery']
        },
        {
            icon: <Cloud size={17} />,
            category: 'Infrastructure & DevOps',
            skills: ['AWS (EC2, Cognito, CloudWatch)', 'Docker', 'NGINX', 'GitHub Actions', 'CI/CD']
        }
    ];

    return (
        <section id="skills" className="section skills">
            <div className="container">
                <div className="section-header">
                    <span className="section-eyebrow">04 / Stack</span>
                    <h2 className="section-title">Technical Skills</h2>
                    <p className="section-description">
                        Core languages, frameworks, spatial databases, and cloud infrastructure used in production.
                    </p>
                </div>

                <div className="skills-grid">
                    {skillCategories.map((cat, i) => (
                        <div key={i} className="bento-tile skill-card">
                            <div className="skill-card-head">
                                <span className="skill-icon">{cat.icon}</span>
                                <h3 className="cat-title">{cat.category}</h3>
                            </div>
                            <div className="skills-pills">
                                {cat.skills.map((s, si) => (
                                    <span key={si} className="skill-pill mono">{s}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
