import { motion } from 'framer-motion';
import { ShieldCheck, BrainCircuit, HeartHandshake, Puzzle, Shapes, Sprout } from 'lucide-react';

const features = [
  { icon: <ShieldCheck size={28}/>, title: 'Safe & Nurturing', desc: 'Secure environment prioritizing your child\'s safety and well-being.', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { icon: <HeartHandshake size={28}/>, title: 'Experienced Staff', desc: 'Warm, qualified educators who love what they do.', color: 'text-rose-600', bg: 'bg-rose-50' },
  { icon: <Sprout size={28}/>, title: 'Overall Development', desc: 'Focusing on physical, social, emotional, and cognitive growth.', color: 'text-teal-600', bg: 'bg-teal-50' },
  { icon: <Shapes size={28}/>, title: 'Individual Attention', desc: 'Ensuring every child gets the personalized care they deserve.', color: 'text-blue-600', bg: 'bg-blue-50' },
  { icon: <BrainCircuit size={28}/>, title: 'Learning & Play', desc: 'Balanced focus on foundational learning and joyous play.', color: 'text-amber-600', bg: 'bg-amber-50' },
  { icon: <Puzzle size={28}/>, title: 'Activity Based', desc: 'Children learn by exploring, observing, creating, and playing.', color: 'text-purple-600', bg: 'bg-purple-50' }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 bg-slate-50 relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-400/10 rounded-full blur-[100px] animate-blob-1 z-0"></div>
      <div className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] bg-blue-300/10 rounded-full blur-[80px] animate-blob-2 z-0"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-rose-50 text-rose-700 font-outfit font-bold rounded-full text-sm mb-4">Why Parents Choose Us</span>
            <h2 className="text-4xl md:text-5xl font-outfit font-bold text-slate-900 mb-6">
              The <span className="text-gradient from-blue-600 to-rose-500">Boudh Vruksh</span> Difference.
            </h2>
            <p className="text-slate-700 font-inter text-lg font-medium">
              We go beyond traditional teaching to create a nurturing haven where your child feels completely at home.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {features.map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-xl border border-slate-100 transition-all duration-300 group hover:-translate-y-2"
            >
              <div className={`w-16 h-16 rounded-[1.5rem] ${feature.bg} ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h4 className="font-outfit font-bold text-xl text-slate-900 mb-3">{feature.title}</h4>
              <p className="text-sm font-inter text-slate-700 font-medium leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
