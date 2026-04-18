import { motion } from 'framer-motion';

const programs = [
  {
    title: 'Playgroup',
    age: '2.5+ Years',
    desc: 'A gentle introduction to school life where children learn through play, music, and interaction.',
    img: '/gallery-1.webp',
    color: 'from-blue-500 to-indigo-500',
    tags: ['Play', 'Interaction']
  },
  {
    title: 'Nursery',
    age: '3 - 4 Years',
    desc: 'Focus on developing basic language, numbers, and social skills through engaging activities.',
    img: '/gallery-2.webp',
    color: 'from-rose-400 to-rose-500',
    tags: ['Numbers', 'Language']
  },
  {
    title: 'Kindergarten',
    age: '4 - 5.5 Years',
    desc: 'Preparing children for formal schooling with structured learning combined with fun experiences.',
    img: '/gallery-4.webp',
    color: 'from-teal-400 to-emerald-500',
    tags: ['Reading', 'Structure']
  }
];

export default function Programs() {
  return (
    <section id="programs" className="py-24 md:py-32 bg-white relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-blue-50 text-blue-700 font-outfit font-bold rounded-full text-sm mb-4">Our Programs</span>
            <h2 className="text-4xl md:text-5xl font-outfit font-bold text-slate-900 mb-6 tracking-tight">
              Programs for every <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-blue-500">milestone.</span>
            </h2>
            <p className="text-slate-700 font-inter text-lg font-medium">
              Designed to nurture natural curiosity and build a strong foundation through interactive learning.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {programs.map((prog, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative h-[420px] rounded-[2rem] overflow-hidden bg-slate-100 cursor-pointer"
            >
              <img 
                src={prog.img} 
                alt={prog.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Content Box */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end z-10">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className={`inline-block px-3 py-1 rounded-full bg-gradient-to-r ${prog.color} text-white font-outfit font-bold text-xs mb-3 shadow-lg`}>
                    {prog.age}
                  </span>
                  <h3 className="text-3xl font-outfit font-bold text-white mb-2">{prog.title}</h3>
                  <p className="text-white font-inter font-medium text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {prog.desc}
                  </p>
                  
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150">
                    {prog.tags.map(tag => (
                      <span key={tag} className="px-2.5 py-1 bg-white/30 backdrop-blur-md rounded-lg text-xs font-inter font-bold text-white">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
