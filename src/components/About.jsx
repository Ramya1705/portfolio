import React from 'react';
import { BookOpen, Award, Terminal, ChevronRight } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="section-container relative">
            <div className="reveal">
                <h2 className="heading-lg mb-12">About Me</h2>

                <div className="grid grid-2 gap-10">
                    <div className="glass-panel relative overflow-hidden flex flex-col h-full" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', height: '100%' }}>

                        <h3 className="text-xl mb-6 font-bold text-slate-50 flex items-center gap-3 tracking-tight">
                            <div className="p-2 bg-sky-500/10 rounded-md text-sky-400" style={{ padding: '0.5rem', backgroundColor: 'rgba(14, 165, 233, 0.1)', borderRadius: '0.375rem', color: '#38bdf8' }}>
                                <Terminal size={20} />
                            </div>
                            Engineering Philosophy
                        </h3>

                        <p className="text-slate-400 mb-6 leading-relaxed font-light text-[0.95rem]" style={{ color: '#94a3b8', marginBottom: '1.5rem', lineHeight: 1.75, fontWeight: 300, fontSize: '0.95rem' }}>
                            I am an AI and Machine Learning Engineering student at SRKR Engineering College. I specialize in developing intelligent, scalable systems that translate complex data models into tangible, real-world solutions.
                        </p>

                        <p className="text-slate-400 leading-relaxed font-light text-[0.95rem]" style={{ color: '#94a3b8', lineHeight: 1.75, fontWeight: 300, fontSize: '0.95rem' }}>
                            My technical journey is defined by a rigorous focus on Deep Reinforcement Learning, predictive algorithms, building autonomous Agentic AI, and full-stack enterprise architecture. I thrive in high-stakes environments like hackathons, prioritizing clean code, continuous integration, and collaborative problem-solving.
                        </p>
                    </div>

                    <div className="flex flex-col gap-6 h-full" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%' }}>

                        <div className="glass-panel flex gap-5 items-start transition-all hover:bg-slate-800/40" style={{ padding: '1.5rem', display: 'flex', gap: '1.25rem', alignItems: 'flex-start', transition: 'all 0.3s' }}>
                            <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/20 rounded-lg text-indigo-400 shrink-0 mt-1" style={{ padding: '0.625rem', backgroundColor: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.2)', borderRadius: '0.5rem', color: '#818cf8', marginTop: '0.25rem', flexShrink: 0 }}>
                                <BookOpen size={22} />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-slate-100 mb-2 tracking-tight">Academic History</h4>

                                <div className="mb-4">
                                    <p className="text-slate-50 font-medium text-[0.95rem]">B.Tech – Artificial Intelligence and Machine Learning</p>
                                    <p className="text-slate-400 text-sm mt-0.5" style={{ color: '#94a3b8', fontSize: '0.875rem', marginTop: '0.125rem' }}>SRKR Engineering College, AP</p>
                                    <p className="text-sky-400 text-sm mt-1 font-mono" style={{ color: '#38bdf8', fontSize: '0.875rem', marginTop: '0.25rem', fontFamily: 'var(--font-mono)' }}>CGPA: 9.41 | Aug 2023 - May 2027</p>
                                </div>

                                <div className="pt-4 border-t border-slate-800/50" style={{ paddingTop: '1rem', borderTop: '1px solid rgba(30, 41, 59, 0.5)' }}>
                                    <p className="text-slate-50 font-medium text-[0.95rem]">Intermediate – MPC</p>
                                    <p className="text-slate-400 text-sm mt-0.5" style={{ color: '#94a3b8', fontSize: '0.875rem', marginTop: '0.125rem' }}>Tirumala Junior College</p>
                                    <p className="text-sky-400 text-sm mt-1 font-mono" style={{ color: '#38bdf8', fontSize: '0.875rem', marginTop: '0.25rem', fontFamily: 'var(--font-mono)' }}>98.4% | Jun 2021 - Mar 2023</p>
                                </div>
                            </div>
                        </div>

                        <div className="glass-panel flex gap-5 items-start transition-all hover:bg-slate-800/40 flex-grow" style={{ padding: '1.5rem', display: 'flex', gap: '1.25rem', alignItems: 'flex-start', transition: 'all 0.3s', flexGrow: 1 }}>
                            <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-lg text-amber-400 shrink-0 mt-1" style={{ padding: '0.625rem', backgroundColor: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.2)', borderRadius: '0.5rem', color: '#fbbf24', marginTop: '0.25rem', flexShrink: 0 }}>
                                <Award size={22} />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-slate-100 mb-4 tracking-tight">Key Milestones</h4>
                                <ul className="text-slate-300 text-[0.9rem] space-y-3" style={{ listStyleType: 'none', padding: 0, color: '#cbd5e1', fontSize: '0.9rem' }}>
                                    <li className="flex gap-2.5 items-start" style={{ display: 'flex', gap: '0.625rem', alignItems: 'flex-start' }}>
                                        <ChevronRight size={14} className="text-amber-500 shrink-0 mt-1 opacity-80" style={{ color: '#f59e0b', flexShrink: 0, marginTop: '0.25rem', opacity: 0.8 }} />
                                        <span className="leading-relaxed">Amazon AFE Bootcamp top performer, awarded computing hardware.</span>
                                    </li>
                                    <li className="flex gap-2.5 items-start" style={{ display: 'flex', gap: '0.625rem', alignItems: 'flex-start' }}>
                                        <ChevronRight size={14} className="text-amber-500 shrink-0 mt-1 opacity-80" style={{ color: '#f59e0b', flexShrink: 0, marginTop: '0.25rem', opacity: 0.8 }} />
                                        <span className="leading-relaxed">SIH Internal Hackathon Runner-up & Tech Innovation Finalist.</span>
                                    </li>
                                    <li className="flex gap-2.5 items-start" style={{ display: 'flex', gap: '0.625rem', alignItems: 'flex-start' }}>
                                        <ChevronRight size={14} className="text-amber-500 shrink-0 mt-1 opacity-80" style={{ color: '#f59e0b', flexShrink: 0, marginTop: '0.25rem', opacity: 0.8 }} />
                                        <span className="leading-relaxed">Acquired 200+ Microsoft industry badges and HackerRank Silver (Python).</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
