import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircleQuestion } from 'lucide-react';

const faqs = [
  { question: "What is the age criteria for admission?", answer: "The minimum age for admission is 2.5 years for our Playgroup program." },
  { question: "What is your teaching methodology?", answer: "We follow a play-based and activity-driven approach where children learn by exploring, observing, playing, and creating. Learning is never forced—it is experienced." },
  { question: "How do you ensure child safety?", answer: "Safety is our top priority. Our premises are clean, secure, and constantly monitored by our caring experienced staff." },
  { question: "Do you have outdoor play areas?", answer: "Yes, we have both indoor and outdoor play areas equipped with child-friendly, activity-based learning tools." },
  { question: "What is the admission procedure?", answer: "The process is simple: First, visit the school, followed by an interaction with parents, and then complete a simple enrollment process." }
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 md:py-32 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-4xl">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 text-blue-700 font-outfit font-bold rounded-full text-sm mb-4">
              <MessageCircleQuestion size={16}/> FAQs
            </span>
            <h2 className="text-4xl md:text-5xl font-outfit font-bold text-slate-900 mb-4">
              Answers to your <span className="text-gradient from-blue-600 to-rose-500">questions.</span>
            </h2>
            <p className="text-slate-700 font-inter text-lg font-medium">Everything you need to know about admissions, daily routines, and our care policies.</p>
          </motion.div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-300 transition-colors shadow-sm"
            >
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => toggleFAQ(index)}
              >
                <span className="font-outfit font-bold text-lg text-slate-900 pr-8">{faq.question}</span>
                <ChevronDown 
                  className={`text-blue-500 shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                  size={20}
                />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-slate-700 font-inter font-medium leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
