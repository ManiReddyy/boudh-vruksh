import { motion } from 'framer-motion';
import { Phone, Calendar } from 'lucide-react';

const WhatsAppIcon = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    className={className}
    fill="currentColor"
  >
    <path d="M11.996 0A12 12 0 0 0 0 12.012c0 2.12.553 4.195 1.6 6.03L.085 23.557l5.65-1.482a11.968 11.968 0 0 0 6.261 1.76h.005C18.625 23.835 24 18.455 24 11.835 24 5.305 18.623 0 11.996 0zm0 19.82a9.962 9.962 0 0 1-5.086-1.39l-.364-.216-3.774.99.998-3.678-.237-.377A9.974 9.974 0 0 1 2.003 11.83C2.003 6.31 6.49 1.83 11.996 1.83c5.505 0 9.99 4.482 9.99 10.005 0 5.525-4.485 10.005-9.99 10.005zM17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
  </svg>
);

export default function FloatingCTA() {
  return (
    <>
      {/* WhatsApp Floating Button */}
      <motion.a
        href="#"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] hover:bg-[#128C7E] rounded-full p-4 shadow-[0_8px_30px_rgba(37,211,102,0.4)] transition-all duration-300 flex items-center justify-center group"
        aria-label="WhatsApp Us"
      >
        <WhatsAppIcon className="w-8 h-8 shrink-0 text-white" />
        <span className="hidden md:block text-white font-outfit font-bold pr-1 overflow-hidden max-w-0 group-hover:max-w-xs group-hover:ml-3 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out whitespace-nowrap">
          Chat with us
        </span>
      </motion.a>

      {/* Modern Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-white/95 backdrop-blur-xl border-t border-slate-100 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] pb-safe">
        <div className="flex items-center justify-around px-2 py-3">
          <a href="#" className="flex flex-col items-center gap-1 text-slate-600 hover:text-blue-600 p-2">
            <Phone size={24} />
            <span className="text-[10px] font-outfit font-bold mt-1">Call</span>
          </a>
          <a href="#contact" className="flex flex-col items-center gap-1 text-white bg-blue-600 px-8 py-3 rounded-2xl shadow-md -mt-6 hover:bg-blue-700 transition-colors">
            <Calendar size={22} />
            <span className="text-xs font-outfit font-bold">Book Visit</span>
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 text-slate-600 hover:text-[#25D366] p-2">
            <WhatsAppIcon className="w-6 h-6 border-transparent" />
            <span className="text-[10px] font-outfit font-bold mt-1">Chat</span>
          </a>
        </div>
      </div>
    </>
  );
}
