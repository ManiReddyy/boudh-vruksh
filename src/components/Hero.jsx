import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle, Star, Heart, Sparkles, Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden">
      {/* Modern Gradient Orbs Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-400/20 rounded-full blur-[100px] mix-blend-multiply animate-blob-1 z-0"></div>
      <div className="absolute top-40 left-[-100px] w-[400px] h-[400px] bg-teal-300/30 rounded-full blur-[80px] mix-blend-multiply animate-blob-2 z-0"></div>
      <div className="absolute bottom-[-100px] right-[20%] w-[600px] h-[400px] bg-rose-400/20 rounded-full blur-[120px] mix-blend-multiply animate-blob-1 z-0" style={{ animationDelay: '2s' }}></div>
      
      {/* Subtle Grid Pattern for premium feel */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] z-0"></div>

      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          
          {/* Text Content */}
          <div className="w-full lg:w-[55%] text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm text-sm font-outfit font-semibold text-blue-700 border border-blue-100 mb-6">
                <Sparkles size={16} className="text-amber-500" /> Admissions Open 2026
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-outfit text-slate-900 leading-[1.1] mb-6"
            >
              Where Little <br/>
              <span className="text-gradient from-blue-600 to-teal-500">Minds</span> Blossom Into <br/>
              <span className="relative inline-block">
                Bright Futures.
                <svg className="absolute -bottom-2 left-0 w-full" height="12" viewBox="0 0 200 12">
                  <path d="M2 10C40 2 80 8 120 4C160 0 180 8 198 10" stroke="#FF5A5F" strokeWidth="4" fill="none" strokeLinecap="round"/>
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-slate-700 font-inter leading-relaxed max-w-lg mx-auto lg:mx-0 mb-10 font-medium"
            >
              At Boudh Vruksh The Play School, we nurture curiosity, creativity, and confidence in every child through joyful learning and a safe, caring environment.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
            >
              <a 
                href="#contact"
                className="btn-modern bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg flex items-center justify-center gap-3 shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] hover:shadow-[0_12px_25px_-6px_rgba(37,99,235,0.6)] hover:-translate-y-1 w-full sm:w-auto"
              >
                Book a Visit <ArrowRight size={20} />
              </a>
              <a 
                href="#contact"
                className="btn-modern bg-white text-slate-800 px-8 py-4 text-lg flex items-center justify-center gap-3 border border-slate-200 shadow-sm hover:border-blue-300 hover:text-blue-600 hover:-translate-y-1 w-full sm:w-auto font-medium"
              >
                <Phone size={20} className="text-rose-500"/> Enquire Now
              </a>
            </motion.div>

            {/* Modern Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ delay: 0.4 }}
              className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <img src="https://i.pravatar.cc/100?img=1" alt="Parent" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                  <img src="https://i.pravatar.cc/100?img=5" alt="Parent" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                  <img src="https://i.pravatar.cc/100?img=9" alt="Parent" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                </div>
                <div className="text-sm font-outfit">
                  <p className="font-bold text-slate-800">Trusted by Parents</p>
                  <p className="text-slate-600 font-inter text-xs flex items-center font-medium"><Star size={12} className="text-amber-500 fill-amber-500 mr-1"/> High Ratings</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Modern Image Layout */}
          <div className="w-full lg:w-[45%] relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8, type: 'spring' }}
              className="relative z-10"
            >
              {/* Main Image with modern large rounded corners */}
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white bg-white">
                <img 
                  src="/gallery-1.webp" 
                  alt="Happy kids learning" 
                  className="w-full h-[500px] object-cover"
                />
              </div>

              {/* Floating modern UI cards */}
              <motion.div
                className="absolute -left-8 top-1/4 glass-card p-4 flex items-center gap-4 animate-float-modern z-20"
              >
                <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600">
                  <Heart size={24} fill="currentColor" />
                </div>
                <div>
                  <p className="font-outfit font-bold text-slate-800 text-sm">Safe & Caring</p>
                  <p className="text-sm text-slate-600 font-inter font-medium">Environment</p>
                </div>
              </motion.div>

              <motion.div
                className="absolute -right-6 bottom-16 glass-card p-4 flex items-center gap-4 animate-float-modern z-20"
                style={{ animationDelay: '1.5s' }}
              >
                <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-500">
                  <span className="text-2xl font-bold font-outfit">A+</span>
                </div>
                <div>
                  <p className="font-outfit font-bold text-slate-800 text-sm">Play Based</p>
                  <p className="text-sm text-slate-600 font-inter font-medium">Learning</p>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
