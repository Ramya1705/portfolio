import React from 'react';
import { Database, Code2, Cpu, Wrench } from 'lucide-react';

const Skills = () => {
    const skillCategories = [
        {
            title: 'Programming Languages',
            icon: <Code2 className="text-sky-400" size={20} />,
            skills: ['Python', 'C', 'Java', 'JavaScript', 'SQL']
        },
        {
            title: 'Frameworks & Libraries',
            icon: <Cpu className="text-indigo-400" size={20} />,
            skills: ['MERN Stack', 'React.js', 'Node.js', 'Express.js', 'Flask']
        },
        {
            title: 'Databases & Tools',
            icon: <Database className="text-emerald-400" size={20} />,
            skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'GitHub', 'Figma', 'Tableau', 'IntelliJ IDEA']
        },
        {
            title: 'Core Competencies',
            icon: <Wrench className="text-amber-400" size={20} />,
            skills: ['Machine Learning', 'Deep Reinforcement Learning', 'DSA', 'DBMS', 'UI/UX Design', 'Generative AI']
        }
    ];

    return (
        <section id="skills" className="section-container relative">
            <div className="reveal">
                <h2 className="heading-lg text-center block mx-auto mb-12 md:mb-16">Technical Proficiency</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
                    {skillCategories.map((category, index) => (
                        <div key={index} className="glass-panel group p-8 md:p-10">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6 md:mb-8">
                                <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center shrink-0 shadow-inner">
                                    {category.icon}
                                </div>
                                <h3 className="text-xl font-bold text-slate-100 tracking-tight">{category.title}</h3>
                            </div>

                            <div className="flex flex-wrap gap-2.5">
                                {category.skills.map((skill, i) => (
                                    <span
                                        key={i}
                                        className="px-3.5 py-1.5 rounded-md bg-slate-900/80 border border-slate-800 text-slate-300 font-mono text-[13px] hover:border-sky-500/50 hover:text-sky-400 transition-all duration-300 cursor-default shadow-sm"
                                    >
                                        {skill}
                                    </span>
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
