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
        <nav
            className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'py-3 bg-slate-950/90 backdrop-blur-md border-b border-slate-800' : 'bg-transparent py-4 md:py-6'
                }`}
        >
            <div className="section-container px-4 md:px-8 flex justify-between items-center max-w-6xl mx-auto">

                {/* Logo */}
                <a href="#" className="font-mono text-xl font-bold tracking-tight text-slate-100 flex items-center gap-1">
                    <span className="text-sky-400 font-light">&lt;</span>
                    RamyaM
                    <span className="text-indigo-400 font-light">/&gt;</span>
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-10">
                    <ul className="flex gap-8 m-0 p-0 list-none">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    className="text-[13px] font-medium text-slate-300 hover:text-sky-400 uppercase tracking-widest transition-colors no-underline"
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="flex gap-4 border-l border-slate-700 pl-8">
                        <a href="https://github.com/Ramya1705" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-sky-400 transition-colors p-1">
                            <Github size={20} />
                        </a>
                        <a href="https://linkedin.com/in/ramyamusulla" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-sky-400 transition-colors p-1">
                            <Linkedin size={20} />
                        </a>
                    </div>
                </div>

                {/* Mobile Menu Button - simple inline style for hiding on desktop */}
                <button
                    className="md:hidden text-slate-300 hover:text-sky-400 bg-transparent border-none cursor-pointer p-2"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
                </button>

            </div>

            {/* Mobile Menu - Refined for professional look */}
            {isMobileMenuOpen && (
                <div className="absolute top-full left-0 right-0 bg-slate-900 p-6 border-b border-slate-800 shadow-xl shadow-black/50 md:hidden">
                    <ul className="flex flex-col gap-4 p-0 m-0 list-none">
                        {navLinks.map((link) => (
                            <li key={link.name} className="border-b border-slate-800 pb-2">
                                <a
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="block py-2 text-slate-50 font-medium text-base no-underline"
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
