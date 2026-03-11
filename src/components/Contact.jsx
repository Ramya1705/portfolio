import React from 'react';
import { Mail, Github, Linkedin, MapPin, Phone } from 'lucide-react';

const Contact = () => {
    return (
        <footer id="contact" className="relative mt-24 border-t border-slate-800/60 bg-[#020617]" style={{ marginTop: '6rem', borderTop: '1px solid rgba(30, 41, 59, 0.6)', backgroundColor: '#020617', position: 'relative' }}>

            {/* Decorative gradient top edge - very subtle */}
            <div className="absolute top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-sky-500/20 to-transparent" style={{ position: 'absolute', top: 0, width: '100%', height: '1px', background: 'linear-gradient(to right, transparent, rgba(14, 165, 233, 0.2), transparent)' }}></div>

            <div className="section-container relative z-10 py-20" style={{ padding: '5rem 2rem', maxWidth: '1100px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
                <div className="grid grid-2 gap-16 lg:gap-24" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem' }}>

                    <div className="reveal">
                        <h2 className="text-3xl font-bold text-slate-50 mb-6 tracking-tight" style={{ fontSize: '1.875rem', fontWeight: 700, color: '#f8fafc', marginBottom: '1.5rem', letterSpacing: '-0.025em' }}>
                            Initiate Contact
                        </h2>
                        <p className="text-slate-400 mb-10 max-w-md leading-relaxed font-light" style={{ color: '#94a3b8', marginBottom: '2.5rem', maxWidth: '28rem', lineHeight: 1.75, fontWeight: 300 }}>
                            Available for full-time engineering roles, ambitious technical projects, and industry discussions. Connect with me through any of the channels below.
                        </p>

                        <div className="flex flex-col gap-6" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <a href="mailto:ramyamusulla@gmail.com" className="group flex items-center gap-4 text-slate-400 hover:text-sky-400 transition-all w-fit" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#94a3b8', transition: 'all 0.3s', width: 'fit-content' }}>
                                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 group-hover:border-sky-500/30 group-hover:bg-sky-500/10 flex items-center justify-center transition-all shadow-sm" style={{ padding: '0.75rem', borderRadius: '0.5rem', backgroundColor: 'rgba(15, 23, 42, 0.8)', border: '1px solid #1e293b', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)', transition: 'all 0.3s' }}>
                                    <Mail size={18} />
                                </div>
                                <span className="font-medium">ramyamusulla@gmail.com</span>
                            </a>

                            <div className="group flex items-center gap-4 text-slate-400 w-fit" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#94a3b8', width: 'fit-content' }}>
                                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-center shadow-sm" style={{ padding: '0.75rem', borderRadius: '0.5rem', backgroundColor: 'rgba(15, 23, 42, 0.8)', border: '1px solid #1e293b', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
                                    <Phone size={18} />
                                </div>
                                <span className="font-medium">+91 6301726462</span>
                            </div>

                            <div className="group flex items-center gap-4 text-slate-400 w-fit" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#94a3b8', width: 'fit-content' }}>
                                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-center shadow-sm" style={{ padding: '0.75rem', borderRadius: '0.5rem', backgroundColor: 'rgba(15, 23, 42, 0.8)', border: '1px solid #1e293b', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
                                    <MapPin size={18} />
                                </div>
                                <span className="font-medium">Bhimavaram, Andhra Pradesh</span>
                            </div>
                        </div>
                    </div>

                    <div className="reveal animate-delay-2 flex flex-col justify-center items-start lg:items-end" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <div className="glass-panel text-center lg:text-right w-full max-w-[360px] p-10 relative overflow-hidden flex flex-col items-center lg:items-end" style={{ background: 'var(--card-bg)', backdropFilter: 'var(--glass-blur)', border: '1px solid var(--card-border)', borderRadius: '1rem', textAlign: 'center', width: '100%', maxWidth: '22.5rem', padding: '2.5rem', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

                            <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-sky-600 rounded-full blur-[100px] opacity-10" style={{ position: 'absolute', bottom: '-6rem', right: '-6rem', width: '12rem', height: '12rem', backgroundColor: '#0284c7', borderRadius: '50%', filter: 'blur(100px)', opacity: 0.1 }}></div>

                            <h3 className="text-[1.05rem] font-medium text-slate-300 mb-8 font-mono uppercase tracking-widest" style={{ fontSize: '1.05rem', fontWeight: 500, color: '#cbd5e1', marginBottom: '2rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Digital Presence</h3>

                            <div className="flex gap-4 w-full justify-center lg:justify-end" style={{ display: 'flex', gap: '1rem', width: '100%', justifyContent: 'center' }}>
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

                <div className="mt-20 pt-8 border-t border-slate-800/50 text-center text-sm text-slate-500 flex flex-col items-center gap-3" style={{ marginTop: '5rem', paddingTop: '2rem', borderTop: '1px solid rgba(30, 41, 59, 0.5)', textAlign: 'center', fontSize: '0.875rem', color: '#64748b', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
                    <p className="font-medium tracking-wide">© {new Date().getFullYear()} Ramya Musulla. All rights reserved.</p>
                    <p className="flex items-center gap-1.5 justify-center opacity-70 font-mono text-[13px]" style={{ fontFamily: 'var(--font-mono)', fontSize: '13px' }}>
                        Built with React <span className="text-slate-600">×</span> Vite <span className="text-slate-600">×</span> Tailwind
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Contact;
