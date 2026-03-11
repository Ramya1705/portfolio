import React from 'react';
import { Briefcase, Calendar, ChevronRight } from 'lucide-react';

const Experience = () => {
    const experiences = [
        {
            role: 'Full-Stack Developer',
            company: 'AppDost IT Solutions',
            project: 'DoctorG - Hospital Management System',
            period: 'Nov 2025 - Jan 2026',
            description: [
                'Engineered a full-stack Hospital Management System with role-based access for Admin, Doctors, and hospital.',
                'Secured authentication and dashboard-based authorization, reducing unauthorized access risks by 40%.',
                'Developed application modules using IntelliJ IDEA, integrating React.js frontend with a PostgreSQL database.'
            ],
            skills: ['React.js', 'PostgreSQL', 'Java', 'Full-Stack Setup']
        },
        {
            role: 'AI-Powered Security Agent Intern',
            company: 'AICTE IDEALAB',
            project: 'Deep Reinforcement Learning',
            period: 'Apr 2025 – Jul 2025',
            description: [
                'Developed a real-time DRL cybersecurity model to detect DDoS attacks, improving detection precision by 25%.',
                'Analyzed 10K+ network flow records to optimize PPO algorithms, reducing false positives by 20%.',
                'Collaborated with a 4-member technical team to document workflows and present findings to faculty evaluators.'
            ],
            skills: ['Deep Reinforcement Learning (DRL)', 'Cybersecurity', 'Python', 'PPO']
        },
        {
            role: 'Machine Learning Intern',
            company: '1M1B Green Internship',
            project: 'Gamified Sustainability App',
            period: 'May 2025 – Jun 2025',
            description: [
                'Architected a gamified sustainability solution with ML activity tracking, boosting prototype engagement by 30%.',
                'Examined surveys from 20+ stakeholders to identify key motivators and inform design recommendations.',
                'Presented research insights to mentors, demonstrating effective data storytelling and stakeholder communication.'
            ],
            skills: ['Machine Learning', 'Data Analysis', 'Tableau', 'UX Design']
        }
    ];

    return (
        <section id="experience" className="section-container relative">
            <div className="reveal">
                <h2 className="heading-lg mb-16">Professional Experience</h2>

                <div className="relative max-w-4xl mx-auto" style={{ borderLeft: '1px solid var(--card-border)', paddingLeft: '2.5rem' }}>

                    {experiences.map((exp, index) => (
                        <div key={index} className="relative mb-14 last:mb-0 group">
                            {/* Refined Timeline Node - Elegant Ring */}
                            <div className="absolute -left-[2.85rem] top-1.5 w-[1.2rem] h-[1.2rem] rounded-full bg-bg-primary border-2 border-slate-600 group-hover:border-accent transition-colors duration-300 flex items-center justify-center" style={{ left: '-2.85rem', top: '0.375rem', width: '1.2rem', height: '1.2rem', borderRadius: '50%', backgroundColor: 'var(--bg-primary)', border: '2px solid #475569', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <div className="w-1.5 h-1.5 rounded-full bg-slate-400 group-hover:bg-accent transition-colors duration-300" style={{ width: '0.375rem', height: '0.375rem', borderRadius: '50%', backgroundColor: '#94a3b8' }}></div>
                            </div>

                            <div className="glass-panel" style={{ position: 'relative' }}>

                                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-5">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-50 mb-1 tracking-tight">
                                            {exp.role}
                                        </h3>
                                        <div className="text-sky-400 font-medium flex items-center gap-2 text-sm" style={{ color: '#38bdf8', fontSize: '0.875rem' }}>
                                            <Briefcase size={15} />
                                            <span className="font-semibold">{exp.company}</span>
                                            <span className="text-slate-500">•</span>
                                            <span className="text-slate-400 italic">{exp.project}</span>
                                        </div>
                                    </div>

                                    <div className="inline-flex items-center gap-1.5 shrink-0 text-slate-400 text-sm font-medium" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', color: '#94a3b8', fontSize: '0.875rem', fontWeight: 500 }}>
                                        <Calendar size={14} />
                                        {exp.period}
                                    </div>
                                </div>

                                <ul className="text-slate-300 leading-relaxed mb-6 space-y-3" style={{ listStyleType: 'none', padding: 0, color: '#cbd5e1' }}>
                                    {exp.description.map((desc, i) => (
                                        <li key={i} className="flex gap-3 text-[0.95rem]">
                                            <ChevronRight size={16} className="text-sky-500 shrink-0 mt-1 opacity-70" style={{ color: '#0ea5e9' }} />
                                            <span>{desc}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/50" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', paddingTop: '1rem', borderTop: '1px solid rgba(30, 41, 59, 0.5)' }}>
                                    {exp.skills.map((skill, i) => (
                                        <span key={i} className="skill-tag">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default Experience;
