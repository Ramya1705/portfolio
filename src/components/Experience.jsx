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

                <div className="relative max-w-4xl mx-auto border-l border-slate-700/50 pl-6 md:pl-10 ml-4 md:ml-auto">

                    {experiences.map((exp, index) => (
                        <div key={index} className="relative mb-12 md:mb-14 last:mb-0 group">
                            {/* Refined Timeline Node - Elegant Ring */}
                            <div className="absolute -left-[2.15rem] md:-left-[3.15rem] top-1.5 w-5 h-5 rounded-full bg-slate-900 border-2 border-slate-600 group-hover:border-sky-400 transition-colors duration-300 flex items-center justify-center">
                                <div className="w-2 h-2 rounded-full bg-slate-400 group-hover:bg-sky-400 transition-colors duration-300"></div>
                            </div>

                            <div className="glass-panel p-6 md:p-8 border border-slate-800">

                                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 md:gap-4 mb-5">
                                    <div>
                                        <h3 className="text-lg md:text-xl font-bold text-slate-50 mb-1.5 tracking-tight">
                                            {exp.role}
                                        </h3>
                                        <div className="text-sky-400 font-medium flex flex-wrap items-center gap-2 text-sm">
                                            <Briefcase size={15} className="shrink-0" />
                                            <span className="font-semibold">{exp.company}</span>
                                            <span className="text-slate-500 hidden sm:inline">•</span>
                                            <span className="text-slate-400 italic w-full sm:w-auto">{exp.project}</span>
                                        </div>
                                    </div>

                                    <div className="inline-flex items-center gap-1.5 shrink-0 text-slate-400 text-sm font-medium mt-1 md:mt-0">
                                        <Calendar size={14} />
                                        {exp.period}
                                    </div>
                                </div>

                                <ul className="text-slate-300 leading-relaxed mb-6 space-y-3">
                                    {exp.description.map((desc, i) => (
                                        <li key={i} className="flex gap-3 text-sm md:text-[0.95rem] items-start">
                                            <ChevronRight size={16} className="text-sky-500 shrink-0 mt-1 opacity-70" />
                                            <span>{desc}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/50">
                                    {exp.skills.map((skill, i) => (
                                        <span key={i} className="px-3 py-1 bg-slate-900 border border-slate-800 rounded-md text-sky-400 font-mono text-xs">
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
