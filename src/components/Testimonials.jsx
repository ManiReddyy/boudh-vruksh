import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const testimonials = [
  {
    text: "Best play school for child growth. They focus more on development than just education.",
    author: "Parent",
    role: "Boudh Vruksh Parent",
    rating: 5
  },
  {
    text: "Highly recommended in Yapral area. Very caring teachers and good environment.",
    author: "Parent",
    role: "Boudh Vruksh Parent",
    rating: 5
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 md:py-32 bg-blue-600 relative overflow-hidden">
      {/* Decorative bg elements */}
      <div className="absolute top-0 right-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MCIgaGVpZ2h0PSI4MCI+CjxyZWN0IHdpZHRoPSI4MCIgaGVpZ2h0PSI4MCIgZmlsbD0idHJhbnNwYXJlbnQiPjwvcmVjdD4KPGNpcmNsZSBjeD0iNDAiIGN5PSI0MCIgcj0iMiIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIj48L2NpcmNsZT4KPC9zdmc+')] z-0"></div>
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-blue-500 rounded-full blur-[80px] z-0"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left: Text */}
          <div className="w-full lg:w-5/12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-outfit font-bold text-white leading-tight mb-6">
                Loved by parents. <br/>
                <span className="text-blue-200">Adored by kids.</span>
              </h2>
              <p className="text-white/90 font-inter text-lg max-w-sm mb-10 leading-relaxed font-medium">
                Join our community of happy families who trust us with their child's most important early years.
              </p>
              
              <div className="flex items-center gap-4 mb-10">
                <button 
                  onClick={prev} 
                  className="w-12 h-12 rounded-full bg-blue-500/50 hover:bg-white text-white hover:text-blue-600 flex items-center justify-center transition-all backdrop-blur-md"
                >
                  <ChevronLeft size={20} />
                </button>
                <button 
                  onClick={next} 
                  className="w-12 h-12 rounded-full bg-blue-500/50 hover:bg-white text-white hover:text-blue-600 flex items-center justify-center transition-all backdrop-blur-md"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right: Carousel Card */}
          <div className="w-full lg:w-7/12">
            <div className="relative bg-white rounded-[2.5rem] p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.15)] min-h-[350px] flex items-center">
              
              <Quote className="absolute top-8 right-10 text-blue-100 w-24 h-24 -z-0 rotate-12" />

              <div className="relative z-10 w-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.98 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="flex gap-1 mb-6">
                      {[...Array(testimonials[current].rating)].map((_, i) => (
                        <Star key={i} size={20} className="fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    
                    <p className="text-2xl md:text-3xl font-outfit font-bold text-slate-900 leading-tight mb-8">
                      "{testimonials[current].text}"
                    </p>
                    
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-rose-500 flex items-center justify-center text-white font-outfit font-bold text-lg shadow-md">
                        {testimonials[current].author.charAt(0)}
                      </div>
                      <div>
                        <h5 className="font-outfit font-bold text-slate-900">{testimonials[current].author}</h5>
                        <p className="text-sm font-inter text-slate-700">{testimonials[current].role}</p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            
            {/* Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === current ? 'bg-white w-8' : 'bg-white/30 hover:bg-white/50'
                  }`}
                  aria-label={`Go to slide ${i+1}`}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
