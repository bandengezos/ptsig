/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Shield, 
  Cpu, 
  Globe, 
  ArrowRight, 
  Layers, 
  Menu, 
  X,
  ChevronRight,
  Fingerprint,
  Users,
  Eye,
  ShieldCheck,
  Building,
  Mail,
  Phone,
  ArrowUpRight,
  MonitorCheck,
  Lock,
  Boxes
} from 'lucide-react';

// --- Shared Components ---

const Preloader = () => (
  <motion.div
    initial={{ opacity: 1 }}
    exit={{ opacity: 0, transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } }}
    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
  >
    <div className="relative">
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 1, 0.3],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="w-24 h-24 border border-electric-cyan/30 rounded-full"
      />
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="text-2xl font-display font-bold text-white tracking-widest">PTSIG</div>
      </motion.div>
    </div>
    <motion.div 
      initial={{ width: 0 }}
      animate={{ width: "200px" }}
      transition={{ duration: 2, ease: "easeInOut" }}
      className="h-px bg-electric-cyan/20 mt-8 relative"
    >
      <motion.div 
        animate={{ left: ["0%", "100%", "0%"] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 w-10 h-px bg-electric-cyan shadow-[0_0_10px_#00E5FF]"
      />
    </motion.div>
  </motion.div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Solutions', path: '/solutions' },
    { name: 'Services', path: '/services' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-background/80 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-2xl font-display font-bold tracking-tighter text-white">
          PTSIG
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              className={`text-sm font-display tracking-tight transition-colors ${location.pathname === link.path ? 'text-electric-cyan border-b border-electric-cyan pb-1' : 'text-slate-400 hover:text-white'}`}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/contact"
            className="bg-electric-cyan text-midnight-blue px-6 py-2 rounded font-display font-bold text-sm tracking-tight hover:bg-cyan-300 transition-all"
          >
            Secure Portal
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="md:hidden absolute top-20 left-0 w-full bg-slate-900 border-b border-white/10 p-6 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`text-lg font-display tracking-tight ${location.pathname === link.path ? 'text-electric-cyan' : 'text-slate-400'}`}
              >
                {link.name}
              </Link>
            ))}
            <button className="bg-electric-cyan text-midnight-blue w-full py-4 rounded font-bold mt-4">Secure Portal</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const PageWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pt-24"
    >
      {children}
    </motion.div>
  );
};

// --- Page Components ---

const Home = () => {
  return (
    <PageWrapper>
      <section className="max-w-7xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1 space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-3 px-4 py-2 glass-panel rounded-full border-electric-cyan/20"
          >
            <ShieldCheck className="w-4 h-4 text-electric-cyan" />
            <span className="text-xs font-bold text-electric-cyan tracking-widest uppercase">Institutional Trust secured</span>
          </motion.div>
          <h1 className="text-6xl lg:text-8xl font-display font-bold tracking-tighter text-white leading-[0.9]">
            Integrated <br />
            <span className="text-electric-cyan italic">Identity</span> <br />
            Intelligence
          </h1>
          <p className="text-xl text-slate-400 max-w-xl leading-relaxed">
            PTSIG provides military-grade biometric and identity management solutions designed for government institutions and global enterprises requiring absolute precision.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <Link to="/contact" className="bg-electric-cyan text-midnight-blue px-10 py-5 rounded-xl font-bold flex items-center justify-center gap-3 group transition-all hover:shadow-[0_0_30px_rgba(0,229,255,0.3)]">
              Secure Consult <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/solutions" className="glass-panel text-white px-10 py-5 rounded-xl font-bold hover:bg-white/5 transition-all text-center">
              Explore Ecosystem
            </Link>
          </div>
        </div>
        <div className="flex-1 relative">
          <div className="absolute inset-0 bg-electric-cyan/10 blur-[100px] -z-10" />
          <div className="glass-panel p-2 rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000" 
              alt="High-tech security" 
              className="rounded-2xl grayscale opacity-80 hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </section>

      {/* Solutions Preview */}
      <section className="bg-surface-card/20 py-32 border-y border-white/5 mt-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl lg:text-6xl font-display font-bold mb-8">Biometric <br /> <span className="text-electric-cyan">Excellence</span></h2>
            <div className="space-y-12">
              <div className="flex gap-6 group">
                <div className="w-16 h-16 rounded-2xl bg-electric-cyan/10 flex items-center justify-center text-electric-cyan group-hover:bg-electric-cyan group-hover:text-midnight-blue transition-all">
                  <Eye className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Iris & Face Verification</h3>
                  <p className="text-slate-400">99.9% accuracy under variable lighting conditions. NIST-certified recognition.</p>
                </div>
              </div>
              <div className="flex gap-6 group">
                <div className="w-16 h-16 rounded-2xl bg-electric-cyan/10 flex items-center justify-center text-electric-cyan group-hover:bg-electric-cyan group-hover:text-midnight-blue transition-all">
                  <Fingerprint className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Sub-dermal Sensing</h3>
                  <p className="text-slate-400">Advanced ultrasonic fingerprint detection for absolute live-tissue verification.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-panel p-8 rounded-3xl space-y-4">
              <Layers className="text-electric-cyan w-8 h-8" />
              <div className="text-3xl font-display font-bold">10M+</div>
              <div className="text-xs font-bold tracking-widest uppercase text-slate-500">Verified IDs</div>
            </div>
            <div className="glass-panel p-8 rounded-3xl space-y-4 translate-y-8">
              <Globe className="text-electric-cyan w-8 h-8" />
              <div className="text-3xl font-display font-bold">24/7</div>
              <div className="text-xs font-bold tracking-widest uppercase text-slate-500">Global Uptime</div>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}

const Solutions = () => (
  <PageWrapper>
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="mb-20 text-center max-w-3xl mx-auto">
        <h1 className="text-5xl lg:text-7xl font-display font-bold mb-6">Security <span className="text-electric-cyan italic">Ecosystem</span></h1>
        <p className="text-slate-400 text-lg">Sophisticated identity layers for a connected world. Our modular approach ensures total data sovereignty.</p>
      </div>

      <div className="grid md:grid-cols-12 gap-6">
        <div className="md:col-span-8 glass-panel p-12 rounded-[2.5rem] relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
            <Lock className="w-64 h-64 text-electric-cyan" />
          </div>
          <div className="relative z-10 max-w-xl">
            <MonitorCheck className="text-electric-cyan w-12 h-12 mb-8" />
            <h2 className="text-4xl font-display font-bold mb-6 italic">Electronic KYC (E-KYC)</h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Automated document verification linkage with national registries. Real-time OCR and liveness detection powered by integrated global engines.
            </p>
            <div className="flex gap-4">
              <span className="px-4 py-2 bg-white/5 rounded-lg text-xs font-bold border border-white/10 uppercase tracking-widest">OCR Verification</span>
              <span className="px-4 py-2 bg-white/5 rounded-lg text-xs font-bold border border-white/10 uppercase tracking-widest">Registry Sync</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-4 glass-panel p-12 rounded-[2.5rem] bg-gradient-to-br from-midnight-blue to-transparent">
          <Fingerprint className="text-electric-cyan w-12 h-12 mb-8" />
          <h2 className="text-3xl font-display font-bold mb-6">Biometric Suite</h2>
          <p className="text-slate-400 mb-8 leading-relaxed">Multimodal recognition platform including fingerprint, iris, and facial analytics.</p>
          <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "85%" }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="h-full bg-electric-cyan"
            />
          </div>
          <div className="mt-4 text-[10px] uppercase font-bold tracking-tighter text-slate-500">Processing Efficiency: 850ms peak</div>
        </div>

        <div className="md:col-span-4 glass-panel p-12 rounded-[2.5rem]">
          <Boxes className="text-electric-cyan w-12 h-12 mb-8" />
          <h2 className="text-2xl font-display font-bold mb-4 italic">SDK Integration</h2>
          <p className="text-slate-400 text-sm">Lightweight mobile and web SDKs for seamless native application security hooks.</p>
        </div>

        <div className="md:col-span-8 glass-panel p-12 rounded-[2.5rem] flex items-center gap-12 bg-surface-card/10 border-electric-cyan/10">
          <div className="flex-1">
            <h2 className="text-3xl font-display font-bold mb-6">Unified Data Sovereignty</h2>
            <p className="text-slate-400 leading-relaxed">On-premise and air-gapped deployment options to maintain absolute control over sensitive citizen data.</p>
          </div>
          <Shield className="hidden md:block w-32 h-32 text-electric-cyan/20" />
        </div>
      </div>
    </section>
  </PageWrapper>
);

const Services = () => (
  <PageWrapper>
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="mb-20">
        <h1 className="text-5xl lg:text-7xl font-display font-bold italic mb-6">Strategic <br /> <span className="text-electric-cyan">Architecture</span></h1>
        <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">Consulting and elite technical support designed to fortify digital infrastructure for government agencies and enterprise environments.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="glass-panel p-12 rounded-3xl group hover:border-electric-cyan/20 transition-all cursor-crosshair">
          <Users className="text-electric-cyan w-12 h-12 mb-8" />
          <h2 className="text-3xl font-display font-bold mb-6">Elite Support</h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-8">
            Our dedicated engineers provide proactive maintenance and incident response 24/7. We weave security into your organization's DNA.
          </p>
          <div className="grid grid-cols-2 gap-6 pt-8 border-t border-white/5">
            <div>
              <div className="text-2xl font-display font-bold text-white">99.9%</div>
              <div className="text-xs uppercase font-bold text-slate-500 tracking-widest">Uptime commitment</div>
            </div>
            <div>
              <div className="text-2xl font-display font-bold text-white">&lt;15min</div>
              <div className="text-xs uppercase font-bold text-slate-500 tracking-widest">Response Time</div>
            </div>
          </div>
        </div>

        <div className="glass-panel p-12 rounded-3xl group hover:border-electric-cyan/20 transition-all">
          <Zap className="text-electric-cyan w-12 h-12 mb-8" />
          <h2 className="text-3xl font-display font-bold mb-6">Consulting</h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-8">
            Strategic architectural planning for ISO 27001 readiness and national identity infrastructure design.
          </p>
          <ul className="space-y-4 text-sm text-white">
            <li className="flex items-center gap-3"><MonitorCheck className="w-4 h-4 text-electric-cyan" /> Risk Mitigation strategies</li>
            <li className="flex items-center gap-3"><MonitorCheck className="w-4 h-4 text-electric-cyan" /> Governance frameworks</li>
            <li className="flex items-center gap-3"><MonitorCheck className="w-4 h-4 text-electric-cyan" /> Regulatory compliance audits</li>
          </ul>
        </div>
      </div>
    </section>
  </PageWrapper>
);

const About = () => (
  <PageWrapper>
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <h1 className="text-5xl lg:text-7xl font-display font-bold mb-8">Architecture of <span className="text-electric-cyan italic">Sovereignty</span></h1>
          <p className="text-lg text-slate-400 leading-relaxed mb-10">
            Since our inception, PT. Solusi Integrasi Global (PTSIG) has focused on bridging the gap between legacy bureaucracy and digital efficiency. We provide the structural backbone for programs that demand 100% integrity.
          </p>
          <div className="grid grid-cols-2 gap-12">
            <div>
              <h3 className="text-electric-cyan font-display font-bold text-2xl mb-2">Vision</h3>
              <p className="text-sm text-slate-400">To become the global benchmark for secure digital integration.</p>
            </div>
            <div>
              <h3 className="text-electric-cyan font-display font-bold text-2xl mb-2">Mission</h3>
              <p className="text-sm text-slate-400">Empowering B2B and Government with resilient, localized solutions.</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-electric-cyan/10 blur-[80px]" />
          <div className="glass-panel p-12 rounded-[3.5rem] border-white/5 space-y-12">
            <div className="flex gap-8 border-b border-white/5 pb-8">
              <span className="text-5xl font-display font-bold text-white/10 italic">2018</span>
              <div>
                <h4 className="font-bold text-white mb-1">Inception</h4>
                <p className="text-sm text-slate-500 italic">Foundation of national encryption protocols</p>
              </div>
            </div>
            <div className="flex gap-8 border-b border-white/5 pb-8 translate-x-8">
              <span className="text-5xl font-display font-bold text-white/10 italic">2020</span>
              <div>
                <h4 className="font-bold text-white mb-1">Scale</h4>
                <p className="text-sm text-slate-500 italic">Deployment of regional E-KYC hubs</p>
              </div>
            </div>
            <div className="flex gap-8 translate-x-16">
              <span className="text-5xl font-display font-bold text-white/10 italic">2024</span>
              <div>
                <h4 className="font-bold text-white mb-1">Global</h4>
                <p className="text-sm text-slate-500 italic">Expansion into cross-border identity networks</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </PageWrapper>
);

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <PageWrapper>
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <h1 className="text-5xl lg:text-7xl font-display font-bold italic mb-8">Secure <span className="text-electric-cyan">Channel</span></h1>
            <p className="text-lg text-slate-400 mb-12">Consult with our systems architects to design a bespoke verification framework tailored to your institutional requirements.</p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6 glass-panel p-6 rounded-2xl border-white/5 hover:border-electric-cyan/30 transition-all group">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-slate-400 group-hover:text-electric-cyan">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">General Inquiry</div>
                  <div className="text-lg font-bold">solutions@ptsig.id</div>
                </div>
              </div>
              <div className="flex items-center gap-6 glass-panel p-6 rounded-2xl border-white/5 hover:border-electric-cyan/30 transition-all group">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-slate-400 group-hover:text-electric-cyan">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Global Support</div>
                  <div className="text-lg font-bold">+62 21 5000 8888</div>
                </div>
              </div>
              <div className="flex items-center gap-6 glass-panel p-6 rounded-2xl border-white/5 hover:border-electric-cyan/30 transition-all group">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-slate-400 group-hover:text-electric-cyan">
                  <Building className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Headquarters</div>
                  <div className="text-lg font-bold italic">Treasury Tower, Jakarta</div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-10 lg:p-16 rounded-[3rem] border-electric-cyan/10">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20"
              >
                <div className="w-20 h-20 bg-electric-cyan/10 rounded-full flex items-center justify-center mx-auto mb-8">
                  <ShieldCheck className="w-10 h-10 text-electric-cyan" />
                </div>
                <h2 className="text-3xl font-display font-bold mb-4 italic">Connection Established</h2>
                <p className="text-slate-400">Our senior architects will contact you shortly through secure channels.</p>
              </motion.div>
            ) : (
              <form 
                onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                className="space-y-6"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Full Name</label>
                    <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-electric-cyan transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Work Email</label>
                    <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-electric-cyan transition-colors" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Institutional Need</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-electric-cyan transition-colors appearance-none">
                    <option className="bg-slate-900">E-KYC Implementation</option>
                    <option className="bg-slate-900">SDK Integration</option>
                    <option className="bg-slate-900">Security Audit</option>
                    <option className="bg-slate-900">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Strategic Brief</label>
                  <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-electric-cyan transition-colors resize-none mb-6" />
                </div>
                <button className="w-full bg-electric-cyan text-midnight-blue py-5 rounded-2xl font-bold hover:shadow-[0_0_20px_rgba(0,229,255,0.3)] transition-all">
                  Initiate Secure Request
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}

const Footer = () => (
  <footer className="bg-background pt-20 pb-10 px-6 border-t border-white/5">
    <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-20 text-sm">
      <div className="col-span-1 md:col-span-1 space-y-6 text-slate-500">
        <div className="text-2xl font-display font-bold text-white tracking-tighter">PTSIG</div>
        <p className="leading-relaxed">Pioneering identity intelligence and biometric integration for the digital-first era.</p>
        <div className="flex gap-4">
          {[Globe, Shield, Phone].map((Icon, i) => (
            <div key={i} className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center hover:text-electric-cyan transition-colors cursor-pointer">
              <Icon className="w-5 h-5" />
            </div>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-bold text-white mb-8 tracking-widest uppercase text-xs">Solutions</h4>
        <ul className="space-y-4 text-slate-500">
          <li className="hover:text-electric-cyan cursor-pointer transition-colors">Enterprise E-KYC</li>
          <li className="hover:text-electric-cyan cursor-pointer transition-colors">Biometric Suite</li>
          <li className="hover:text-electric-cyan cursor-pointer transition-colors">Unified SDK</li>
          <li className="hover:text-electric-cyan cursor-pointer transition-colors">Sovereign Cloud</li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-white mb-8 tracking-widest uppercase text-xs">Compliance</h4>
        <ul className="space-y-4 text-slate-500">
          <li className="hover:text-electric-cyan cursor-pointer transition-colors flex items-center gap-2"><ArrowUpRight className="w-3 h-3" /> ISO 27001</li>
          <li className="hover:text-electric-cyan cursor-pointer transition-colors flex items-center gap-2"><ArrowUpRight className="w-3 h-3" /> SOC2 Type II</li>
          <li className="hover:text-electric-cyan cursor-pointer transition-colors flex items-center gap-2"><ArrowUpRight className="w-3 h-3" /> GDPR</li>
          <li className="hover:text-electric-cyan cursor-pointer transition-colors flex items-center gap-2"><ArrowUpRight className="w-3 h-3" /> AFTECH Member</li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-white mb-8 tracking-widest uppercase text-xs">Certification</h4>
        <div className="border border-white/10 p-6 rounded-2xl grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all cursor-help bg-white/5">
          <ShieldCheck className="w-8 h-8 text-electric-cyan mb-4" />
          <div className="text-[10px] font-bold text-white uppercase tracking-widest">Kominfo Registered</div>
          <div className="text-slate-500 text-[10px]">PSE Registration No: 0021-PTSIG/2024</div>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase font-bold tracking-widest text-slate-600 italic">
      <p>© 2024 PT. Solusi Integrasi Global. All rights reserved.</p>
      <div className="flex gap-8">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Use</a>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <div className="relative overflow-x-hidden">
        <AnimatePresence>
          {loading && <Preloader />}
        </AnimatePresence>

        <Navbar />
        
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </AnimatePresence>

        <Footer />
      </div>
    </Router>
  );
}

