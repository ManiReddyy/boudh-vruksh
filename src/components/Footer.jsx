import { Phone, Mail, MapPin, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 pt-20 pb-8 text-slate-300 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px]"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 border-b border-slate-800 pb-16">
          
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-white p-1.5 rounded-2xl shadow-md">
                <img src="/logo.png" alt="Boudh Vruksh Logo" className="w-12 h-12 object-contain" />
              </div>
              <div>
                <span className="font-outfit font-bold text-2xl text-white block leading-none">
                  Boudh Vruksh
                </span>
                <span className="text-[10px] font-inter text-slate-400 tracking-[0.2em] uppercase font-semibold">THE PLAY SCHOOL</span>
              </div>
            </div>
            <p className="text-slate-400 font-inter leading-relaxed max-w-sm mb-8">
              A modern early education center dedicated to providing a joyful, safe, and nurturing environment for young minds.
            </p>
            
            <div className="flex gap-4">
              {['Facebook', 'Instagram', 'YouTube'].map((social) => (
                <a key={social} href="#" className="text-slate-400 hover:text-white font-inter text-sm transition-colors decoration-rose-500 hover:underline underline-offset-4">
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-1">
            <h4 className="font-outfit font-bold text-white text-lg mb-6">Explore</h4>
            <ul className="space-y-4 font-inter text-sm">
              {[
                { name: 'Home', href: '#home' },
                { name: 'Philosophy', href: '#about' },
                { name: 'Programs', href: '#programs' },
                { name: 'Gallery', href: '#gallery' },
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-rose-400 transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-1">
            <h4 className="font-outfit font-bold text-white text-lg mb-6">Connect</h4>
            <ul className="space-y-4 font-inter text-sm">
              <li className="flex gap-3 items-start">
                <MapPin size={18} className="text-blue-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">Kindhi Basthi, Sai Enclave, Yapral, Secunderabad</span>
              </li>
              <li className="flex gap-3 items-start">
                <Phone size={18} className="text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block mb-1">[Add Number]</span>
                </div>
              </li>
              <li className="flex gap-3 items-center">
                <Mail size={18} className="text-amber-400 shrink-0" />
                <a href="#" className="hover:text-white transition-colors break-all">
                  [Add Email]
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 font-inter text-sm">
            © {new Date().getFullYear()} Boudh Vruksh The Play School. All rights reserved.
          </p>
          <p className="text-slate-500 font-inter text-sm flex items-center gap-1">
            Designed with <Heart size={14} className="text-rose-500 fill-rose-500" /> for the future
          </p>
        </div>
      </div>
    </footer>
  );
}
