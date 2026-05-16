import { useState, useEffect } from 'react';
import { Phone, Mail, Menu, X, Home, PenTool, Layout, Box, Lightbulb, PencilRuler, Briefcase, Sofa } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const goldGradient = "bg-gradient-to-r from-[#D4AF37] via-[#F9E29C] to-[#C5A028]";
  const goldText = "text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F9E29C] to-[#C5A028]";

  const services = [
    { title: "Residential Interiors", icon: <Home className="w-8 h-8" />, desc: "Elegant & functional living spaces" },
    { title: "Modular Kitchen", icon: <Layout className="w-8 h-8" />, desc: "Smart solutions beautifully designed" },
    { title: "Wardrobe & Storage", icon: <Box className="w-8 h-8" />, desc: "Custom storage tailored to you" },
    { title: "False Ceiling & Lighting", icon: <Lightbulb className="w-8 h-8" />, desc: "Ambient, modern & stylish lighting" },
    { title: "Space Planning", icon: <PencilRuler className="w-8 h-8" />, desc: "Optimized layouts for better living" },
    { title: "3D Visualization", icon: <PenTool className="w-8 h-8" />, desc: "Realistic 3D views before execution" },
    { title: "Turnkey Projects", icon: <Briefcase className="w-8 h-8" />, desc: "End to end execution with perfection" },
    { title: "Custom Furniture", icon: <Sofa className="w-8 h-8" />, desc: "Personalized furniture for your space" }
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-gray-200 font-sans selection:bg-[#D4AF37] selection:text-black">
      {/* Header */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-md py-2 border-b border-[#D4AF37]/20' : 'bg-transparent py-4'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex flex-col">
            <span className={`text-2xl font-extrabold tracking-tighter leading-none ${goldText}`}>DEV AURA</span>
            <span className="text-[10px] tracking-[0.3em] text-gray-400 font-light">INTERIORS PVT LTD</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['Home', 'Services', 'Portfolio', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm uppercase tracking-widest hover:text-[#D4AF37] transition-colors font-medium">
                {item}
              </a>
            ))}
            <a href="tel:9700670829" className={`px-5 py-2 rounded-full text-black font-bold text-sm flex items-center gap-2 ${goldGradient}`}>
              <Phone size={16} /> 9700670829
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-[#D4AF37]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {['Home', 'Services', 'Portfolio', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl uppercase tracking-widest text-[#D4AF37]"
              >
                {item}
              </a>
            ))}
            <a href="tel:9700670829" className={`px-8 py-3 rounded-full text-black font-bold flex items-center gap-2 ${goldGradient}`}>
              <Phone size={20} /> 9700670829
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop" 
            alt="Hero Interior" 
            className="w-full h-full object-cover opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/50" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-[#D4AF37] uppercase tracking-[0.4em] text-sm mb-4 block font-semibold">Excellence in Design</span>
            <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
              Crafting Your <br />
              <span className={goldText}>Dream Space</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed max-w-xl">
              Dev Aura Interiors transforms ordinary spaces into extraordinary experiences. 
              Elegance, luxury, and functionality at your doorstep.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#portfolio" className={`px-8 py-4 rounded-full text-black font-bold text-lg text-center hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all ${goldGradient}`}>
                View Our Work
              </a>
              <a href="https://www.instagram.com/devaurainteriors/" target="_blank" rel="noreferrer" className="px-8 py-4 rounded-full border border-[#D4AF37] text-[#D4AF37] font-bold text-lg text-center hover:bg-[#D4AF37]/10 transition-all flex items-center justify-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg> Follow Us
              </a>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-[#D4AF37]">
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#D4AF37] to-transparent mx-auto" />
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${goldText}`}>Our Work</h2>
            <div className="h-1 w-20 bg-[#D4AF37] mx-auto mb-6" />
            <p className="text-gray-400 max-w-2xl mx-auto">A visual journey through the spaces we have designed and executed with precision.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800",
              "https://images.unsplash.com/photo-1616489953149-75a174442202?q=80&w=800",
              "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800",
              "https://images.unsplash.com/photo-1556912177-c54030639a6d?q=80&w=800",
              "https://images.unsplash.com/photo-1617806118233-18e16208a50a?q=80&w=800",
              "https://images.unsplash.com/photo-1615876234886-fd9a39faa97f?q=80&w=800"
            ].map((url, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.02 }}
                className="h-80 rounded-2xl overflow-hidden border border-[#D4AF37]/20 shadow-lg shadow-[#D4AF37]/5"
              >
                <img src={url} alt={`Portfolio ${i}`} className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-[#0F0F0F]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${goldText}`}>Our Expertise</h2>
            <div className="h-1 w-20 bg-[#D4AF37] mx-auto mb-6" />
            <p className="text-gray-400 max-w-2xl mx-auto">From concept to completion, we offer comprehensive interior design services for every need.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5, backgroundColor: "rgba(212,175,55,0.05)" }}
                className="p-6 bg-black/40 border border-[#D4AF37]/20 rounded-xl hover:border-[#D4AF37]/60 transition-all group text-center"
              >
                <div className="text-[#D4AF37] mb-4 flex justify-center group-hover:scale-110 transition-transform">{s.icon}</div>
                <h3 className="text-lg font-bold mb-2 text-[#D4AF37] uppercase tracking-wider">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* QR Code & Contact Section */}
      <section id="contact" className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className={`text-4xl md:text-6xl font-bold mb-8 ${goldText}`}>Let's Connect</h2>
              <p className="text-gray-400 text-lg mb-12">
                Ready to start your journey towards a more beautiful space? 
                Scan our Instagram QR code to see our latest projects or reach out directly.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className={`p-4 rounded-xl ${goldGradient} text-black`}>
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 uppercase tracking-widest">Call Us</p>
                    <a href="tel:9700670829" className="text-xl font-bold hover:text-[#D4AF37] transition-colors">9700670829</a>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className={`p-4 rounded-xl ${goldGradient} text-black`}>
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 uppercase tracking-widest">Email</p>
                    <a href="mailto:info@devaura.com" className="text-xl font-bold hover:text-[#D4AF37] transition-colors">info@devaura.com</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#D4AF37] to-[#C5A028] opacity-20 blur-2xl group-hover:opacity-30 transition-opacity" />
              <div className="relative bg-white p-8 rounded-3xl shadow-2xl flex flex-col items-center">
                <img 
                  src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https://www.instagram.com/devaurainteriors/" 
                  alt="Instagram QR Code" 
                  className="w-full max-w-[300px] h-auto"
                />
                <div className="mt-6 text-center">
                  <span className="text-gray-900 font-bold text-xl block mb-1">@DEVAURAINTERIORS</span>
                  <p className="text-gray-500 text-sm">Scan to follow on Instagram</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-[#D4AF37]/10 py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col">
              <span className={`text-xl font-bold tracking-tighter leading-none ${goldText}`}>DEV AURA</span>
              <span className="text-[10px] tracking-[0.2em] text-gray-400 font-light uppercase">Interiors Pvt Ltd</span>
            </div>
            
            <div className="flex gap-6">
              <a href="#" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all">
                <Mail size={18} />
              </a>
            </div>
            
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} Dev Aura Interiors Pvt Ltd. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
