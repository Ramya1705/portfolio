import React from 'react';
import { Mail, Github, Linkedin, MapPin, Phone } from 'lucide-react';

const Contact = () => {
    return (
        <footer id="contact" className="relative mt-24 border-t border-slate-800/60 bg-slate-950">

            {/* Decorative gradient top edge - very subtle */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-sky-500/20 to-transparent"></div>

            <div className="section-container relative z-10 py-16 md:py-20 px-4 md:px-8 max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">

                    <div className="reveal">
                        <h2 className="text-3xl font-bold text-slate-50 mb-6 tracking-tight">
                            Initiate Contact
                        </h2>
                        <p className="text-slate-400 mb-8 md:mb-10 max-w-md leading-relaxed font-light">
                            Available for full-time engineering roles, ambitious technical projects, and industry discussions. Connect with me through any of the channels below.
                        </p>

                        <div className="flex flex-col gap-5 md:gap-6">
                            <a href="mailto:ramyamusulla@gmail.com" className="group flex flex-col md:flex-row md:items-center gap-3 md:gap-4 text-slate-400 hover:text-sky-400 transition-all w-fit">
                                <div className="w-fit p-3 rounded-lg bg-slate-900/80 border border-slate-800 group-hover:border-sky-500/30 group-hover:bg-sky-500/10 flex items-center justify-center transition-all shadow-sm">
                                    <Mail size={18} />
                                </div>
                                <span className="font-medium break-all">ramyamusulla@gmail.com</span>
                            </a>

                            <div className="group flex flex-col md:flex-row md:items-center gap-3 md:gap-4 text-slate-400 w-fit">
                                <div className="w-fit p-3 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-center shadow-sm">
                                    <Phone size={18} />
                                </div>
                                <span className="font-medium">+91 6301726462</span>
                            </div>

                            <div className="group flex flex-col md:flex-row md:items-center gap-3 md:gap-4 text-slate-400 w-fit">
                                <div className="w-fit p-3 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-center shadow-sm">
                                    <MapPin size={18} />
                                </div>
                                <span className="font-medium">Bhimavaram, Andhra Pradesh</span>
                            </div>
                        </div>
                    </div>

                    <div className="reveal animate-delay-2 flex flex-col justify-center items-start lg:items-end mt-8 lg:mt-0">
                        <div className="glass-panel text-center lg:text-right w-full max-w-sm p-8 md:p-10 relative overflow-hidden flex flex-col items-center lg:items-end mx-auto lg:mx-0 border border-slate-800">

                            <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-sky-600 rounded-full blur-[100px] opacity-10"></div>

                            <h3 className="text-base md:text-[1.05rem] font-medium text-slate-300 mb-6 md:mb-8 font-mono uppercase tracking-widest">Digital Presence</h3>

                            <div className="flex gap-4 w-full justify-center lg:justify-end">
                                <a href="https://github.com/Ramya1705" target="_blank" rel="noopener noreferrer" className="btn-icon">
                                    <Github size={20} />
                                </a>
                                <a href="https://linkedin.com/in/ramyamusulla" target="_blank" rel="noopener noreferrer" className="btn-icon">
                                    <Linkedin size={20} />
                                </a>
                                <a href="mailto:ramyamusulla@gmail.com" className="btn-icon">
                                    <Mail size={20} />
                                </a>
                            </div>
                        </div>
                    </div>

                </div>

                <div className="mt-16 md:mt-20 pt-8 border-t border-slate-800/50 text-center text-sm text-slate-500 flex flex-col items-center gap-2 md:gap-3">
                    <p className="font-medium tracking-wide">© {new Date().getFullYear()} Ramya Musulla. All rights reserved.</p>
                    <p className="flex items-center gap-1.5 justify-center opacity-70 font-mono text-xs md:text-[13px]">
                        Built with React <span className="text-slate-600">×</span> Vite <span className="text-slate-600">×</span> Tailwind
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Contact;
