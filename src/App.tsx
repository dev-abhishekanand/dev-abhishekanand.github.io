import { useEffect } from "react";

declare global {
  interface Window {
    lucide?: { createIcons: () => void };
    runTerminalCommand?: (cmd: string) => void;
    copyToClipboard?: (text: string, label: string) => void;
  }
}

export default function App() {
  useEffect(() => {
    if (window.lucide) {
      window.lucide.createIcons();
    }
    const existing = document.querySelector('script[data-portfolio-script="true"]');
    if (!existing) {
      const s = document.createElement("script");
      s.src = "./script.js";
      s.dataset.portfolioScript = "true";
      document.body.appendChild(s);
    }
  }, []);

  return (
    <>


  
  <div id="scroll-progress"></div>

  
  <div className="fixed inset-0 bg-grid-pattern pointer-events-none z-0 opacity-40 dark:opacity-60"></div>

  
  <div className="fixed top-12 left-1/4 w-[500px] h-[500px] bg-blue-500/10 dark:bg-blue-600/15 rounded-full blur-[120px] pointer-events-none z-0 animate-orb-1"></div>
  <div className="fixed top-1/3 right-10 w-[420px] h-[420px] bg-purple-500/10 dark:bg-purple-600/15 rounded-full blur-[130px] pointer-events-none z-0 animate-orb-2"></div>
  <div className="fixed bottom-20 left-10 w-[380px] h-[380px] bg-emerald-500/10 dark:bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none z-0 animate-orb-3"></div>

  
  <header className="fixed top-0 left-0 right-0 z-50 glass-nav transition-all duration-300">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <a href="#" className="flex items-center space-x-2 text-xl font-bold tracking-tight group">
        <span className="text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform">AA</span>
        <span className="text-emerald-500 animate-ping inline-block w-1.5 h-1.5 rounded-full"></span>
      </a>

      
      <nav className="hidden md:flex items-center space-x-7 text-sm font-medium text-slate-600 dark:text-slate-300">
        <a href="#about" className="nav-link hover:text-blue-600 dark:hover:text-blue-400 transition-colors">About</a>
        <a href="#skills" className="nav-link hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Skills</a>
        <a href="#experience" className="nav-link hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Experience</a>
        <a href="#projects" className="nav-link hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Projects</a>
        <a href="#services" className="nav-link hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Services</a>
        <a href="#education" className="nav-link hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Education</a>
        <a href="#terminal" className="nav-link hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center space-x-1">
          <i data-lucide="terminal" className="w-3.5 h-3.5 text-emerald-400"></i>
          <span>CLI</span>
        </a>
        <a href="#contact" className="nav-link hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Contact</a>
      </nav>

      
      <div className="flex items-center space-x-2.5">
        
        <a href="Abhishek_Anand_Resume.pdf" download="Abhishek_Anand_Resume.pdf" target="_blank" className="hidden sm:inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-all hover:scale-105 border border-slate-200 dark:border-slate-700">
          <i data-lucide="download" className="w-3.5 h-3.5 text-blue-500"></i>
          <span>Resume</span>
        </a>

        
        <a href="https://www.linkedin.com/in/abhishekreactdeveloper/" target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors" title="LinkedIn Profile">
          <svg className="w-4 h-4 fill-current inline-block" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
        </a>

        
        <button id="theme-toggle" aria-label="Toggle Theme" className="p-2 rounded-xl bg-slate-200/80 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all hover:rotate-12">
          <i data-lucide="sun" className="w-4 h-4 hidden dark:block text-amber-400"></i>
          <i data-lucide="moon" className="w-4 h-4 block dark:hidden text-indigo-600"></i>
        </button>

        
        <a href="#contact" className="hidden md:inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-md shadow-blue-500/25 transition-all hover:scale-105">
          <span>Hire Me</span>
          <i data-lucide="arrow-right" className="w-3.5 h-3.5"></i>
        </a>

        
        <button id="mobile-menu-btn" aria-label="Toggle Mobile Menu" className="md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800">
          <i data-lucide="menu" className="w-5 h-5"></i>
        </button>
      </div>
    </div>

    
    <div id="mobile-menu" className="hidden md:hidden glass-nav border-t border-slate-200 dark:border-slate-800 px-4 pt-3 pb-5 space-y-3">
      <a href="#about" className="block py-2 text-base font-medium text-slate-700 dark:text-slate-200 hover:text-blue-600">About</a>
      <a href="#skills" className="block py-2 text-base font-medium text-slate-700 dark:text-slate-200 hover:text-blue-600">Skills</a>
      <a href="#experience" className="block py-2 text-base font-medium text-slate-700 dark:text-slate-200 hover:text-blue-600">Experience</a>
      <a href="#projects" className="block py-2 text-base font-medium text-slate-700 dark:text-slate-200 hover:text-blue-600">Projects</a>
      <a href="#services" className="block py-2 text-base font-medium text-slate-700 dark:text-slate-200 hover:text-blue-600">Services</a>
      <a href="#education" className="block py-2 text-base font-medium text-slate-700 dark:text-slate-200 hover:text-blue-600">Education</a>
      <a href="#terminal" className="block py-2 text-base font-medium text-slate-700 dark:text-slate-200 hover:text-blue-600">Interactive CLI</a>
      <a href="#contact" className="block py-2 text-base font-medium text-slate-700 dark:text-slate-200 hover:text-blue-600">Contact</a>
      <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <a href="Abhishek_Anand_Resume.pdf" download="Abhishek_Anand_Resume.pdf" className="inline-flex items-center space-x-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
          <i data-lucide="download" className="w-4 h-4"></i>
          <span>Download Resume PDF</span>
        </a>
        <button id="theme-toggle-mobile" className="p-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
          <i data-lucide="sun" className="w-4 h-4 hidden dark:block text-amber-400"></i>
          <i data-lucide="moon" className="w-4 h-4 block dark:hidden text-indigo-600"></i>
        </button>
      </div>
    </div>
  </header>

  
  <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 overflow-hidden z-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        
        <div className="lg:col-span-7">
          
          <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 dark:bg-emerald-950/40 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300 text-xs sm:text-sm font-semibold mb-6 shadow-sm hover:scale-102 transition-transform cursor-default">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span>AVAILABLE FOR IMMEDIATE JOINING (0 DAYS NOTICE)</span>
          </div>

          
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight sm:leading-tight mb-4">
            Hi, I'm <span className="gradient-text">Abhishek Anand</span>
          </h1>

          
          <div className="text-xl sm:text-2xl font-bold text-slate-700 dark:text-slate-200 mb-6 flex items-center min-h-[38px]">
            <span className="text-slate-400 dark:text-slate-400 font-normal mr-2">I build with&nbsp;</span>
            <span id="typewriter" className="gradient-emerald"></span>
            <span className="typewriter-cursor"></span>
          </div>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8 max-w-2xl">
            Frontend Engineer with <span className="font-bold text-slate-900 dark:text-white">3.5+ years of experience</span> crafting enterprise React.js & Next.js SaaS products, high-throughput IoT monitoring dashboards (500+ devices), and reactive 10,000-cell data grids.
          </p>

          
          <div className="flex flex-wrap items-center gap-4 mb-12">
            
            <a href="Abhishek_Anand_Resume.pdf" download="Abhishek_Anand_Resume.pdf" target="_blank" className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg shadow-blue-500/25 transition-all hover:scale-105 active:scale-95">
              <i data-lucide="download" className="w-4 h-4"></i>
              <span>Download Resume (PDF)</span>
            </a>

            
            <a href="#projects" className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-white/90 hover:bg-slate-100 dark:bg-slate-800/90 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 font-semibold text-slate-800 dark:text-white shadow-sm transition-all hover:scale-105 active:scale-95">
              <i data-lucide="layers" className="w-4 h-4 text-blue-600 dark:text-blue-400"></i>
              <span>Featured Projects</span>
            </a>

            
            <a href="https://www.linkedin.com/in/abhishekreactdeveloper/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-2 px-5 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/60 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium transition-colors hover:text-blue-600">
              <svg className="w-4 h-4 fill-current text-blue-500 inline-block" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
              <span>LinkedIn</span>
            </a>

            
            <a href="https://github.com/dev-abhishekanand" target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-2 px-4 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/60 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium transition-colors hover:text-blue-600">
              <svg className="w-4 h-4 fill-current inline-block" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
              <span>GitHub</span>
            </a>
          </div>

          
          <div id="metrics-strip" className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-200 dark:border-slate-800/80">
            <div className="p-3 rounded-xl hover:bg-slate-100/50 dark:hover:bg-slate-800/40 transition-colors">
              <div className="text-3xl font-extrabold text-blue-600 dark:text-blue-400 counter-value" data-target="3.6" data-suffix="">3.6</div>
              <div className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">Years Experience</div>
            </div>
            <div className="p-3 rounded-xl hover:bg-slate-100/50 dark:hover:bg-slate-800/40 transition-colors">
              <div className="text-3xl font-extrabold text-emerald-500 counter-value" data-target="60" data-suffix="%">60%</div>
              <div className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">API Redundancy Cut</div>
            </div>
            <div className="p-3 rounded-xl hover:bg-slate-100/50 dark:hover:bg-slate-800/40 transition-colors">
              <div className="text-3xl font-extrabold text-purple-600 dark:text-purple-400 counter-value" data-target="10000" data-suffix="+">10,000+</div>
              <div className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">Users Scaled</div>
            </div>
            <div className="p-3 rounded-xl hover:bg-slate-100/50 dark:hover:bg-slate-800/40 transition-colors">
              <div className="text-3xl font-extrabold text-amber-500 animate-pulse">0 Days</div>
              <div className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">Notice Period</div>
            </div>
          </div>
        </div>

        
        <div className="lg:col-span-5 hidden lg:block">
          <div className="animate-float-card">
            <div className="glass-panel tilt-card spotlight-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-700/80 shadow-2xl relative">
              
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-red-500 inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-green-500 inline-block"></span>
                </div>
                <div className="text-xs font-mono text-slate-400 flex items-center space-x-1">
                  <i data-lucide="code-2" className="w-3.5 h-3.5 text-blue-500"></i>
                  <span>AbhishekAnand.tsx</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 font-mono font-bold">READY</span>
              </div>

              
              <div className="font-mono text-xs sm:text-sm leading-relaxed space-y-1 text-slate-700 dark:text-slate-300">
                <p><span className="text-purple-500">const</span> <span className="text-blue-500">engineer</span> = {'{'}</p>
                <p className="pl-4"><span className="text-slate-500 dark:text-slate-400">name:</span> <span className="text-emerald-500">&quot;Abhishek Anand&quot;</span>,</p>
                <p className="pl-4"><span className="text-slate-500 dark:text-slate-400">role:</span> <span className="text-emerald-500">&quot;Frontend Engineer (SDE-2)&quot;</span>,</p>
                <p className="pl-4"><span className="text-slate-500 dark:text-slate-400">experience:</span> <span className="text-amber-500">&quot;3.5+ Years&quot;</span>,</p>
                <p className="pl-4"><span className="text-slate-500 dark:text-slate-400">noticePeriod:</span> <span className="text-emerald-500">&quot;0 Days (Immediate)&quot;</span>,</p>
                <p className="pl-4"><span className="text-slate-500 dark:text-slate-400">coreStack:</span> [</p>
                <p className="pl-8 text-blue-500">&quot;React 18/19&quot;, &quot;Next.js 14&quot;, &quot;TypeScript&quot;,</p>
                <p className="pl-8 text-purple-500">&quot;Redux Toolkit&quot;, &quot;TanStack Query&quot;, &quot;Tailwind&quot;</p>
                <p className="pl-4">],</p>
                <p className="pl-4"><span className="text-slate-500 dark:text-slate-400">impact:</span> {'{'}</p>
                <p className="pl-8"><span className="text-slate-400">apiOptimized:</span> <span className="text-emerald-400">&quot;60% reduction&quot;</span>,</p>
                <p className="pl-8"><span className="text-slate-400">devicesMonitored:</span> <span className="text-amber-400">&quot;500+ live EV&quot;</span>,</p>
                <p className="pl-8"><span className="text-slate-400">coreWebVitals:</span> <span className="text-emerald-400">&quot;Good tier&quot;</span></p>
                <p className="pl-4">{'}'},</p>
                <p className="pl-4"><span className="text-slate-500 dark:text-slate-400">openToRelocate:</span> <span className="text-cyan-400">true</span></p>
                <p>{'}'};</p>
              </div>

              
              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-mono">Status:</span>
                <span className="inline-flex items-center space-x-1.5 text-emerald-500 font-bold font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                  <span>Open for Interviews</span>
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>

  
  <section id="about" className="py-24 bg-white/40 dark:bg-slate-900/40 border-y border-slate-200/60 dark:border-slate-800/60 z-10 relative">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="reveal">
        <div className="flex items-center space-x-3 mb-4">
          <span className="w-8 h-0.5 bg-blue-600"></span>
          <span className="text-xs sm:text-sm uppercase tracking-wider font-bold text-blue-600 dark:text-blue-400">About Me</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-8">
          Engineering reliable, intuitive, and lightning-fast web interfaces.
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-5 text-slate-600 dark:text-slate-300 leading-relaxed text-base sm:text-lg reveal-left delay-100">
          <p>
            I am a Frontend Engineer and Consultant with 3.6 years of industry experience turning complex enterprise requirements into elegant, high-performing web software.
          </p>
          <p>
            Throughout my career at <span className="font-semibold text-slate-900 dark:text-white">Samin TekMindz</span> and <span className="font-semibold text-slate-900 dark:text-white">Successive Digital</span>, and in my independent consulting work, I have focused on large-scale single-page apps, real-time IoT monitoring dashboards for 500+ live hardware units, and reactive 10,000-cell data grids.
          </p>
          <p>
            I take pride in writing modular, readable, and thoroughly testable TypeScript & React code. I care deeply about <span className="font-semibold text-blue-600 dark:text-blue-400">Core Web Vitals</span>, accessibility, state determinism, and developer ergonomics.
          </p>
          <div className="pt-4 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="px-3 py-1.5 rounded-lg bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 hover:scale-105 transition-transform">⚡ Core Web Vitals (LCP, FID, CLS)</span>
            <span className="px-3 py-1.5 rounded-lg bg-purple-100 dark:bg-purple-950/60 text-purple-800 dark:text-purple-300 hover:scale-105 transition-transform">📦 Micro-Frontends & Code Splitting</span>
            <span className="px-3 py-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 hover:scale-105 transition-transform">📡 WebSockets & Server-Sent Events</span>
            <span className="px-3 py-1.5 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 hover:scale-105 transition-transform">🤖 AI APIs & Automation</span>
          </div>
        </div>

        
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 reveal-right delay-200">
          <div className="p-5 rounded-2xl glass-panel tilt-card spotlight-card">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3">
              <i data-lucide="zap" className="w-5 h-5"></i>
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-1">Performance First</h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Boosted Core Web Vitals to Good tier, reducing bundle sizes with intelligent code-splitting.</p>
          </div>

          <div className="p-5 rounded-2xl glass-panel tilt-card spotlight-card">
            <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-3">
              <i data-lucide="cpu" className="w-5 h-5"></i>
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-1">State Architecture</h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Mastery in Redux Toolkit, Context API, and TanStack Query for zero-redundancy network caching.</p>
          </div>

          <div className="p-5 rounded-2xl glass-panel tilt-card spotlight-card">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
              <i data-lucide="activity" className="w-5 h-5"></i>
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-1">Real-time Dashboards</h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Architected live telemetry interfaces handling 500+ connected IoT devices simultaneously.</p>
          </div>

          <div className="p-5 rounded-2xl glass-panel tilt-card spotlight-card">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-3">
              <i data-lucide="check-circle" className="w-5 h-5"></i>
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-1">Production Ready</h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Proven track record with 0 days notice period, ready to jump straight into active sprint delivery.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  
  <section id="skills" className="py-24 z-10 relative">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-12 reveal">
        <div className="inline-flex items-center space-x-2 text-xs sm:text-sm uppercase tracking-wider font-bold text-blue-600 dark:text-blue-400 mb-2">
          <span>Technical Toolkit</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Skills & Technologies
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mt-3 text-sm sm:text-base">
          Proven across production SaaS, client consulting, and high-concurrency systems.
        </p>

        
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
          <button data-category="all" className="skill-filter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-blue-600 text-white transition-all shadow-md hover:scale-105">All</button>
          <button data-category="frontend" className="skill-filter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:scale-105">Frontend Core</button>
          <button data-category="state" className="skill-filter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:scale-105">State & APIs</button>
          <button data-category="styling" className="skill-filter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:scale-105">Styling & UI</button>
          <button data-category="tools" className="skill-filter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:scale-105">Tools & DevOps</button>
        </div>
      </div>

      
      <div id="skills-grid" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 reveal-scale delay-100">
        
        <div data-category="frontend" className="skill-item p-4 rounded-xl glass-panel tilt-card spotlight-card text-center flex flex-col items-center group cursor-default">
          <div className="text-2xl mb-2 text-blue-500 group-hover:scale-125 transition-transform duration-300">⚛️</div>
          <div className="font-bold text-sm text-slate-900 dark:text-white">React.js</div>
          <div className="text-[11px] text-blue-600 dark:text-blue-400 font-medium mt-0.5">v18.x / v19</div>
        </div>

        
        <div data-category="frontend" className="skill-item p-4 rounded-xl glass-panel tilt-card spotlight-card text-center flex flex-col items-center group cursor-default">
          <div className="text-2xl mb-2 text-slate-800 dark:text-white group-hover:scale-125 transition-transform duration-300">▲</div>
          <div className="font-bold text-sm text-slate-900 dark:text-white">Next.js</div>
          <div className="text-[11px] text-slate-500 font-medium mt-0.5">14 App Router</div>
        </div>

        
        <div data-category="frontend" className="skill-item p-4 rounded-xl glass-panel tilt-card spotlight-card text-center flex flex-col items-center group cursor-default">
          <div className="text-2xl mb-2 text-blue-600 group-hover:scale-125 transition-transform duration-300">🔷</div>
          <div className="font-bold text-sm text-slate-900 dark:text-white">TypeScript</div>
          <div className="text-[11px] text-blue-600 dark:text-blue-400 font-medium mt-0.5">Strict Types</div>
        </div>

        
        <div data-category="frontend" className="skill-item p-4 rounded-xl glass-panel tilt-card spotlight-card text-center flex flex-col items-center group cursor-default">
          <div className="text-2xl mb-2 text-yellow-400 group-hover:scale-125 transition-transform duration-300">🟨</div>
          <div className="font-bold text-sm text-slate-900 dark:text-white">JavaScript</div>
          <div className="text-[11px] text-slate-500 font-medium mt-0.5">ES6+ / Modern</div>
        </div>

        
        <div data-category="state" className="skill-item p-4 rounded-xl glass-panel tilt-card spotlight-card text-center flex flex-col items-center group cursor-default">
          <div className="text-2xl mb-2 text-purple-500 group-hover:scale-125 transition-transform duration-300">🔮</div>
          <div className="font-bold text-sm text-slate-900 dark:text-white">Redux Toolkit</div>
          <div className="text-[11px] text-purple-500 font-medium mt-0.5">RTK & Slices</div>
        </div>

        
        <div data-category="state" className="skill-item p-4 rounded-xl glass-panel tilt-card spotlight-card text-center flex flex-col items-center group cursor-default">
          <div className="text-2xl mb-2 text-red-500 group-hover:scale-125 transition-transform duration-300">⚡</div>
          <div className="font-bold text-sm text-slate-900 dark:text-white">TanStack Query</div>
          <div className="text-[11px] text-red-500 font-medium mt-0.5">React Query</div>
        </div>

        
        <div data-category="state" className="skill-item p-4 rounded-xl glass-panel tilt-card spotlight-card text-center flex flex-col items-center group cursor-default">
          <div className="text-2xl mb-2 text-emerald-500 group-hover:scale-125 transition-transform duration-300">🔄</div>
          <div className="font-bold text-sm text-slate-900 dark:text-white">Context API</div>
          <div className="text-[11px] text-emerald-500 font-medium mt-0.5">Global State</div>
        </div>

        
        <div data-category="styling" className="skill-item p-4 rounded-xl glass-panel tilt-card spotlight-card text-center flex flex-col items-center group cursor-default">
          <div className="text-2xl mb-2 text-cyan-500 group-hover:scale-125 transition-transform duration-300">🎨</div>
          <div className="font-bold text-sm text-slate-900 dark:text-white">Tailwind CSS</div>
          <div className="text-[11px] text-cyan-500 font-medium mt-0.5">Utility-first</div>
        </div>

        
        <div data-category="styling" className="skill-item p-4 rounded-xl glass-panel tilt-card spotlight-card text-center flex flex-col items-center group cursor-default">
          <div className="text-2xl mb-2 text-blue-500 group-hover:scale-125 transition-transform duration-300">📐</div>
          <div className="font-bold text-sm text-slate-900 dark:text-white">Material UI</div>
          <div className="text-[11px] text-slate-500 font-medium mt-0.5">MUI 5.x</div>
        </div>

        
        <div data-category="state" className="skill-item p-4 rounded-xl glass-panel tilt-card spotlight-card text-center flex flex-col items-center group cursor-default">
          <div className="text-2xl mb-2 text-pink-500 group-hover:scale-125 transition-transform duration-300">🌐</div>
          <div className="font-bold text-sm text-slate-900 dark:text-white">REST & GraphQL</div>
          <div className="text-[11px] text-pink-500 font-medium mt-0.5">Apollo Client</div>
        </div>

        
        <div data-category="state" className="skill-item p-4 rounded-xl glass-panel tilt-card spotlight-card text-center flex flex-col items-center group cursor-default">
          <div className="text-2xl mb-2 text-emerald-500 group-hover:scale-125 transition-transform duration-300">📡</div>
          <div className="font-bold text-sm text-slate-900 dark:text-white">WebSockets</div>
          <div className="text-[11px] text-emerald-500 font-medium mt-0.5">Real-time Data</div>
        </div>

        
        <div data-category="styling" className="skill-item p-4 rounded-xl glass-panel tilt-card spotlight-card text-center flex flex-col items-center group cursor-default">
          <div className="text-2xl mb-2 text-orange-500 group-hover:scale-125 transition-transform duration-300">🏷️</div>
          <div className="font-bold text-sm text-slate-900 dark:text-white">HTML5 & CSS3</div>
          <div className="text-[11px] text-orange-500 font-medium mt-0.5">Semantic Web</div>
        </div>

        
        <div data-category="tools" className="skill-item p-4 rounded-xl glass-panel tilt-card spotlight-card text-center flex flex-col items-center group cursor-default">
          <div className="text-2xl mb-2 text-green-600 group-hover:scale-125 transition-transform duration-300">🟢</div>
          <div className="font-bold text-sm text-slate-900 dark:text-white">Node.js</div>
          <div className="text-[11px] text-slate-500 font-medium mt-0.5">Express APIs</div>
        </div>

        
        <div data-category="tools" className="skill-item p-4 rounded-xl glass-panel tilt-card spotlight-card text-center flex flex-col items-center group cursor-default">
          <div className="text-2xl mb-2 text-purple-600 group-hover:scale-125 transition-transform duration-300">⚡</div>
          <div className="font-bold text-sm text-slate-900 dark:text-white">Vite & Webpack</div>
          <div className="text-[11px] text-slate-500 font-medium mt-0.5">Modern Bundling</div>
        </div>

        
        <div data-category="tools" className="skill-item p-4 rounded-xl glass-panel tilt-card spotlight-card text-center flex flex-col items-center group cursor-default">
          <div className="text-2xl mb-2 text-red-600 group-hover:scale-125 transition-transform duration-300">🐙</div>
          <div className="font-bold text-sm text-slate-900 dark:text-white">Git & GitHub</div>
          <div className="text-[11px] text-slate-500 font-medium mt-0.5">Version Control</div>
        </div>

        
        <div data-category="tools" className="skill-item p-4 rounded-xl glass-panel tilt-card spotlight-card text-center flex flex-col items-center group cursor-default">
          <div className="text-2xl mb-2 text-amber-600 group-hover:scale-125 transition-transform duration-300">🧪</div>
          <div className="font-bold text-sm text-slate-900 dark:text-white">Jest & RTL</div>
          <div className="text-[11px] text-slate-500 font-medium mt-0.5">Unit Testing</div>
        </div>

        
        <div data-category="tools" className="skill-item p-4 rounded-xl glass-panel tilt-card spotlight-card text-center flex flex-col items-center group cursor-default">
          <div className="text-2xl mb-2 text-blue-500 group-hover:scale-125 transition-transform duration-300">🐳</div>
          <div className="font-bold text-sm text-slate-900 dark:text-white">Docker & Cloud</div>
          <div className="text-[11px] text-slate-500 font-medium mt-0.5">MS Azure</div>
        </div>

        
        <div data-category="tools" className="skill-item p-4 rounded-xl glass-panel tilt-card spotlight-card text-center flex flex-col items-center group cursor-default">
          <div className="text-2xl mb-2 text-indigo-500 group-hover:scale-125 transition-transform duration-300">🤖</div>
          <div className="font-bold text-sm text-slate-900 dark:text-white">AI & LLM APIs</div>
          <div className="text-[11px] text-indigo-500 font-medium mt-0.5">Gemini / Groq</div>
        </div>
      </div>
    </div>
  </section>

  
  <section id="experience" className="py-24 bg-white/40 dark:bg-slate-900/40 border-y border-slate-200/60 dark:border-slate-800/60 z-10 relative">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="reveal">
        <div className="flex items-center space-x-3 mb-4">
          <span className="w-8 h-0.5 bg-blue-600"></span>
          <span className="text-xs sm:text-sm uppercase tracking-wider font-bold text-blue-600 dark:text-blue-400">Career Trajectory</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-12">
          Work Experience & Proven Track Record
        </h2>
      </div>

      <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 md:ml-6 space-y-12">
        
        <div className="relative pl-8 md:pl-10 reveal-left delay-100">
          
          <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-blue-600 border-4 border-white dark:border-[#0b0f19]">
            <span className="animate-ping absolute inset-0 rounded-full bg-blue-400 opacity-75"></span>
          </div>
          
          <div className="p-6 rounded-2xl glass-panel tilt-card spotlight-card">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Independent Frontend Consultant / React Engineer</h3>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 dark:bg-blue-950/80 dark:text-blue-300 w-fit">Feb 2026 – Present • Remote</span>
            </div>
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-4">
              Client & Startup Projects
            </div>
            <ul className="space-y-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 list-disc list-outside ml-4">
              <li>Delivered responsive <span className="font-semibold text-slate-900 dark:text-white">Next.js 14 (App Router)</span> and React 18 web applications for early-stage SaaS clients, turning Figma designs and PRDs into accessible production UIs.</li>
              <li>Built high-performance dashboards using TypeScript, Tailwind CSS, TanStack Query, and WebSockets; cut client page-load latency by <span className="font-bold text-emerald-500">45%</span> and achieved 95+ Lighthouse scores.</li>
              <li>Designed automated lead discovery and screening pipelines using Playwright, Python, and Groq/Gemini LLM APIs with zero manual overhead.</li>
              <li>Integrated REST and GraphQL APIs with optimistic UI caching and resilient error boundaries, eliminating duplicate roundtrips.</li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 font-mono text-slate-600 dark:text-slate-400">Next.js 14</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 font-mono text-slate-600 dark:text-slate-400">TypeScript</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 font-mono text-slate-600 dark:text-slate-400">WebSockets</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 font-mono text-slate-600 dark:text-slate-400">AI APIs</span>
            </div>
          </div>
        </div>

        
        <div className="relative pl-8 md:pl-10 reveal-left delay-200">
          <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-purple-600 border-4 border-white dark:border-[#0b0f19]"></div>
          
          <div className="p-6 rounded-2xl glass-panel tilt-card spotlight-card">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Software Engineer | Samin TekMindz</h3>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Aug 2025 – Jan 2026 • Noida</span>
            </div>
            <ul className="space-y-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 list-disc list-outside ml-4">
              <li>Owned frontend development of a Next.js (SSR/SSG) SaaS application serving <span className="font-semibold text-slate-900 dark:text-white">10,000+ monthly active users</span>.</li>
              <li>Built a shared library of <span className="font-semibold text-slate-900 dark:text-white">35+ reusable React components</span> documented in Storybook across 3 engineering teams, reducing feature delivery time by 28%.</li>
              <li>Built **Sparke**: a real-time EV charging station dashboard monitoring <span className="font-bold text-blue-500">500+ live hardware units</span> with WebSockets and Google Maps API; cut dashboard load time by 32% (3.5s to 2.4s) via memoization and list windowing.</li>
              <li>Built **CoolAnt**: implemented role-based access control (RBAC) and dynamic routing for <span className="font-semibold text-slate-900 dark:text-white">1,000+ simultaneously live projects</span> with zero permission-boundary defects reported in production.</li>
              <li>Cut redundant API calls by <span className="font-bold text-emerald-500">60%</span> with TanStack Query and lifted Core Web Vitals from Poor to Good.</li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 font-mono text-slate-600 dark:text-slate-400">React.js</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 font-mono text-slate-600 dark:text-slate-400">Next.js</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 font-mono text-slate-600 dark:text-slate-400">TanStack Query</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 font-mono text-slate-600 dark:text-slate-400">Storybook</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 font-mono text-slate-600 dark:text-slate-400">WebSockets</span>
            </div>
          </div>
        </div>

        
        <div className="relative pl-8 md:pl-10 reveal-left delay-300">
          <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-emerald-600 border-4 border-white dark:border-[#0b0f19]"></div>
          
          <div className="p-6 rounded-2xl glass-panel tilt-card spotlight-card">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Frontend Developer | Successive Digital</h3>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Dec 2021 – Jan 2025 • Pune</span>
            </div>
            <ul className="space-y-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 list-disc list-outside ml-4">
              <li>Built **Plan Manager** (Dentsu Enterprise Media Planning Tool): an Excel-like data grid rendering and editing <span className="font-bold text-blue-500">10,000+ cells</span> per plan; debounced state management eliminated browser freezes.</li>
              <li>Implemented real-time multi-user synchronization with WebSockets, reducing stale-data errors by 30% and saving each media planner 2 hours per cycle.</li>
              <li>Mentored 3 junior developers on React architecture and code reviews; eliminated ~30 manual QA runs per sprint with Jest/RTL test coverage.</li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 font-mono text-slate-600 dark:text-slate-400">React.js</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 font-mono text-slate-600 dark:text-slate-400">Large Data Grids</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 font-mono text-slate-600 dark:text-slate-400">WebSockets</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 font-mono text-slate-600 dark:text-slate-400">Jest</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  
  <section id="projects" className="py-24 z-10 relative">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 reveal">
        <div>
          <div className="flex items-center space-x-3 mb-3">
            <span className="w-8 h-0.5 bg-blue-600"></span>
            <span className="text-xs sm:text-sm uppercase tracking-wider font-bold text-blue-600 dark:text-blue-400">Engineering Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Featured Engineering Projects
          </h2>
        </div>
        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-md mt-2 md:mt-0">
          Enterprise platforms and open-source applications demonstrating architectural clean code, scalability, and performance.
        </p>
      </div>

      
      <div className="flex flex-wrap items-center gap-2 mb-10 reveal">
        <button data-category="all" className="project-filter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-blue-600 text-white transition-all shadow-md hover:scale-105">All Projects</button>
        <button data-category="react" className="project-filter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:scale-105">React & Next.js</button>
        <button data-category="enterprise" className="project-filter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:scale-105">Enterprise SaaS & IoT</button>
        <button data-category="ai" className="project-filter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:scale-105">AI & Systems</button>
      </div>

      
      <div id="projects-grid" className="grid grid-cols-1 md:grid-cols-2 gap-8">

        
        <div data-category="enterprise react" className="project-item rounded-3xl glass-panel tilt-card spotlight-card overflow-hidden border border-slate-200 dark:border-slate-800 reveal-scale delay-100 group flex flex-col justify-between">
          <div className="browser-mockup border-none rounded-t-3xl">
            <div className="browser-header">
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              </div>
              <div className="text-[11px] font-mono text-slate-400 truncate max-w-[200px]">sparke.iot/telemetry-monitor</div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/10 text-blue-500">ENTERPRISE IoT</span>
            </div>
          </div>
          <div className="p-7 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                Sparke — Enterprise EV Charging Network Platform
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
                Real-time React telemetry dashboard monitoring <span className="font-bold text-slate-900 dark:text-white">500+ live EV hardware stations</span> across multiple geographical zones with WebSockets, Chart.js, and Google Maps integration.
              </p>
              <div className="space-y-1.5 mb-6 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-start space-x-2">
                  <i data-lucide="check" className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i>
                  <span>Reduced dashboard load time by 32% (3.5s to 2.4s) via memoization & list windowing</span>
                </div>
                <div className="flex items-start space-x-2">
                  <i data-lucide="check" className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i>
                  <span>Engineered responsive, cross-browser components with consistent behavior</span>
                </div>
              </div>
            </div>
            <div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-600 dark:text-slate-400 mb-4">
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">React.js</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">WebSockets</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">Google Maps API</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">Chart.js</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">AWS S3</span>
              </div>
              <div className="text-xs font-semibold text-slate-400 flex items-center space-x-1">
                <i data-lucide="lock" className="w-3.5 h-3.5"></i>
                <span>Enterprise Client Product • Samin TekMindz</span>
              </div>
            </div>
          </div>
        </div>

        
        <div data-category="enterprise react" className="project-item rounded-3xl glass-panel tilt-card spotlight-card overflow-hidden border border-slate-200 dark:border-slate-800 reveal-scale delay-200 group flex flex-col justify-between">
          <div className="browser-mockup border-none rounded-t-3xl">
            <div className="browser-header">
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              </div>
              <div className="text-[11px] font-mono text-slate-400 truncate max-w-[200px]">dentsu.app/media-plan-manager</div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-500/10 text-purple-500">LARGE DATA GRID</span>
            </div>
          </div>
          <div className="p-7 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                Plan Manager — Dentsu Enterprise Media Planning Tool
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
                Excel-grade reactive data grid rendering and editing <span className="font-bold text-slate-900 dark:text-white">10,000+ cells</span> per media plan. Debounced state handling and WebSockets synchronization eliminated browser freezing complaints.
              </p>
              <div className="space-y-1.5 mb-6 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-start space-x-2">
                  <i data-lucide="check" className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i>
                  <span>Real-time multi-user sync with WebSockets, cutting stale-data errors by 30%</span>
                </div>
                <div className="flex items-start space-x-2">
                  <i data-lucide="check" className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i>
                  <span>Saved each media planner 2 hours per cycle with copy-paste & cell validation</span>
                </div>
              </div>
            </div>
            <div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-600 dark:text-slate-400 mb-4">
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">React.js</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">TypeScript</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">HandsOnTable</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">WebSockets</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">Redux</span>
              </div>
              <div className="text-xs font-semibold text-slate-400 flex items-center space-x-1">
                <i data-lucide="lock" className="w-3.5 h-3.5"></i>
                <span>Enterprise SaaS Platform • Successive Digital</span>
              </div>
            </div>
          </div>
        </div>

        
        <div data-category="ai" className="project-item rounded-3xl glass-panel tilt-card spotlight-card overflow-hidden border border-slate-200 dark:border-slate-800 reveal-scale delay-100 group flex flex-col justify-between">
          <div className="browser-mockup border-none rounded-t-3xl">
            <div className="browser-header">
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              </div>
              <div className="text-[11px] font-mono text-slate-400 truncate max-w-[200px]">github.com/naukri-linkedin-ai</div>
              <a href="https://github.com/dev-abhishekanand/Naukri-LinkedIn-automate" target="_blank" className="p-1 rounded bg-slate-200 dark:bg-slate-800 text-slate-400 hover:text-white">
                <svg className="w-3.5 h-3.5 fill-current inline-block" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
              </a>
            </div>
          </div>
          <div className="p-7 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                Naukri & LinkedIn AI Job Automation Suite
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
                Production-grade automation suite that searches target roles, answers complex screening questionnaires via Gemini LLM, tailors ATS-compliant PDF resumes, conducts automated recruiter outreach, and syncs to Google Sheets.
              </p>
              <div className="space-y-1.5 mb-6 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-start space-x-2">
                  <i data-lucide="check" className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i>
                  <span>Autonomous questionnaire solver answering technical questions with profile evidence</span>
                </div>
                <div className="flex items-start space-x-2">
                  <i data-lucide="check" className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i>
                  <span>Automated daily headline rotation schedulers via macOS Launchd</span>
                </div>
              </div>
            </div>
            <div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-600 dark:text-slate-400 mb-4">
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">Python</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">Playwright</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">Gemini LLM</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">Sheets API</span>
              </div>
              <a href="https://github.com/dev-abhishekanand/Naukri-LinkedIn-automate" target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-2 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:translate-x-1 transition-transform">
                <span>View Codebase</span>
                <i data-lucide="arrow-up-right" className="w-4 h-4"></i>
              </a>
            </div>
          </div>
        </div>

        
        <div data-category="react enterprise" className="project-item rounded-3xl glass-panel tilt-card spotlight-card overflow-hidden border border-slate-200 dark:border-slate-800 reveal-scale delay-200 group flex flex-col justify-between">
          <div className="browser-mockup border-none rounded-t-3xl">
            <div className="browser-header">
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              </div>
              <div className="text-[11px] font-mono text-slate-400 truncate max-w-[200px]">omniful-sku.netlify.app</div>
              <a href="https://omniful-sku-order-management.netlify.app/" target="_blank" className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-500 font-bold text-[10px] flex items-center space-x-1">
                <span>LIVE DEMO</span>
                <i data-lucide="external-link" className="w-3 h-3"></i>
              </a>
            </div>
          </div>
          <div className="p-7 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                Omniful SKU & Order Management System
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
                Complete order fulfillment dashboard featuring infinite-scroll SKU batch search, dynamic multi-item order creation with real-time tax calculation, and tab-based status workflows.
              </p>
              <div className="space-y-1.5 mb-6 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-start space-x-2">
                  <i data-lucide="check" className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i>
                  <span>Strict memoization with React.memo, useMemo, and useCallback</span>
                </div>
                <div className="flex items-start space-x-2">
                  <i data-lucide="check" className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i>
                  <span>Custom useOrderForm hook and localized toast notification system</span>
                </div>
              </div>
            </div>
            <div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-600 dark:text-slate-400 mb-4">
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">React 18</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">Vite</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">Context API</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">LocalStorage</span>
              </div>
              <div className="flex items-center space-x-4">
                <a href="https://omniful-sku-order-management.netlify.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:translate-x-1 transition-transform">
                  <span>Open Live App</span>
                  <i data-lucide="arrow-up-right" className="w-4 h-4"></i>
                </a>
                <a href="https://github.com/dev-abhishekanand/sku-order-management" target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-1 text-sm font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white">
                  <svg className="w-3.5 h-3.5 fill-current inline-block" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
                  <span>Source Code</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        
        <div data-category="react ai" className="project-item rounded-3xl glass-panel tilt-card spotlight-card overflow-hidden border border-slate-200 dark:border-slate-800 reveal-scale delay-300 group flex flex-col justify-between">
          <div className="browser-mockup border-none rounded-t-3xl">
            <div className="browser-header">
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              </div>
              <div className="text-[11px] font-mono text-slate-400 truncate max-w-[200px]">netflix-gpt.app</div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-500/10 text-red-500">AI STREAMING</span>
            </div>
          </div>
          <div className="p-7 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                Netflix GPT — AI-Driven Movie Discovery
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
                Streaming platform interface paired with an intelligent recommendation engine powered by OpenAI GPT and Gemini. Features Firebase authentication and TMDB media streaming.
              </p>
              <div className="space-y-1.5 mb-6 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-start space-x-2">
                  <i data-lucide="check" className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i>
                  <span>Redux Toolkit global state store for user auth and media queries</span>
                </div>
                <div className="flex items-start space-x-2">
                  <i data-lucide="check" className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i>
                  <span>Background trailer playback engine with dynamic TMDB video stream</span>
                </div>
              </div>
            </div>
            <div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-600 dark:text-slate-400 mb-4">
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">React 19</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">Tailwind CSS 4</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">Redux Toolkit</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">Firebase Auth</span>
              </div>
              <a href="https://github.com/dev-abhishekanand/netflix-gpt" target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-2 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:translate-x-1 transition-transform">
                <span>View Codebase</span>
                <i data-lucide="arrow-up-right" className="w-4 h-4"></i>
              </a>
            </div>
          </div>
        </div>

        
        <div data-category="react enterprise" className="project-item rounded-3xl glass-panel tilt-card spotlight-card overflow-hidden border border-slate-200 dark:border-slate-800 reveal-scale delay-400 group flex flex-col justify-between">
          <div className="browser-mockup border-none rounded-t-3xl">
            <div className="browser-header">
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              </div>
              <div className="text-[11px] font-mono text-slate-400 truncate max-w-[200px]">coolant.saas/project-hub</div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500">MULTI-TENANT SAAS</span>
            </div>
          </div>
          <div className="p-7 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                CoolAnt — Multi-Tenant SaaS Project Platform
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
                Enterprise SaaS platform managing <span className="font-bold text-slate-900 dark:text-white">1,000+ live projects simultaneously</span> with fine-grained role-based access control (RBAC) and dynamic drill-down financial analytics.
              </p>
              <div className="space-y-1.5 mb-6 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-start space-x-2">
                  <i data-lucide="check" className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i>
                  <span>Zero permission-boundary defects reported across multi-tenant production</span>
                </div>
                <div className="flex items-start space-x-2">
                  <i data-lucide="check" className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i>
                  <span>Replaced manual Excel workflows with interactive drill-down reporting</span>
                </div>
              </div>
            </div>
            <div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-600 dark:text-slate-400 mb-4">
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">Next.js SSR</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">TypeScript</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">TanStack Query</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">GraphQL</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">RBAC</span>
              </div>
              <div className="text-xs font-semibold text-slate-400 flex items-center space-x-1">
                <i data-lucide="lock" className="w-3.5 h-3.5"></i>
                <span>Enterprise SaaS Platform • Samin TekMindz</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>

  
  <section id="education" className="py-24 bg-white/40 dark:bg-slate-900/40 border-y border-slate-200/60 dark:border-slate-800/60 z-10 relative">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="reveal">
        <div className="flex items-center space-x-3 mb-4">
          <span className="w-8 h-0.5 bg-blue-600"></span>
          <span className="text-xs sm:text-sm uppercase tracking-wider font-bold text-blue-600 dark:text-blue-400">Formal Background</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-10">
          Education & Engineering Foundations
        </h2>
      </div>

      <div className="p-8 rounded-3xl glass-panel tilt-card spotlight-card border border-slate-200 dark:border-slate-800 reveal-scale">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <i data-lucide="graduation-cap" className="w-7 h-7"></i>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Bachelor of Technology (B.Tech)</h3>
              <div className="text-sm font-semibold text-blue-600 dark:text-blue-400">Information Technology (IT)</div>
            </div>
          </div>
          <div className="text-left md:text-right">
            <div className="text-sm font-bold text-slate-800 dark:text-slate-200">Biju Patnaik University of Technology (BPUT)</div>
            <div className="text-xs text-slate-500 font-mono mt-0.5">2016 – 2020 • Odisha, India</div>
          </div>
        </div>

        <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Core Engineering Disciplines</h4>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Data Structures & Algorithms, Object-Oriented Software Design, Operating Systems, Database Management Systems.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Software Architecture</h4>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Component-based design, state determinism, micro-frontends, caching strategies, and REST/GraphQL API contracts.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Leadership & Mentorship</h4>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Mentored 3 junior developers at Successive Digital, standardized clean code reviews, and contributed to frontend playbooks.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  
  <section id="terminal" className="py-24 z-10 relative">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-xl mx-auto mb-10 reveal">
        <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-wider font-bold text-emerald-600 dark:text-emerald-400 mb-2">
          <i data-lucide="terminal" className="w-4 h-4"></i>
          <span>Developer Console</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Interactive CLI Terminal
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mt-2 text-xs sm:text-sm">
          Type commands or click quick action chips to query background, download resume, or get in touch.
        </p>

        
        <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs font-mono">
          <button onClick={() => window.runTerminalCommand?.("skills")} className="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-emerald-400 hover:scale-105 transition-all">skills</button>
          <button onClick={() => window.runTerminalCommand?.("experience")} className="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-emerald-400 hover:scale-105 transition-all">experience</button>
          <button onClick={() => window.runTerminalCommand?.("resume")} className="px-2.5 py-1 rounded-lg bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-300 hover:scale-105 transition-all font-semibold">resume</button>
          <button onClick={() => window.runTerminalCommand?.("contact")} className="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-emerald-400 hover:scale-105 transition-all">contact</button>
          <button onClick={() => window.runTerminalCommand?.("clear")} className="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-500 hover:text-red-400 transition-all">clear</button>
        </div>
      </div>

      
      <div className="terminal-window reveal-scale">
        <div className="terminal-header">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block"></span>
          </div>
          <span className="text-xs text-slate-400 font-mono">abhishek-anand-portfolio-shell v2.0</span>
          <span className="text-[10px] text-emerald-400 font-mono">● bash</span>
        </div>
        <div className="terminal-body">
          <div id="terminal-output">
            <div className="text-slate-400 mb-2">Welcome to Abhishek Anand's interactive portfolio CLI!</div>
            <div className="text-slate-500 mb-3 text-xs">Type <span className="text-blue-400 font-bold">help</span> to see all available commands, or try clicking the chips above.</div>
          </div>
          <div className="flex items-center space-x-2 mt-2 pt-2 border-t border-slate-800/80">
            <span className="text-emerald-400 font-bold shrink-0">visitor@portfolio:~$</span>
            <input id="terminal-input" type="text" placeholder="type 'skills', 'experience', 'resume', or 'contact'..." className="bg-transparent text-slate-100 outline-none w-full font-mono text-xs sm:text-sm" />
          </div>
        </div>
      </div>
    </div>
  </section>

  
  <section id="services" className="py-24 z-10 relative">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <span className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-semibold uppercase tracking-wider mb-3">
          <i data-lucide="briefcase" className="w-3.5 h-3.5"></i>
          <span>Freelance &amp; Consulting Services</span>
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
          Websites &amp; React Modernization for <span className="gradient-text">Businesses &amp; Startups</span>
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
          Whether you need a brand-new website or want to rebuild a slow legacy site into a fast React / Next.js application, I deliver clean, conversion-focused web products.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="p-6 rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-blue-500/50 transition-all flex flex-col justify-between">
          <div>
            <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
              <i data-lucide="rocket" className="w-5 h-5"></i>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Startup &amp; Corporate Websites</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
              High-speed, SEO-ready company websites, SaaS landing pages, and product portals built with React.js, Next.js, and Tailwind CSS from Figma or scratch.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 pt-2">
            <a href="mailto:abhishek.anand.7601@gmail.com?subject=Quote%20Request%3A%20Startup%20%2F%20Corporate%20Website" className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-all">
              <i data-lucide="mail" className="w-3.5 h-3.5"></i>
              <span>Request Quote</span>
            </a>
            <a href="https://wa.me/918839617601?text=Hi%20Abhishek%2C%20I%27m%20interested%20in%20a%20Startup%20%2F%20Corporate%20Website." target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-all">
              <i data-lucide="message-circle" className="w-3.5 h-3.5"></i>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-purple-500/50 transition-all flex flex-col justify-between">
          <div>
            <div className="w-11 h-11 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4">
              <i data-lucide="refresh-cw" className="w-5 h-5"></i>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Legacy Website &rarr; Modern React</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
              Restructure and rebuild outdated HTML, jQuery, or slow WordPress websites into modern, mobile-first React / Next.js applications with Core Web Vitals optimization.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 pt-2">
            <a href="mailto:abhishek.anand.7601@gmail.com?subject=Quote%20Request%3A%20Website%20Modernization%20to%20React" className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-all">
              <i data-lucide="mail" className="w-3.5 h-3.5"></i>
              <span>Request Quote</span>
            </a>
            <a href="https://wa.me/918839617601?text=Hi%20Abhishek%2C%20I%20want%20to%20modernize%20my%20existing%20website%20into%20React." target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-all">
              <i data-lucide="message-circle" className="w-3.5 h-3.5"></i>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-emerald-500/50 transition-all flex flex-col justify-between">
          <div>
            <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
              <i data-lucide="store" className="w-5 h-5"></i>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Small Business Digital Presence</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
              Complete business websites for clinics, coaching centers, real estate, restaurants, and local brands—with WhatsApp lead capture, Google Maps, and fast turnaround.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 pt-2">
            <a href="mailto:abhishek.anand.7601@gmail.com?subject=Quote%20Request%3A%20Small%20Business%20Website" className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-all">
              <i data-lucide="mail" className="w-3.5 h-3.5"></i>
              <span>Request Quote</span>
            </a>
            <a href="https://wa.me/918839617601?text=Hi%20Abhishek%2C%20I%20need%20a%20website%20for%20my%20business." target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-all">
              <i data-lucide="message-circle" className="w-3.5 h-3.5"></i>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-amber-500/50 transition-all flex flex-col justify-between">
          <div>
            <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
              <i data-lucide="gauge" className="w-5 h-5"></i>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">SaaS Dashboards &amp; Speed Audits</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
              Custom analytics/admin dashboards (TanStack Query, WebSockets, data grids) and Lighthouse / Core Web Vitals optimization to cut load times and boost conversions.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 pt-2">
            <a href="mailto:abhishek.anand.7601@gmail.com?subject=Quote%20Request%3A%20SaaS%20Dashboard%20%2F%20Speed%20Audit" className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-all">
              <i data-lucide="mail" className="w-3.5 h-3.5"></i>
              <span>Request Quote</span>
            </a>
            <a href="https://wa.me/918839617601?text=Hi%20Abhishek%2C%20I%27d%20like%20help%20with%20a%20SaaS%20dashboard%20or%20website%20performance%20audit." target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-all">
              <i data-lucide="message-circle" className="w-3.5 h-3.5"></i>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5 rounded-2xl bg-slate-100/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Step 1</span>
          <p className="text-sm font-semibold text-slate-900 dark:text-white mt-1">Free 15-Min Discovery &amp; Site Audit</p>
        </div>
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">Step 2</span>
          <p className="text-sm font-semibold text-slate-900 dark:text-white mt-1">Clear Scope, Quote &amp; Timeline</p>
        </div>
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Step 3</span>
          <p className="text-sm font-semibold text-slate-900 dark:text-white mt-1">Build, Launch &amp; Full Handover</p>
        </div>
      </div>
    </div>
  </section>

  
  <section id="contact" className="py-24 bg-white/40 dark:bg-slate-900/40 border-t border-slate-200/60 dark:border-slate-800/60 z-10 relative">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        
        <div className="lg:col-span-6 space-y-6 reveal-left">
          <div className="flex items-center space-x-3 mb-2">
            <span className="w-8 h-0.5 bg-blue-600"></span>
            <span className="text-xs sm:text-sm uppercase tracking-wider font-bold text-blue-600 dark:text-blue-400">Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Ready to build something exceptional together?
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            I am available to join immediately with <span className="font-bold text-slate-900 dark:text-white">0 days notice</span>. Open for Full-Time <span className="font-semibold text-blue-600 dark:text-blue-400">Frontend Engineer / SDE-2 (React)</span> positions across Bengaluru, Hyderabad, Pune, Noida, Gurgaon, Delhi, Mumbai, Chennai, and Remote.
          </p>

          <div className="space-y-3.5 pt-2">
            
            <div className="p-4 rounded-2xl glass-panel tilt-card spotlight-card flex items-center justify-between border-blue-500/30">
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <svg className="w-5 h-5 fill-current inline-block" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Official LinkedIn</div>
                  <a href="https://www.linkedin.com/in/abhishekreactdeveloper/" target="_blank" rel="noopener noreferrer" className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white hover:text-blue-600">
                    linkedin.com/in/abhishekreactdeveloper
                  </a>
                </div>
              </div>
              <a href="https://www.linkedin.com/in/abhishekreactdeveloper/" target="_blank" rel="noopener noreferrer" className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-all hover:scale-105 active:scale-95 shadow-sm">
                Connect
              </a>
            </div>

            
            <div className="p-4 rounded-2xl glass-panel tilt-card spotlight-card flex items-center justify-between">
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 flex items-center justify-center">
                  <i data-lucide="mail" className="w-5 h-5"></i>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Email Address</div>
                  <a href="mailto:abhishek.anand.7601@gmail.com" className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white hover:text-blue-600">
                    abhishek.anand.7601@gmail.com
                  </a>
                </div>
              </div>
              <button onClick={() => window.copyToClipboard?.("abhishek.anand.7601@gmail.com", "Email")} className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-200/80 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all hover:scale-105 active:scale-95">
                Copy
              </button>
            </div>

            
            <div className="p-4 rounded-2xl glass-panel tilt-card spotlight-card flex items-center justify-between">
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <i data-lucide="phone" className="w-5 h-5"></i>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Phone / WhatsApp</div>
                  <a href="tel:+918839617601" className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white hover:text-emerald-600">
                    +91-8839617601
                  </a>
                </div>
              </div>
              <button onClick={() => window.copyToClipboard?.("+918839617601", "Phone")} className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-200/80 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all hover:scale-105 active:scale-95">
                Copy
              </button>
            </div>

            
            <div className="p-4 rounded-2xl glass-panel tilt-card spotlight-card flex items-center justify-between">
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 flex items-center justify-center">
                  <svg className="w-5 h-5 fill-current inline-block" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">GitHub Profile</div>
                  <a href="https://github.com/dev-abhishekanand" target="_blank" rel="noopener noreferrer" className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white hover:text-blue-600">
                    github.com/dev-abhishekanand
                  </a>
                </div>
              </div>
              <a href="https://github.com/dev-abhishekanand" target="_blank" rel="noopener noreferrer" className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 transition-all hover:scale-105">
                Visit
              </a>
            </div>
          </div>
        </div>

        
        <div className="lg:col-span-6 reveal-right">
          <div className="p-8 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 shadow-2xl relative">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Send Direct Inquiry</h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-6">
              Fill in your message and it will instantly open your mail client ready to send.
            </p>

            <form id="contact-form" className="space-y-4">
              <div>
                <label htmlFor="form-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Your Name</label>
                <input id="form-name" type="text" required placeholder="e.g. John Doe / Tech Recruiter" className="w-full px-4 py-3 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm transition-all" />
              </div>

              <div>
                <label htmlFor="form-email" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Your Email</label>
                <input id="form-email" type="email" required placeholder="recruiter@company.com" className="w-full px-4 py-3 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm transition-all" />
              </div>

              <div>
                <label htmlFor="form-message" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Message / Role Details</label>
                <textarea id="form-message" rows={4} required placeholder="Hi Abhishek, we are hiring for a Senior Frontend / React Developer role..." className="w-full px-4 py-3 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none transition-all"></textarea>
              </div>

              <button type="submit" className="w-full py-3.5 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 transition-all hover:scale-102 active:scale-98 flex items-center justify-center space-x-2">
                <i data-lucide="send" className="w-4 h-4"></i>
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  </section>

  
  <footer className="py-8 border-t border-slate-200 dark:border-slate-800/80 text-center text-xs text-slate-500 dark:text-slate-400 z-10 relative">
    <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div>
        © 2026 Abhishek Anand. Built for and hosted natively on <span className="font-semibold text-slate-700 dark:text-slate-300">GitHub Pages</span>.
      </div>
      <div className="flex items-center space-x-6">
        <a href="Abhishek_Anand_Resume.pdf" download="Abhishek_Anand_Resume.pdf" className="text-blue-500 font-semibold hover:underline">Download Resume</a>
        <a href="https://www.linkedin.com/in/abhishekreactdeveloper/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors">LinkedIn</a>
        <a href="https://github.com/dev-abhishekanand" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors">GitHub</a>
        <a href="#" className="hover:text-blue-500 transition-colors">Back to top ↑</a>
      </div>
    </div>
  </footer>

  
  
  
  

    </>
  );
}
