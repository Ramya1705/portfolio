import React, { useEffect, useRef } from 'react';
import { ArrowRight, Download, Terminal, Database, Shield, Zap } from 'lucide-react';

const Hero = () => {
    const canvasRef = useRef(null);

    // Professional mesh/dot grid background
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Neural/Particle Network Logic
        let particles = [];
        const particleCount = Math.min(window.innerWidth / 12, 100);

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.6;
                this.vy = (Math.random() - 0.5) * 0.6;
                this.radius = Math.random() * 1.5 + 0.5;
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
                if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(56, 189, 248, 0.5)';
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        let animationFrameId;

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();

                for (let j = i; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 110) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(129, 140, 248, ${0.15 - distance / 1000})`; // Indigo tint for edges
                        ctx.lineWidth = 0.8;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            // Optionally recreate particles, but keeping them as is works for a resize
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <section id="home" className="min-h-screen relative flex items-center justify-center pt-24 pb-12 overflow-hidden">
            <canvas
                ref={canvasRef}
                className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10"
            />

            <div className="section-container relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-20">

                    <div className="animate-fade-in text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-slate-800 bg-slate-900/50 mb-6 md:mb-8 font-mono text-sm text-slate-300 animate-pulse-glow">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-500"></span>
                            </span>
                            Available for Opportunities
                        </div>

                        <h1 className="heading-xl mb-4 text-gradient-primary pb-2">
                            Hi, I'm Ramya Musulla
                        </h1>

                        {/* Elegant role presentation */}
                        <h2 className="text-xl md:text-3xl mb-6 font-medium text-slate-400 flex flex-wrap gap-2 md:gap-3 items-center">
                            <span className="text-gradient-accent font-bold">AI & ML</span> Engineer
                            <span className="text-slate-600 hidden sm:inline">—</span>
                            <span className="text-indigo-400 text-lg md:text-2xl font-bold">Full Stack Integrator</span>
                        </h2>

                        <p className="text-base md:text-lg text-slate-400 mb-8 md:mb-10 max-w-xl leading-relaxed font-light">
                            Building the bridge between complex algorithmic models and deployed, scalable user applications. Specializing in computer vision, data analysis, modern web architectures, and discovering the field of Agentic AI.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <a href="#projects" className="btn-primary flex items-center gap-2 group">
                                View Solutions <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </a>
                            <a href="#" className="btn-secondary flex items-center gap-2 bg-slate-900 text-slate-200">
                                Download Resume <Download size={18} />
                            </a>
                        </div>

                        {/* Subtle trust indicators / quick skills */}
                        <div className="mt-8 md:mt-12 flex flex-wrap items-center gap-4 md:gap-6 text-xs md:text-sm font-medium text-slate-500">
                            <div className="flex items-center gap-2">
                                <Database size={16} /> Data Eng
                            </div>
                            <div className="flex items-center gap-2">
                                <Zap size={16} /> Deep Learning
                            </div>
                            <div className="flex items-center gap-2">
                                <Shield size={16} /> Enterprise Web
                            </div>
                        </div>
                    </div>

                    <div className="relative animate-fade-in animate-delay-2 hidden md:block w-full max-w-[520px] mx-auto xl:ml-auto animate-float">

                        {/* Very subtle glow behind the code block, not blinding neon */}
                        <div className="absolute inset-0 bg-sky-500/10 blur-[80px] rounded-full z-0 pointer-events-none"></div>

                        {/* Professional VS Code Style Mockup */}
                        <div className="relative z-10 rounded-xl overflow-hidden border border-slate-700/50 bg-[#0d1117] shadow-2xl flex flex-col font-mono text-[13px] leading-relaxed">

                            {/* Window Controls (macOS style) */}
                            <div className="flex items-center px-4 py-3 bg-[#161b22] border-b border-slate-800">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500/80 border border-red-600/50"></div>
                                    <div className="w-3 h-3 rounded-full bg-amber-500/80 border border-amber-600/50"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500/80 border border-green-600/50"></div>
                                </div>
                                <div className="mx-auto text-slate-500 flex items-center gap-2">
                                    <Terminal size={14} /> main.py — Portfolio
                                </div>
                            </div>

                            {/* Code Content directly mimicking VS Code Github Dark default */}
                            <div className="p-4 md:p-5 overflow-x-auto text-slate-300">
                                <div className="flex">
                                    <div className="text-slate-600 select-none text-right pr-4 border-r border-slate-800 mr-4 flex flex-col">
                                        {Array.from({ length: 18 }).map((_, i) => <span key={i}>{i + 1}</span>)}
                                    </div>

                                    <div className="flex flex-col whitespace-pre">
                                        <p><span className="text-[#ff7b72]">from</span> ml <span className="text-[#ff7b72]">import</span> DeepLearning, ReinforcementLearning</p>
                                        <p><span className="text-[#ff7b72]">from</span> web <span className="text-[#ff7b72]">import</span> MERNStack, PostgreSQL</p>
                                        <p></p>
                                        <p><span className="text-[#ff7b72]">class</span> <span className="text-[#79c0ff]">SoftwareEngineer</span>:</p>
                                        <p>    <span className="text-[#ff7b72]">def</span> <span className="text-[#d2a8ff]">__init__</span>(<span className="text-[#ff7b72]">self</span>):</p>
                                        <p>        <span className="text-[#79c0ff]">self</span>.name = <span className="text-[#a5d6ff]">"Ramya Musulla"</span></p>
                                        <p>        <span className="text-[#79c0ff]">self</span>.education = <span className="text-[#a5d6ff]">"SRKR Engineering College"</span></p>
                                        <p>        <span className="text-[#79c0ff]">self</span>.cgpa = <span className="text-[#79c0ff]">9.41</span></p>
                                        <p></p>
                                        <p>    <span className="text-[#ff7b72]">def</span> <span className="text-[#d2a8ff]">get_core_competencies</span>(<span className="text-[#ff7b72]">self</span>):</p>
                                        <p>        <span className="text-[#ff7b72]">return</span> [</p>
                                        <p>            DeepLearning(frameworks=[<span className="text-[#a5d6ff]">"TensorFlow"</span>, <span className="text-[#a5d6ff]">"PyTorch"</span>]),</p>
                                        <p>            ReinforcementLearning(algorithms=[<span className="text-[#a5d6ff]">"PPO"</span>, <span className="text-[#a5d6ff]">"DQN"</span>]),</p>
                                        <p>            MERNStack(frontend=<span className="text-[#a5d6ff]">"React"</span>, db=<span className="text-[#a5d6ff]">"MongoDB"</span>),</p>
                                        <p>            PostgreSQL(optimized=<span className="text-[#79c0ff]">True</span>)</p>
                                        <p>        ]</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
