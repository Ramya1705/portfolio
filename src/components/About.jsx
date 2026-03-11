import React from 'react';
import { BookOpen, Award, Terminal, ChevronRight } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="section-container relative">
            <div className="reveal">
                <h2 className="heading-lg mb-12">About Me</h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    <div className="glass-panel relative overflow-hidden flex flex-col h-full border border-slate-800">

                        <h3 className="text-xl mb-6 font-bold text-slate-50 flex items-center gap-3 tracking-tight">
                            <div className="p-2 bg-sky-500/10 rounded-md text-sky-400">
                                <Terminal size={20} />
                            </div>
                            Engineering Philosophy
                        </h3>

                        <p className="text-slate-400 mb-6 leading-relaxed font-light text-[0.95rem]">
                            I am an AI and Machine Learning Engineering student at SRKR Engineering College. I specialize in developing intelligent, scalable systems that translate complex data models into tangible, real-world solutions.
                        </p>

                        <p className="text-slate-400 leading-relaxed font-light text-[0.95rem]">
                            My technical journey is defined by a rigorous focus on Deep Reinforcement Learning, predictive algorithms, building autonomous Agentic AI, and full-stack enterprise architecture. I thrive in high-stakes environments like hackathons, prioritizing clean code, continuous integration, and collaborative problem-solving.
                        </p>
                    </div>

                    <div className="flex flex-col gap-6 h-full">

                        <div className="glass-panel p-6 flex gap-5 items-start transition-all hover:bg-slate-800/40 border border-slate-800">
                            <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/20 rounded-lg text-indigo-400 shrink-0 mt-1">
                                <BookOpen size={22} />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-slate-100 mb-2 tracking-tight">Academic History</h4>

                                <div className="mb-4">
                                    <p className="text-slate-50 font-medium text-[0.95rem]">B.Tech – Artificial Intelligence and Machine Learning</p>
                                    <p className="text-slate-400 text-sm mt-0.5">SRKR Engineering College, AP</p>
                                    <p className="text-sky-400 text-sm mt-1 font-mono">CGPA: 9.41 | Aug 2023 - May 2027</p>
                                </div>

                                <div className="pt-4 border-t border-slate-800/50">
                                    <p className="text-slate-50 font-medium text-[0.95rem]">Intermediate – MPC</p>
                                    <p className="text-slate-400 text-sm mt-0.5">Tirumala Junior College</p>
                                    <p className="text-sky-400 text-sm mt-1 font-mono">98.4% | Jun 2021 - Mar 2023</p>
                                </div>
                            </div>
                        </div>

                        <div className="glass-panel p-6 flex gap-5 items-start transition-all hover:bg-slate-800/40 flex-grow border border-slate-800">
                            <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-lg text-amber-400 shrink-0 mt-1">
                                <Award size={22} />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-slate-100 mb-4 tracking-tight">Key Milestones</h4>
                                <ul className="text-slate-300 text-[0.9rem] space-y-3">
                                    <li className="flex gap-2.5 items-start">
                                        <ChevronRight size={14} className="text-amber-500 shrink-0 mt-1 opacity-80" />
                                        <span className="leading-relaxed">Amazon AFE Bootcamp top performer, awarded computing hardware.</span>
                                    </li>
                                    <li className="flex gap-2.5 items-start">
                                        <ChevronRight size={14} className="text-amber-500 shrink-0 mt-1 opacity-80" />
                                        <span className="leading-relaxed">SIH Internal Hackathon Runner-up & Tech Innovation Finalist.</span>
                                    </li>
                                    <li className="flex gap-2.5 items-start">
                                        <ChevronRight size={14} className="text-amber-500 shrink-0 mt-1 opacity-80" />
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
