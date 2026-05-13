import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  ShieldCheck, 
  Zap, 
  Globe, 
  Menu, 
  X, 
  ChevronRight, 
  Layers, 
  Cpu, 
  TrendingUp,
  ArrowRight,
  Database,
  Search,
  MessageSquare,
  Users
} from 'lucide-react';

// Transition Constants
const FADE_IN = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const STAGGER_CONTAINER = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } }
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#D1D1D1] font-sans">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#0A0A0A]/80 backdrop-blur-md border-b border-white/5 py-3' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-gradient-to-tr from-[#C5A059] to-[#8C6D31] flex items-center justify-center font-bold text-black text-xs">
              TF
            </div>
            <span className="text-xl font-light tracking-[0.2em] text-white">T-F HOLDINGS</span>
          </div>

          <div className="hidden md:flex items-center gap-10 text-[10px] tracking-[0.3em] uppercase font-medium opacity-60">
            <a href="#services" className="hover:text-[#C5A059] transition-colors">Services</a>
            <a href="#technology" className="hover:text-[#C5A059] transition-colors">Technology</a>
            <a href="#brands" className="hover:text-[#C5A059] transition-colors">Portfolio</a>
            <a href="#company" className="hover:text-[#C5A059] transition-colors">Company</a>
            <button className="border border-[#C5A059]/40 text-[#C5A059] px-6 py-2.5 hover:bg-[#C5A059]/10 transition-all cursor-pointer">
              Contact
            </button>
          </div>

          <button 
            className="md:hidden text-slate-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-slate-900 border-b border-white/10 overflow-hidden"
            >
              <div className="p-6 flex flex-col gap-4">
                <a href="#services" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Services</a>
                <a href="#technology" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Technology</a>
                <a href="#brands" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Brands</a>
                <a href="#company" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Company</a>
                <button className="bg-blue-600 text-white px-6 py-3 rounded-xl mt-2">
                  Contact Us
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 overflow-hidden bg-[#0F0F0F] border-b border-white/5">
        {/* Background Accents - Subtle Gold Glare */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#C5A059]/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4" />
        
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <div className="text-[10px] uppercase tracking-[0.5em] text-[#C5A059] mb-8 font-semibold">
                The Standard of Excellence
              </div>
              <h1 className="font-serif text-6xl md:text-8xl text-white leading-none mb-10 italic tracking-tight">
                Preserving Legacy.<br />Architecting <span className="text-[#C5A059]">Growth.</span>
              </h1>
              <p className="text-xl font-light leading-relaxed text-[#8E9299] max-w-xl mb-12">
                TF Holdings manages a multi-billion dollar diversified portfolio focusing on infrastructure, luxury hospitality, and emerging technology across global markets.
              </p>
              <div className="flex flex-wrap items-center gap-8">
                <button className="px-10 py-4 border border-[#C5A059]/40 text-[#C5A059] text-[11px] tracking-[0.3em] uppercase hover:bg-[#C5A059]/10 transition-all cursor-pointer">
                  Explore Holdings
                </button>
                <div className="h-[1px] w-24 bg-white/10 hidden sm:block"></div>
              </div>
            </motion.div>

            {/* Stats Overlay */}
            <motion.div 
              className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-12 border-t border-white/5 pt-12"
            >
              {[
                { label: 'Current Valuation', value: '$4.82B' },
                { label: 'YOY Growth', value: '+12.4%' },
                { label: 'Managed Assets', value: '250M+' },
                { label: 'Precision Rating', value: 'AAA+' },
              ].map((stat, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: idx * 0.1, duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <div className="text-4xl font-serif text-white mb-2 tracking-widest">{stat.value}</div>
                  <div className="text-[10px] uppercase tracking-widest text-[#666] font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            className="mb-20"
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            variants={FADE_IN}
          >
            <h2 className="font-serif text-3xl md:text-5xl text-white mb-4 italic">Our Strategic Mandate</h2>
            <p className="text-[#8E9299] max-w-2xl font-light">
              Architecting long-term value through rigorous due diligence and institutional excellence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/5">
            {[
              {
                id: '01',
                title: 'Real Estate',
                desc: 'Prime commercial assets in global financial hubs including London, Dubai, and Singapore.'
              },
              {
                id: '02',
                title: 'Private Equity',
                desc: 'Strategic investments in high-growth technology and sustainable energy sectors.'
              },
              {
                id: '03',
                title: 'Public Markets',
                desc: 'Algorithmic and fundamental capital allocation across global indices and commodities.'
              },
              {
                id: '04',
                title: 'Philanthropy',
                desc: 'Empowering the next generation through the TF Foundation for Global Education.'
              }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true }}
                variants={FADE_IN}
                transition={{ delay: idx * 0.1 }}
                className="p-12 border-r border-b border-white/5 hover:bg-white/[0.02] transition-colors group h-80 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[#C5A059] font-serif italic text-4xl block mb-6">{service.id}</span>
                  <h3 className="text-xs tracking-[0.3em] uppercase text-white font-semibold mb-4">{service.title}</h3>
                  <p className="text-[#666] text-[11px] leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section id="technology" className="py-32 bg-[#0F0F0F] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-20 items-center">
          <motion.div 
            className="flex-1"
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            variants={FADE_IN}
          >
            <div className="text-[10px] tracking-[0.4em] uppercase text-[#C5A059] font-bold mb-8">
              Governance & Integrity
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-white italic mb-8">Institutional Rigor</h2>
            <p className="text-[#8E9299] text-lg font-light mb-10 leading-relaxed uppercase tracking-wide">
              Commitment to international standards and transparent reporting frameworks.
            </p>
            
            <ul className="space-y-6 mb-12">
              {[
                { text: 'Global Compliance Frameworks' },
                { text: 'Rigorous Risk Assessment' },
                { text: 'Sustainable Growth Strategies' },
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-4 text-[#D1D1D1]">
                  <div className="w-1.5 h-1.5 bg-[#C5A059] rounded-full" />
                  <span className="text-[11px] tracking-[0.2em] uppercase">{item.text}</span>
                </li>
              ))}
            </ul>
            
            <button className="px-10 py-4 border border-white/10 text-white text-[10px] tracking-[0.3em] uppercase hover:bg-white/5 transition-all">
              Governance Charter
            </button>
          </motion.div>

          <motion.div 
            className="flex-1 relative"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <div className="relative z-10 bg-[#151515] p-12 border border-white/5 shadow-2xl">
              <div className="flex items-center justify-between mb-8 pb-8 border-b border-white/5">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#666]">Portfolio Performance</span>
                <span className="text-[10px] text-[#C5A059] tracking-widest font-bold">+12.4% YOY</span>
              </div>
              <div className="flex items-baseline space-x-3 mb-8">
                <span className="text-6xl font-serif text-white tracking-widest">$4.82B</span>
                <span className="text-[10px] text-[#444] uppercase tracking-[0.2em] italic font-medium">USD Managed</span>
              </div>
              <div className="w-full bg-white/5 h-[1px] mb-2" />
              <div className="bg-[#C5A059] h-[1px] w-3/4 shadow-[0_0_10px_rgba(197,160,89,0.5)]" />
              
              <div className="grid grid-cols-2 gap-8 mt-12">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-[#444] mb-2">Alpha Index</div>
                  <div className="text-xl font-serif text-white italic">1.28</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-[#444] mb-2">Sharpe Ratio</div>
                  <div className="text-xl font-serif text-white italic">3.4</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brands & Portfolio */}
      <section id="brands" className="py-32 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20"
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            variants={FADE_IN}
          >
            <div className="max-w-2xl">
              <h2 className="font-serif text-4xl md:text-5xl text-white italic mb-4">A Global Portfolio</h2>
              <p className="text-[#8E9299] font-light">
                Diverse assets across high-barrier sectors, managed with precision and long-term vision.
              </p>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center cursor-pointer hover:bg-white/5 transition-colors">
                <ChevronRight size={20} className="rotate-180 opacity-40" />
              </div>
              <div className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center cursor-pointer hover:bg-white/5 transition-colors">
                <ChevronRight size={20} className="opacity-40" />
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: 'Heritage Estate', category: 'Hospitality', value: '$850M' },
              { name: 'Nexus Orbital', category: 'Infrastructure', value: '$1.2B' },
              { name: 'Lumina Energy', category: 'Private Equity', value: '$1.1B' },
              { name: 'Aether Capital', category: 'Public Markets', value: '$1.6B' },
            ].map((brand, idx) => (
              <motion.div 
                key={idx}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true }}
                variants={FADE_IN}
                transition={{ delay: idx * 0.1 }}
                className="bg-[#0F0F0F] border border-white/5 p-10 flex flex-col justify-between group cursor-pointer hover:bg-white/[0.02] transition-colors h-72"
              >
                <div>
                  <div className="text-[9px] tracking-[0.4em] uppercase text-[#666] mb-4">{brand.category}</div>
                  <h3 className="text-xl font-serif italic text-white mb-2">{brand.name}</h3>
                </div>
                <div className="flex items-end justify-between">
                  <span className="text-[#C5A059] font-serif text-2xl">{brand.value}</span>
                  <ArrowRight size={16} className="text-[#444] group-hover:text-[#C5A059] transition-colors" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-[#0A0A0A]">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div 
            className="bg-[#0F0F0F] border border-[#C5A059]/20 p-16 md:p-24 text-center relative overflow-hidden"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#C5A059]/5 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2" />
            
            <h2 className="font-serif text-4xl md:text-6xl text-white mb-10 relative z-10 italic leading-tight">
              Inquire About <br className="hidden md:block" /> Partnership.
            </h2>
            <p className="text-[#8E9299] text-xl font-light mb-12 max-w-xl mx-auto relative z-10 font-sans tracking-wide">
              Connect with our advisory board to explore institutional-grade capital allocation opportunities.
            </p>
            <div className="flex flex-wrap justify-center gap-10 relative z-10">
              <button className="px-12 py-5 bg-gradient-to-tr from-[#C5A059] to-[#8C6D31] text-black font-bold text-[11px] tracking-[0.4em] uppercase hover:scale-105 transition-transform active:scale-95">
                Submit Inquiry
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer id="company" className="py-24 border-t border-white/5 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 bg-gradient-to-tr from-[#C5A059] to-[#8C6D31] flex items-center justify-center font-bold text-black text-xs">
                TF
              </div>
              <span className="text-xl font-light tracking-[0.2em] text-white">T-F HOLDINGS</span>
            </div>
            <p className="text-[#666] text-[11px] uppercase tracking-widest leading-relaxed mb-8">
              T-F Holdings Limited. Institutional capital management and global infrastructure development.
            </p>
            <div className="flex gap-6">
              <div className="text-[#444] hover:text-[#C5A059] transition-colors cursor-pointer">
                <Globe size={18} />
              </div>
              <div className="text-[#444] hover:text-[#C5A059] transition-colors cursor-pointer">
                <TrendingUp size={18} />
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold mb-8 text-[#C5A059]">Asset Classes</h4>
            <ul className="space-y-5 text-[9px] uppercase tracking-[0.3em] text-[#666] font-medium">
              <li className="hover:text-white cursor-pointer transition-colors">Real Estate</li>
              <li className="hover:text-white cursor-pointer transition-colors">Private Equity</li>
              <li className="hover:text-white cursor-pointer transition-colors">Infrastructure</li>
              <li className="hover:text-white cursor-pointer transition-colors">Public Markets</li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold mb-8 text-[#C5A059]">Governance</h4>
            <ul className="space-y-5 text-[9px] uppercase tracking-[0.3em] text-[#666] font-medium">
              <li className="hover:text-white cursor-pointer transition-colors">Advisory Board</li>
              <li className="hover:text-white cursor-pointer transition-colors">Annual Reports</li>
              <li className="hover:text-white cursor-pointer transition-colors">Code of Ethics</li>
              <li className="hover:text-white cursor-pointer transition-colors">Media Relations</li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold mb-8 text-[#C5A059]">Global Presence</h4>
            <ul className="space-y-5 text-[9px] uppercase tracking-[0.3em] text-[#666] font-medium">
              <li className="hover:text-white cursor-pointer transition-colors">London Office</li>
              <li className="hover:text-white cursor-pointer transition-colors">Zürich HUB</li>
              <li className="hover:text-white cursor-pointer transition-colors">Hong Kong</li>
              <li className="hover:text-white cursor-pointer transition-colors">Dubai IFC</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-32 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] uppercase tracking-[0.3em] text-[#444]">
          <p>© 2024 T-F HOLDINGS LIMITED. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-10">
            <span className="hover:text-white cursor-pointer">Legal Notice</span>
            <span className="hover:text-white cursor-pointer">Privacy</span>
            <span className="hover:text-white cursor-pointer">Security</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
