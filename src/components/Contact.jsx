import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-white relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-blue-50 text-blue-700 font-outfit font-bold rounded-full text-sm mb-4">Contact Us</span>
            <h2 className="text-4xl md:text-5xl font-outfit font-bold text-slate-900 mb-4">
              Let's start this <span className="text-gradient from-rose-500 to-amber-500">journey together.</span>
            </h2>
            <p className="text-lg text-slate-700 font-inter font-medium">
              We would love to welcome you and your child. Schedule a visit today!
            </p>
          </motion.div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          
          {/* Left: Contact Info Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-5/12 space-y-4"
          >
            {[
              { icon: <MapPin size={24} />, title: 'Visit Us', info: 'Boudh Vruksh The Play School, Kindhi Basthi, Sai Enclave, Yapral, Secunderabad, Telangana', color: 'text-blue-600', bg: 'bg-blue-50' },
              { icon: <Phone size={24} />, title: 'Call Us', info: '[Add Number]', color: 'text-rose-500', bg: 'bg-rose-50' },
              { icon: <Mail size={24} />, title: 'Email Us', info: '[Add Email]', color: 'text-amber-500', bg: 'bg-amber-50' },
              { icon: <Clock size={24} />, title: 'Timings', info: 'Mon – Sat: 9:00 AM – 5:00 PM', color: 'text-teal-500', bg: 'bg-teal-50' },
            ].map((item, i) => {
              const CardContent = (
                <>
                  <div className={`w-14 h-14 rounded-2xl ${item.bg} ${item.color} flex items-center justify-center shrink-0`}>
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-outfit font-bold text-lg text-slate-900 mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-700 font-inter font-medium whitespace-pre-line leading-relaxed">{item.info}</p>
                  </div>
                </>
              );

              return (
                <div
                  key={i}
                  className="bg-slate-50 rounded-3xl p-6 flex gap-5 items-start hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-100"
                >
                  {CardContent}
                </div>
              );
            })}
          </motion.div>

          {/* Right: Modern Form */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-7/12"
          >
            <div className="bg-white rounded-[2.5rem] p-8 md:p-10 border border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.05)] relative overflow-hidden h-full flex flex-col justify-center">
              
              <div className="relative z-10">
                <h3 className="text-2xl font-outfit font-bold text-slate-900 mb-2">Book a Campus Tour</h3>
                <p className="text-sm text-slate-700 font-medium font-inter mb-8">Fill in the details and our admissions team will get back to you shortly.</p>

                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <input type="text" placeholder="Parent's Name" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 font-inter text-slate-800 transition-all placeholder:text-slate-500"/>
                    </div>
                    <div>
                      <input type="text" placeholder="Child's Name" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 font-inter text-slate-800 transition-all placeholder:text-slate-500"/>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <input type="text" placeholder="Child's Age" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 font-inter text-slate-800 transition-all placeholder:text-slate-500"/>
                    </div>
                    <div>
                      <input type="tel" placeholder="Phone Number" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 font-inter text-slate-800 transition-all placeholder:text-slate-500"/>
                    </div>
                  </div>
                  <div>
                    <textarea rows="4" placeholder="Any questions or preferred time to visit?" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 font-inter text-slate-800 transition-all resize-none placeholder:text-slate-500"></textarea>
                  </div>
                  <button 
                    type="submit" 
                    className="btn-modern w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-outfit font-bold text-lg shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] flex items-center justify-center gap-3 mt-4 hover:-translate-y-1"
                  >
                    Submit Enquiry <Send size={20} />
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
