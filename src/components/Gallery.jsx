import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';

const images = [
  { src: '/gallery-1.webp', label: 'Learning Together', span: 'col-span-1 md:col-span-2 row-span-1 md:row-span-2' },
  { src: '/gallery-2.webp', label: 'Creative Arts', span: 'col-span-1 row-span-1' },
  { src: '/galley-3.webp', label: 'Playful Moments', span: 'col-span-1 row-span-1' },
  { src: '/gallery-4.webp', label: 'Group Activities', span: 'col-span-1 md:col-span-2 row-span-1' },
  { src: '/gallery-2.webp', label: 'Outdoor Fun', span: 'col-span-1 row-span-1' },
  { src: '/gallery-1.webp', label: 'Story Time', span: 'col-span-1 row-span-1' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-32 bg-slate-50 relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-amber-50 text-amber-600 font-outfit font-bold rounded-full text-sm mb-4">Picture Perfect</span>
            <h2 className="text-4xl md:text-5xl font-outfit font-bold text-slate-900 leading-tight">
              A glimpse into our <br/>
              <span className="text-gradient from-amber-500 to-rose-500">joyful world.</span>
            </h2>
            <p className="text-slate-700 font-inter text-lg font-medium mt-4">
              Where every day is filled with smiles, laughter, and discovery.
            </p>
          </motion.div>
          
          <motion.a 
            href="#" 
            target="_blank" 
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="btn-modern bg-white text-slate-800 border border-slate-200 px-6 py-3 flex items-center gap-2 text-sm hover:border-rose-300 hover:text-rose-500 shadow-sm"
          >
            <Camera size={16} /> Follow our Journey
          </motion.a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[250px]">
          {images.map((img, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6, delay: (index % 4) * 0.1 }}
              className={`group relative rounded-[2rem] overflow-hidden cursor-pointer shadow-sm ${img.span}`}
            >
              <img 
                src={img.src} 
                alt={img.label} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6 backdrop-blur-sm">
                <span className="bg-white/20 px-6 py-2 rounded-full font-outfit font-bold text-white tracking-wide transform scale-90 group-hover:scale-100 transition-transform duration-300 shadow-md">
                  {img.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
