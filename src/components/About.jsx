import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-400/10 rounded-full blur-[80px] -translate-y-1/2 -ml-20"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
          
          {/* Image Side with Modern Cards */}
          <div className="w-full lg:w-1/2 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6, type: 'spring' }}
              className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-xl border-4 border-slate-50 h-[500px]"
            >
              <img 
                src="/gallery-2.webp" 
                alt="Children exploring" 
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
              />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="absolute -bottom-8 -right-4 md:-right-10 bg-white rounded-[2rem] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.1)] z-20 border border-slate-100 max-w-xs"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-outfit font-bold text-xl">
                  B
                </div>
                <div>
                  <h4 className="font-outfit font-bold text-slate-900">Boudh Vruksh</h4>
                  <p className="text-sm font-inter text-slate-700">Tree of Knowledge</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 bg-teal-50 text-teal-700 font-outfit font-bold rounded-full text-sm mb-4">About Us</span>
              <h2 className="text-4xl md:text-5xl font-outfit font-bold text-slate-900 mb-6 leading-tight">
                A second home for <span className="text-gradient from-blue-600 to-rose-500">bright minds.</span>
              </h2>
              
              <div className="space-y-6 text-slate-700 font-inter text-lg leading-relaxed mb-8">
                <p>
                  At <strong className="text-slate-900 font-semibold font-outfit">Boudh Vruksh The Play School</strong>, we believe that early childhood is the most important phase in a child’s life — where curiosity begins, confidence grows, and a love for learning is born.
                </p>
                <p>
                  Inspired by the meaning of “Boudh Vruksh” — the tree of knowledge and growth, our school is built on the foundation of nurturing young minds with care, patience, and purpose. We are more than just a play school — we are a second home where children feel safe, valued, and encouraged.
                </p>
              </div>

               <div className="space-y-4 text-slate-700 font-inter text-sm md:text-base leading-relaxed mb-8">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                   <h3 className="font-outfit font-bold text-blue-600 text-lg mb-1">Our Mission</h3>
                   <ul className="list-disc pl-5 space-y-1">
                     <li>To nurture creativity and imagination</li>
                     <li>To build strong emotional and social skills</li>
                     <li>To provide a safe and caring environment</li>
                     <li>To lay a strong foundation for lifelong learning</li>
                   </ul>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                   <h3 className="font-outfit font-bold text-rose-500 text-lg mb-1">Our Vision</h3>
                   <p>To create a joyful learning environment where every child feels confident, curious, and ready to explore the world.</p>
                </div>
              </div>

              {/* Modern Playful Stats */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { value: 'Care', label: 'Personal', color: 'text-blue-700', bg: 'bg-blue-50' },
                  { value: 'Joyful', label: 'Learning', color: 'text-rose-600', bg: 'bg-rose-50' },
                  { value: 'Safe', label: 'Environment', color: 'text-teal-700', bg: 'bg-teal-50' },
                ].map((stat, i) => (
                  <div key={i} className={`${stat.bg} rounded-2xl p-4 text-center border border-white shadow-sm hover:scale-105 transition-transform`}>
                    <p className={`text-xl font-outfit font-bold ${stat.color} mb-1`}>{stat.value}</p>
                    <p className="text-sm font-inter font-medium text-slate-700">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
