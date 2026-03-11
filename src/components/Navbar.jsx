import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 40);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Experience', href: '#experience' },
        { name: 'Projects', href: '#projects' },
        { name: 'Skills', href: '#skills' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'py-3 bg-[#020617]/90 backdrop-blur-md border-b border-slate-800' : 'bg-transparent py-6'}`} style={{ top: 0, left: 0, right: 0, zIndex: 1000, position: 'fixed', width: '100%', padding: isScrolled ? '0.75rem 0' : '1.5rem 0', transition: 'all 0.3s ease', backgroundColor: isScrolled ? 'rgba(2, 6, 23, 0.9)' : 'transparent', backdropFilter: isScrolled ? 'blur(12px)' : 'none', borderBottom: isScrolled ? '1px solid #1e293b' : 'none' }}>
            <div className="section-container" style={{ padding: '0 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto' }}>

                {/* Logo */}
                <a href="#" className="font-mono text-xl font-bold tracking-tight text-slate-100 flex items-center gap-1" style={{ fontSize: '1.25rem', fontFamily: 'var(--font-mono)', fontWeight: 'bold', letterSpacing: '-0.025em', color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <span className="text-sky-400 font-light" style={{ color: '#38bdf8', fontWeight: 300 }}>&lt;</span>
                    RamyaM
                    <span className="text-indigo-400 font-light" style={{ color: '#818cf8', fontWeight: 300 }}>/&gt;</span>
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-10" style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
                    <ul className="flex gap-8" style={{ display: 'flex', gap: '2rem', margin: 0, listStyle: 'none', padding: 0 }}>
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    className="text-[13px] font-medium text-slate-300 hover:text-sky-400 uppercase tracking-widest transition-colors"
                                    style={{ fontSize: '13px', fontWeight: 500, color: '#cbd5e1', textTransform: 'uppercase', letterSpacing: '0.1em', transition: 'color 0.2s', textDecoration: 'none' }}
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="flex gap-4 border-l border-slate-700 pl-8" style={{ display: 'flex', gap: '1rem', borderLeft: '1px solid #334155', paddingLeft: '2rem' }}>
                        <a href="https://github.com/Ramya1705" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-sky-400 transition-colors p-1" style={{ color: '#94a3b8', transition: 'color 0.2s', padding: '0.25rem' }}>
                            <Github size={20} />
                        </a>
                        <a href="https://linkedin.com/in/ramyamusulla" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-sky-400 transition-colors p-1" style={{ color: '#94a3b8', transition: 'color 0.2s', padding: '0.25rem' }}>
                            <Linkedin size={20} />
                        </a>
                    </div>
                </div>

                {/* Mobile Menu Button - simple inline style for hiding on desktop */}
                <button
                    className="md:hidden text-slate-300 hover:text-sky-400"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#cbd5e1', padding: '0.5rem' }}
                >
                    {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
                </button>

            </div>

            {/* Mobile Menu - Refined for professional look */}
            {isMobileMenuOpen && (
                <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: '#0f172a', padding: '1.5rem', borderBottom: '1px solid #1e293b', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' }}>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: 0, margin: 0, listStyle: 'none' }}>
                        {navLinks.map((link) => (
                            <li key={link.name} style={{ borderBottom: '1px solid #1e293b', paddingBottom: '0.5rem' }}>
                                <a
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    style={{ display: 'block', padding: '0.75rem 0', color: '#f8fafc', fontWeight: 500, fontSize: '0.95rem', textDecoration: 'none' }}
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
