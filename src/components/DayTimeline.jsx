import { motion } from 'framer-motion';
import { Sun, Users, Puzzle, Apple, Trees, BookOpen } from 'lucide-react';

const timeline = [
  { time: '09:00 AM', title: 'Morning Welcome', desc: 'Warm greetings and free play to start the day.', icon: <Sun size={20} />, color: 'text-amber-600', bg: 'bg-amber-100', border: 'border-amber-200' },
  { time: '09:30 AM', title: 'Circle Time & Rhymes', desc: 'Rhymes, prayers, and interactive group discussions.', icon: <Users size={20} />, color: 'text-rose-600', bg: 'bg-rose-100', border: 'border-rose-200' },
  { time: '10:30 AM', title: 'Learning Activities', desc: 'Sensory, motor, and cognitive skill-building tasks.', icon: <Puzzle size={20} />, color: 'text-blue-600', bg: 'bg-blue-100', border: 'border-blue-200' },
  { time: '11:30 AM', title: 'Snack Time', desc: 'Healthy eating habits and social interaction.', icon: <Apple size={20} />, color: 'text-emerald-600', bg: 'bg-emerald-100', border: 'border-emerald-200' },
  { time: '12:00 PM', title: 'Outdoor Play', desc: 'Physical development in our secure playground.', icon: <Trees size={20} />, color: 'text-teal-600', bg: 'bg-teal-100', border: 'border-teal-200' },
  { time: '12:45 PM', title: 'Storytelling & Creativity', desc: 'Focusing on imagination before departure.', icon: <BookOpen size={20} />, color: 'text-fuchsia-600', bg: 'bg-fuchsia-100', border: 'border-fuchsia-200' },
];

export default function DayTimeline() {
  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative gradient overlay to ensure text remains readable */}
      <div className="absolute inset-0 bg-blue-50/50 z-0"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-5xl">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-sky-50 text-sky-700 font-outfit font-bold rounded-full text-sm mb-4 border border-white scroll-shadow">Daily Routine</span>
            <h2 className="text-4xl md:text-5xl font-outfit font-bold text-slate-900 mb-4">
              A gentle rhythm for <span className="text-gradient from-sky-500 to-blue-600">growing minds.</span>
            </h2>
          </motion.div>
        </div>

        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-1 bg-slate-200 rounded-full md:-translate-x-0.5 z-0 shadow-sm"></div>

          {timeline.map((item, index) => (
            <motion.div 
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              className={`relative mb-8 md:mb-12 flex items-center w-full ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } pl-16 md:pl-0 z-10 group`}
            >
              {/* Timeline Icon Node */}
              <motion.div 
                variants={{
                  hidden: { scale: 0, opacity: 0, rotate: -45 },
                  visible: { scale: 1, opacity: 1, rotate: 0, transition: { type: "spring", damping: 15, stiffness: 200 } }
                }}
                className="absolute left-0 md:left-1/2 md:-translate-x-1/2 z-20 flex items-center justify-center w-14 h-14 bg-white rounded-2xl shadow-md border-2 border-slate-50 group-hover:scale-110 group-hover:border-blue-200 transition-all duration-300"
              >
                <div className={`w-10 h-10 rounded-xl ${item.bg} ${item.color} flex items-center justify-center`}>
                  {item.icon}
                </div>
              </motion.div>

              {/* Card */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, scale: 0.1 },
                  visible: { opacity: 1, scale: 1, transition: { type: "spring", damping: 15, stiffness: 100, delay: 0.1 } }
                }}
                className={`md:w-[45%] w-full origin-left ${index % 2 === 0 ? 'md:origin-right md:pr-12 md:text-right' : 'md:origin-left md:pl-12 md:text-left'}`}
              >
                <div className={`bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-[0_4px_20px_rgb(0,0,0,0.05)] border border-slate-100 hover:shadow-xl hover:${item.border} transition-all duration-300 relative overflow-hidden`}>
                  <span className={`inline-block px-3 py-1 rounded-lg ${item.bg} ${item.color} font-outfit font-bold text-xs mb-3`}>
                    {item.time}
                  </span>
                  <h4 className="text-xl font-outfit font-bold text-slate-900 mb-2">{item.title}</h4>
                  <p className="text-slate-700 font-inter text-sm leading-relaxed font-medium">{item.desc}</p>
                </div>
              </motion.div>

              {/* Spacer */}
              <div className="hidden md:block md:w-[45%]"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
