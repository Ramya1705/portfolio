import React from 'react';
import { ExternalLink, Github, Layers, ShieldCheck, Gamepad2, BrainCircuit } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: 'Generative Timetable Optimizer',
            description: 'Engineered an automated scheduling system utilizing constraint optimization and generative algorithms. Successfully processed extensive academic CSV data, reducing manual administrative effort by 90% while ensuring zero scheduling conflicts.',
            tech: ['Python', 'Pandas', 'Node.js', 'React', 'Generative AI'],
            github: '#',
            live: '#',
            icon: <Layers size={22} className="text-indigo-400" />
        },
        {
            title: 'Real-Time Edge Computer Vision',
            description: 'Developed a high-precision live video detection system deploying YOLO-vX models for road hazard identification. Optimized inference pipelines achieved real-time speeds, ensuring reliable depth estimation for pothole detection in varying lighting.',
            tech: ['Python', 'YOLO', 'OpenCV', 'Edge AI'],
            github: '#',
            live: '#',
            icon: <ShieldCheck size={22} className="text-sky-400" />
        },
        {
            title: 'DeepFace Identification Matrix',
            description: 'Architected robust facial recognition software engineered to identify missing individuals from highly degraded or unclear image states. Attained 85% accuracy by implementing advanced data augmentation and Deep Learning age progression vectors.',
            tech: ['Deep Learning', 'Age Progression', 'OpenCV', 'InsightFace'],
            github: '#',
            live: '#',
            icon: <BrainCircuit size={22} className="text-purple-400" />
        },
        {
            title: 'ML-Driven Financial Forecasting',
            description: 'Constructed an ML-powered expense tracker. It builds robust time-series forecasts to predict user expenditure patterns over 30 and 90-day intervals, delivering visualizations that helped reduced test-user overspending by nearly 15%.',
            tech: ['Python', 'Scikit-learn', 'Time-Series', 'Matplotlib'],
            github: '#',
            live: '#',
            icon: <Layers size={22} className="text-emerald-400" />
        }
    ];

    return (
        <section id="projects" className="section-container">
            <div className="reveal">
                <h2 className="heading-lg mb-12">Featured Engineering</h2>

                <div className="grid grid-2 gap-8 lg:gap-10">
                    {projects.map((project, index) => (
                        <div key={index} className="glass-panel group relative flex flex-col h-full overflow-hidden transition-all duration-300 hover:border-sky-400/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-900/10" style={{ display: 'flex', flexDirection: 'column', height: '100%', borderColor: 'var(--card-border)', background: 'var(--card-bg)' }}>

                            <div className="flex justify-between items-start mb-6">
                                {/* Refined Icon Block */}
                                <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700/50" style={{ padding: '0.75rem', backgroundColor: 'rgba(30, 41, 59, 0.5)', borderRadius: '0.5rem', border: '1px solid rgba(51, 65, 85, 0.5)' }}>
                                    {project.icon}
                                </div>
                                <div className="flex gap-3">
                                    {project.github && (
                                        <a href={project.github} className="text-slate-400 hover:text-sky-400 transition-colors p-1" style={{ color: '#94a3b8', transition: 'color 0.2s', padding: '0.25rem' }}>
                                            <Github size={20} />
                                        </a>
                                    )}
                                    {project.live && (
                                        <a href={project.live} className="text-slate-400 hover:text-sky-400 transition-colors p-1" style={{ color: '#94a3b8', transition: 'color 0.2s', padding: '0.25rem' }}>
                                            <ExternalLink size={20} />
                                        </a>
                                    )}
                                </div>
                            </div>

                            {/* Improved Typography Hierarchy */}
                            <h3 className="text-xl font-bold text-slate-50 mb-3 group-hover:text-sky-400 transition-colors tracking-tight">
                                {project.title}
                            </h3>

                            <p className="text-slate-400 mb-8 flex-grow leading-relaxed font-light text-[0.95rem]" style={{ color: '#94a3b8', marginBottom: '2rem', flexGrow: 1, lineHeight: 1.625, fontWeight: 300, fontSize: '0.95rem' }}>
                                {project.description}
                            </p>

                            <div className="pt-5 mt-auto border-t border-slate-800" style={{ paddingTop: '1.25rem', marginTop: 'auto', borderTop: '1px solid #1e293b' }}>
                                <div className="flex flex-wrap gap-2 text-sm font-mono text-slate-400" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.8125rem', fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>
                                    {project.tech.map((tech, i) => (
                                        <span key={i} className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 group-hover:border-slate-700 transition-colors" style={{ padding: '0.25rem 0.625rem', borderRadius: '0.25rem', backgroundColor: '#0f172a', border: '1px solid #1e293b' }}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Call to action for more projects */}
                <div className="mt-12 text-center">
                    <a href="https://github.com/Ramya1705" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-slate-400 hover:text-sky-400 font-mono text-sm transition-colors border-b border-transparent hover:border-sky-400 pb-1" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#94a3b8', fontFamily: 'var(--font-mono)', fontSize: '0.875rem', transition: 'all 0.2s', paddingBottom: '0.25rem' }}>
                        View Full Github Archive <ChevronRight size={16} />
                    </a>
                </div>
            </div>
        </section>
    );
};

// Also needed for the link icon missing from lucide-react above
import { ChevronRight } from 'lucide-react';

export default Projects;
