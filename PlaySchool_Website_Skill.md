# Play School Website Replication Skill

## Identity & Purpose
You are an expert AI frontend developer. Your task is to perfectly replicate a premium, animated Play School website for a NEW school based on this skill file.
You must use the EXACT component structure, Framer Motion animations, and Modern UI design provided below.

## User Inputs Expected
Before generating, ask the user for:
1. **School Name**
2. **Contact Details** (Phone, Email, Address, Google Review Link)
3. **Primary Colors** (Optional: defaults to Blue/Sky)
4. **Social Links** (Instagram, Facebook)

## Instructions
1. Initialize the Vite React application: `npx -y create-vite-app@latest . --template react`
2. Install the exact dependencies listed in package.json (run `npm i`). Make sure you configure Tailwind CSS 4.x.
3. Configure `src/index.css` exactly as provided (updating colors only if requested by the user).
4. Create the files exactly as shown below in the `src/components` directory.
5. **CRITICAL:** When generating the components, you MUST REPLACE any mention of "Palash Ke Phool", "Palash", "PKP", phone numbers, emails, addresses, logos, and specific review counts with the NEW school's details provided by the user. 
6. Do not lose ANY animations (`framer-motion`, class names) or premium styling (`glass-card`, `btn-modern`). Keep the structure perfectly intact.
7. Do NOT leave out pieces of code; generate full, complete, and fully functional components.

## Application Codebase

### `package.json`

```json
{
  "name": "my-app",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "clsx": "^2.1.1",
    "framer-motion": "^12.38.0",
    "lucide-react": "^1.8.0",
    "react": "^19.2.4",
    "react-dom": "^19.2.4",
    "tailwind-merge": "^3.5.0"
  },
  "devDependencies": {
    "@eslint/js": "^9.39.4",
    "@tailwindcss/vite": "^4.2.2",
    "@types/react": "^19.2.14",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^4.7.0",
    "autoprefixer": "^10.5.0",
    "eslint": "^9.39.4",
    "eslint-plugin-react-hooks": "^7.0.1",
    "eslint-plugin-react-refresh": "^0.5.2",
    "globals": "^17.4.0",
    "postcss": "^8.5.10",
    "tailwindcss": "^4.2.2",
    "vite": "^6.4.2"
  }
}

```

### `src/index.css`

```css
@import "tailwindcss";

@theme {
  --font-outfit: "Outfit", sans-serif;
  --font-inter: "Inter", sans-serif;
  
  /* Modern Playful Premium Palette - Replaced Purple with Blue/Sky */
  --color-blue-primary: #0EA5E9;
  --color-rose-accent: #FF5A5F;
  --color-teal-accent: #14B8A6;
  --color-amber-accent: #F59E0B;
  --color-bg-soft: #F8FAFC;
  --color-text-dark: #0F172A;
}

@layer base {
  html {
    scroll-behavior: smooth;
    font-family: var(--font-inter);
    color: var(--color-text-dark);
  }
  
  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-outfit);
    font-weight: 700;
    letter-spacing: -0.02em;
  }

  body {
    @apply bg-[#F8FAFC] overflow-x-hidden;
  }

  ::selection {
    background-color: var(--color-blue-primary);
    color: white;
  }
}

/* ===== MODERN PREMIUM UTILS ===== */
.btn-modern {
  @apply relative overflow-hidden rounded-full font-outfit font-semibold transition-all duration-300;
}

.btn-modern::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: all 0.5s ease;
}

.btn-modern:hover::before {
  left: 100%;
}

.glass-card {
  @apply bg-white/70 backdrop-blur-xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2rem];
}

.text-gradient {
  @apply bg-clip-text text-transparent bg-gradient-to-r;
}

/* Animations */
@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-15px) rotate(2deg); }
}

@keyframes pulse-soft {
  0%, 100% { transform: scale(1); opacity: 0.8; }
  50% { transform: scale(1.05); opacity: 1; }
}

.animate-float-modern {
  animation: float 5s ease-in-out infinite;
}

.animate-blob-1 { animation: pulse-soft 8s infinite alternate ease-in-out; }
.animate-blob-2 { animation: pulse-soft 10s infinite alternate-reverse ease-in-out; }

/* Custom Scrollbar */
::-webkit-scrollbar { width: 8px; }
::-webkit-scrollbar-track { background: #F8FAFC; }
::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 10px; }
::-webkit-scrollbar-thumb:hover { background: #94A3B8; }
```

### `src/App.jsx`

```jsx
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import WhyChooseUs from './components/WhyChooseUs';
import DayTimeline from './components/DayTimeline';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import FAQs from './components/FAQs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import Butterfly from './components/Butterfly';

function App() {
  return (
    <div className="font-inter relative">
      {/* Signature butterfly — flies autonomously */}
      <Butterfly />

      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Programs />
        <WhyChooseUs />
        <DayTimeline />
        <Gallery />
        <Testimonials />
        <FAQs />
        <Contact />
      </main>
      
      <Footer />
      <FloatingCTA />
    </div>
  );
}

export default App;

```

### `src/components/About.jsx`

```jsx
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-rose-400/10 rounded-full blur-[80px] -translate-y-1/2 -ml-20"></div>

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
                  10+
                </div>
                <div>
                  <h4 className="font-outfit font-bold text-slate-900">Years Legacy</h4>
                  <p className="text-sm font-inter text-slate-700">of trusted care</p>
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
              <span className="inline-block px-4 py-1.5 bg-teal-50 text-teal-700 font-outfit font-bold rounded-full text-sm mb-4">Our Philosophy</span>
              <h2 className="text-4xl md:text-5xl font-outfit font-bold text-slate-900 mb-6 leading-tight">
                A gentle start to a <span className="text-gradient from-blue-600 to-rose-500">bright future.</span>
              </h2>
              
              <div className="space-y-6 text-slate-700 font-inter text-lg leading-relaxed mb-8">
                <p>
                  At <strong className="text-slate-900 font-semibold font-outfit">Palash Ke Phool Play School</strong>, we believe every child is naturally curious, capable, and uniquely talented. We provide a space where that curiosity blossoms.
                </p>
                <p>
                  Combining modern experiential learning with warm, traditional values, we focus on building a strong foundation. Our classrooms are vibrant, safe, and designed to foster independence while making learning joyful.
                </p>
              </div>

              {/* Modern Playful Stats */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { value: '5:1', label: 'Ratio', color: 'text-blue-700', bg: 'bg-blue-50' },
                  { value: '100%', label: 'Play Based', color: 'text-rose-600', bg: 'bg-rose-50' },
                  { value: 'Safe', label: 'Campus', color: 'text-teal-700', bg: 'bg-teal-50' },
                ].map((stat, i) => (
                  <div key={i} className={`${stat.bg} rounded-2xl p-4 text-center border border-white shadow-sm hover:scale-105 transition-transform`}>
                    <p className={`text-2xl font-outfit font-bold ${stat.color} mb-1`}>{stat.value}</p>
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

```

### `src/components/Butterfly.jsx`

```jsx
import { useEffect, useRef, useState } from 'react';

// Premium autonomous butterfly that flies on its own with realistic wing flapping
export default function Butterfly() {
  const canvasRef = useRef(null);
  const butterflyRef = useRef({
    x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 800),
    y: Math.random() * 300 + 100,
    vx: (Math.random() - 0.5) * 2,
    vy: (Math.random() - 0.5) * 1.5,
    angle: 0,
    wingPhase: 0,
    targetX: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 800),
    targetY: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 600),
    changeTimer: 0,
    trail: [],
  });
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const handleMouse = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouse);

    let animId;
    const b = butterflyRef.current;

    const drawWing = (ctx, x, y, angle, wingAngle, side, scale) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(side, 1);

      // Wing flap perspective
      const flapScale = Math.cos(wingAngle) * 0.5 + 0.5;
      ctx.scale(flapScale, 1);

      // Outer wing
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-12 * scale, -20 * scale, -28 * scale, -18 * scale, -22 * scale, 2 * scale);
      ctx.bezierCurveTo(-28 * scale, 14 * scale, -10 * scale, 20 * scale, 0, 4 * scale);
      ctx.closePath();

      const grad = ctx.createRadialGradient(
        -10 * scale, -4 * scale, 0, -10 * scale, -4 * scale, 25 * scale
      );
      grad.addColorStop(0, '#FF7043');
      grad.addColorStop(0.5, '#FFB74D');
      grad.addColorStop(1, '#FFD54F');
      ctx.fillStyle = grad;
      ctx.fill();

      // Inner pattern circles
      ctx.globalAlpha = 0.4;
      ctx.beginPath();
      ctx.ellipse(-14 * scale, -6 * scale, 5 * scale, 7 * scale, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(-10 * scale, 8 * scale, 3 * scale, 4 * scale, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.globalAlpha = 1;

      // Wing edge
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-12 * scale, -20 * scale, -28 * scale, -18 * scale, -22 * scale, 2 * scale);
      ctx.bezierCurveTo(-28 * scale, 14 * scale, -10 * scale, 20 * scale, 0, 4 * scale);
      ctx.strokeStyle = 'rgba(139, 69, 19, 0.3)';
      ctx.lineWidth = 0.8;
      ctx.stroke();

      ctx.restore();
    };

    const drawBody = (ctx, x, y, angle, scale) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      // Body
      ctx.beginPath();
      ctx.ellipse(0, 0, 1.5 * scale, 8 * scale, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#5D4037';
      ctx.fill();

      // Head
      ctx.beginPath();
      ctx.arc(0, -9 * scale, 2.5 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#4E342E';
      ctx.fill();

      // Antennae
      ctx.beginPath();
      ctx.moveTo(-1 * scale, -11 * scale);
      ctx.quadraticCurveTo(-6 * scale, -20 * scale, -4 * scale, -22 * scale);
      ctx.strokeStyle = '#5D4037';
      ctx.lineWidth = 0.8;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(-4 * scale, -22 * scale, 1.2 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#5D4037';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(1 * scale, -11 * scale);
      ctx.quadraticCurveTo(6 * scale, -20 * scale, 4 * scale, -22 * scale);
      ctx.strokeStyle = '#5D4037';
      ctx.lineWidth = 0.8;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(4 * scale, -22 * scale, 1.2 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#5D4037';
      ctx.fill();

      ctx.restore();
    };

    const drawSparkle = (ctx, x, y, opacity, size) => {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.fillStyle = '#FFD54F';
      ctx.shadowColor = '#FFD54F';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update target periodically
      b.changeTimer++;
      if (b.changeTimer > 180 + Math.random() * 200) {
        b.changeTimer = 0;
        b.targetX = Math.random() * (canvas.width - 200) + 100;
        b.targetY = Math.random() * (canvas.height - 300) + 100;
      }

      // Gently steer toward target
      const dx = b.targetX - b.x;
      const dy = b.targetY - b.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      b.vx += (dx / dist) * 0.08;
      b.vy += (dy / dist) * 0.06;

      // Add subtle sine wave wobble
      b.vx += Math.sin(Date.now() * 0.002) * 0.05;
      b.vy += Math.cos(Date.now() * 0.0015) * 0.04;

      // Damping
      b.vx *= 0.97;
      b.vy *= 0.97;

      // Speed limit
      const speed = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
      if (speed > 3) {
        b.vx = (b.vx / speed) * 3;
        b.vy = (b.vy / speed) * 3;
      }

      b.x += b.vx;
      b.y += b.vy;

      // Bounce off edges
      if (b.x < 60) { b.x = 60; b.vx = Math.abs(b.vx); }
      if (b.x > canvas.width - 60) { b.x = canvas.width - 60; b.vx = -Math.abs(b.vx); }
      if (b.y < 60) { b.y = 60; b.vy = Math.abs(b.vy); }
      if (b.y > canvas.height - 60) { b.y = canvas.height - 60; b.vy = -Math.abs(b.vy); }

      // Movement angle
      b.angle = Math.atan2(b.vy, b.vx) + Math.PI / 2;

      // Wing phase
      b.wingPhase += 0.18;

      const wingAngle = Math.sin(b.wingPhase) * Math.PI * 0.6;
      const scale = 1.3;

      // Particle trail
      b.trail.push({
        x: b.x + (Math.random() - 0.5) * 10,
        y: b.y + (Math.random() - 0.5) * 10,
        life: 1,
        size: Math.random() * 2 + 1,
      });
      if (b.trail.length > 25) b.trail.shift();

      // Draw trail
      b.trail.forEach((p) => {
        p.life -= 0.025;
        if (p.life > 0) {
          drawSparkle(ctx, p.x, p.y, p.life * 0.5, p.size * p.life);
        }
      });
      b.trail = b.trail.filter(p => p.life > 0);

      // Draw butterfly
      drawWing(ctx, b.x, b.y, b.angle, wingAngle, 1, scale);
      drawWing(ctx, b.x, b.y, b.angle, wingAngle, -1, scale);
      drawBody(ctx, b.x, b.y, b.angle, scale);

      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-50 pointer-events-none"
      style={{ mixBlendMode: 'normal' }}
    />
  );
}

```

### `src/components/Contact.jsx`

```jsx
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
              { icon: <MapPin size={24} />, title: 'Visit Us', info: 'Palash Ke Phool Play School, Yapral, Secunderabad, Telangana', color: 'text-blue-600', bg: 'bg-blue-50', link: 'https://www.google.com/maps/dir//Palash+Ke+Phool+Play+School+and+Day+Care+Centre,+Municipal+Limits,+Plot+No.+190A+Registration+Colony,+Survey+No.+105+Near+Vaishali+Meadows+Behind+Moksh+Apartment+Yapral+Village,+Alwal,+Malkajgiri,+Mandalm,+Telangana+500087/@17.5342122,78.5092874,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3bcb9b3daaaaaaab:0xeaf23c8e6f46d6e2!2m2!1d78.5347707!2d17.5036805?authuser=4&entry=ttu&g_ep=EgoyMDI2MDQxNC4wIKXMDSoASAFQAw%3D%3D' },
              { icon: <Phone size={24} />, title: 'Call Us', info: '+91 6305300577\n040-48597021', color: 'text-rose-500', bg: 'bg-rose-50' },
              { icon: <Mail size={24} />, title: 'Email Us', info: 'palashkephool@gmail.com', color: 'text-amber-500', bg: 'bg-amber-50' },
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
                    {item.link && <span className="text-blue-600 text-xs font-bold mt-2 inline-block">Get Directions →</span>}
                  </div>
                </>
              );

              return item.link ? (
                <a
                  key={i}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-50 rounded-3xl p-6 flex gap-5 items-start hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-100 block"
                >
                  {CardContent}
                </a>
              ) : (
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

```

### `src/components/DayTimeline.jsx`

```jsx
import { motion } from 'framer-motion';
import { Sun, Users, Puzzle, Apple, Trees, BookOpen, Utensils, Moon, Brush, Coffee, Home } from 'lucide-react';

const timeline = [
  { time: '09:00 AM', title: 'Morning Welcome', desc: 'Warm greetings and free play to start the day.', icon: <Sun size={20} />, color: 'text-amber-600', bg: 'bg-amber-100', border: 'border-amber-200' },
  { time: '09:30 AM', title: 'Circle Time', desc: 'Rhymes, prayers, and interactive group discussions.', icon: <Users size={20} />, color: 'text-rose-600', bg: 'bg-rose-100', border: 'border-rose-200' },
  { time: '10:30 AM', title: 'Learning Activities', desc: 'Sensory, motor, and cognitive skill-building tasks.', icon: <Puzzle size={20} />, color: 'text-blue-600', bg: 'bg-blue-100', border: 'border-blue-200' },
  { time: '11:15 AM', title: 'Snack Time', desc: 'Healthy eating habits and social interaction.', icon: <Apple size={20} />, color: 'text-emerald-600', bg: 'bg-emerald-100', border: 'border-emerald-200' },
  { time: '11:45 AM', title: 'Outdoor Play', desc: 'Physical development in our secure playground.', icon: <Trees size={20} />, color: 'text-teal-600', bg: 'bg-teal-100', border: 'border-teal-200' },
  { time: '12:30 PM', title: 'Lunch Time', desc: 'Nutritious lunch and learning table manners.', icon: <Utensils size={20} />, color: 'text-fuchsia-600', bg: 'bg-fuchsia-100', border: 'border-fuchsia-200' },
  { time: '01:30 PM', title: 'Nap / Quiet Time', desc: 'Restful sleep or quiet reading time to recharge.', icon: <Moon size={20} />, color: 'text-indigo-600', bg: 'bg-indigo-100', border: 'border-indigo-200' },
  { time: '03:00 PM', title: 'Creative Arts', desc: 'Painting, crafts, and self-expression activities.', icon: <Brush size={20} />, color: 'text-purple-600', bg: 'bg-purple-100', border: 'border-purple-200' },
  { time: '04:00 PM', title: 'Evening Snacks', desc: 'Light snacks before evening activities.', icon: <Coffee size={20} />, color: 'text-orange-600', bg: 'bg-orange-100', border: 'border-orange-200' },
  { time: '04:30 PM', title: 'Free Play & Departure', desc: 'Engaging playtime while waiting for parents.', icon: <Home size={20} />, color: 'text-sky-600', bg: 'bg-sky-100', border: 'border-sky-200' },
];

export default function DayTimeline() {
  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* User Video Background (Drop video in public folder as day-routine-bg.mp4) */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-100 z-0"
      >
        <source src="/day-routine-bg.mp4" type="video/mp4" />
      </video>
      
      {/* Decorative gradient overlay to ensure text remains readable over video */}
      <div className="absolute inset-0 bg-white/50 z-0"></div>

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

```

### `src/components/Doodles.jsx`

```jsx
/* Reusable SVG doodle elements for sprinkling across sections */
export function DoodleStar({ className = '', size = 24, color = '#FFD54F' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 2L14.5 8.5L21 9.5L16.5 14L17.5 21L12 17.5L6.5 21L7.5 14L3 9.5L9.5 8.5L12 2Z" 
        fill={color} opacity="0.7"/>
    </svg>
  );
}

export function DoodleCircle({ className = '', size = 20, color = '#FF7043' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2.5" strokeDasharray="4 3" fill="none" opacity="0.5"/>
    </svg>
  );
}

export function DoodleZigzag({ className = '', color = '#FFD54F' }) {
  return (
    <svg width="80" height="16" viewBox="0 0 80 16" fill="none" className={className}>
      <path d="M2 14L10 2L18 14L26 2L34 14L42 2L50 14L58 2L66 14L74 2" 
        stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
    </svg>
  );
}

export function DoodleSpiral({ className = '', size = 40, color = '#42A5F5' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className}>
      <path d="M20 20C20 16 24 12 28 12C32 12 36 16 36 20C36 28 28 36 20 36C10 36 4 28 4 20C4 10 12 2 20 2C30 2 38 10 38 20" 
        stroke={color} strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.4"/>
    </svg>
  );
}

export function DoodleHeart({ className = '', size = 24, color = '#FF7043' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 21C12 21 3 14 3 8.5C3 5.5 5.5 3 8.5 3C10.4 3 12 4.2 12 4.2C12 4.2 13.6 3 15.5 3C18.5 3 21 5.5 21 8.5C21 14 12 21 12 21Z" 
        fill={color} opacity="0.6"/>
    </svg>
  );
}

export function DoodleCross({ className = '', size = 16, color = '#FF7043' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className}>
      <path d="M3 3L13 13M13 3L3 13" stroke={color} strokeWidth="2.5" strokeLinecap="round" opacity="0.4"/>
    </svg>
  );
}

export function DoodleTriangle({ className = '', size = 20, color = '#FFD54F' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 4L22 20H2L12 4Z" stroke={color} strokeWidth="2.5" strokeLinejoin="round" fill="none" opacity="0.5"/>
    </svg>
  );
}

export function DoodleWave({ className = '', color = '#42A5F5' }) {
  return (
    <svg width="120" height="20" viewBox="0 0 120 20" fill="none" className={className}>
      <path d="M2 10C12 2 22 18 32 10C42 2 52 18 62 10C72 2 82 18 92 10C102 2 112 18 118 10" 
        stroke={color} strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.4"/>
    </svg>
  );
}

export function DoodleCloud({ className = '', size = 60, color = '#E3F2FD' }) {
  return (
    <svg width={size} height={size * 0.6} viewBox="0 0 100 60" fill="none" className={className}>
      <ellipse cx="35" cy="40" rx="25" ry="18" fill={color}/>
      <ellipse cx="60" cy="35" rx="30" ry="22" fill={color}/>
      <ellipse cx="80" cy="42" rx="18" ry="15" fill={color}/>
      <ellipse cx="50" cy="25" rx="20" ry="16" fill={color}/>
    </svg>
  );
}

export function DoodleArrow({ className = '', color = '#FF7043' }) {
  return (
    <svg width="60" height="30" viewBox="0 0 60 30" fill="none" className={className}>
      <path d="M5 15C15 5 25 25 35 15C45 5 50 15 55 15" stroke={color} strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.5"/>
      <path d="M50 10L55 15L50 20" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.5"/>
    </svg>
  );
}

```

### `src/components/FAQs.jsx`

```jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircleQuestion } from 'lucide-react';

const faqs = [
  { question: "What is the age criteria for admission?", answer: "We welcome children from the age of 1.5 years to 5.5 years. Specific programs (Playgroup, Nursery, LKG, UKG) are aligned with their developmental milestones." },
  { question: "What are the school and day care timings?", answer: "Our regular school runs from 9:00 AM to 12:30 PM. The extended day care facility is available until 5:00 PM, Monday through Saturday." },
  { question: "What is the teacher-to-child ratio?", answer: "We maintain a strict optimal ratio of 1:10 (with a support staff member present) to ensure every child receives personalized attention, care, and guidance." },
  { question: "Do you provide meals or snacks?", answer: "For the health and safety of all children (considering allergies), we request parents to send home-cooked snacks and lunch. We supervise meal times to encourage healthy eating habits." },
  { question: "Is there a transport facility available?", answer: "Yes, we offer safe and reliable transportation within a 5km radius of Yapral. Our transport vehicles are equipped with safety measures and accompanied by our staff." },
  { question: "How do you ensure the safety and security of children?", answer: "The campus is constantly monitored via CCTV. We have a child-safe architectural design, secure entry/exit protocols, and background-verified staff." },
  { question: "What curriculum do you follow?", answer: "We follow an integrated, play-based curriculum that blends the best of early childhood philosophies. We focus heavily on experiential learning, creativity, and sensory motor skills." },
  { question: "Are teachers trained for emergencies and first aid?", answer: "Absolutely. Our entire teaching and non-teaching staff undergo regular training in pediatric first aid, CPR, and emergency response procedures." },
  { question: "Is my child required to be potty-trained before joining?", answer: "Not at all! We understand that potty training is a process. Our support staff is fully trained to assist and encourage your child during this transition." },
  { question: "How do you keep parents updated about their child's progress?", answer: "We believe in transparent communication. You will receive regular updates through our dedicated WhatsApp communication, along with periodic Parent-Teacher Meetings to discuss holistic progress." }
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

```

### `src/components/FloatingCTA.jsx`

```jsx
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
        href="https://wa.me/916305300577?text=Hi%2C%20I%20am%20interested%20in%20Palash%20Ke%20Phool%20Play%20School"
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
          <a href="tel:+916305300577" className="flex flex-col items-center gap-1 text-slate-600 hover:text-blue-600 p-2">
            <Phone size={24} />
            <span className="text-[10px] font-outfit font-bold mt-1">Call</span>
          </a>
          <a href="#contact" className="flex flex-col items-center gap-1 text-white bg-blue-600 px-8 py-3 rounded-2xl shadow-md -mt-6 hover:bg-blue-700 transition-colors">
            <Calendar size={22} />
            <span className="text-xs font-outfit font-bold">Book Visit</span>
          </a>
          <a href="https://wa.me/916305300577" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 text-slate-600 hover:text-[#25D366] p-2">
            <WhatsAppIcon className="w-6 h-6 border-transparent" />
            <span className="text-[10px] font-outfit font-bold mt-1">Chat</span>
          </a>
        </div>
      </div>
    </>
  );
}

```

### `src/components/Footer.jsx`

```jsx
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
                <img src="/logo.png" alt="Palash Ke Phool Logo" className="w-12 h-12 object-contain" />
              </div>
              <div>
                <span className="font-outfit font-bold text-2xl text-white block leading-none">
                  Palash Ke Phool
                </span>
                <span className="text-[10px] font-inter text-slate-400 tracking-[0.2em] uppercase font-semibold">Play School</span>
              </div>
            </div>
            <p className="text-slate-400 font-inter leading-relaxed max-w-sm mb-8">
              A modern early education center dedicated to providing a joyful, safe, and stimulating environment for young preschool minds.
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
                <span className="leading-relaxed">Palash Ke Phool Play School, Yapral, Secunderabad</span>
              </li>
              <li className="flex gap-3 items-start">
                <Phone size={18} className="text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <a href="tel:+916305300577" className="block hover:text-white mb-1">+91 6305300577</a>
                  <a href="tel:04048597021" className="block hover:text-white">040-48597021</a>
                </div>
              </li>
              <li className="flex gap-3 items-center">
                <Mail size={18} className="text-amber-400 shrink-0" />
                <a href="mailto:palashkephool@gmail.com" className="hover:text-white transition-colors break-all">
                  palashkephool@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 font-inter text-sm">
            © {new Date().getFullYear()} Palash Ke Phool Play School. All rights reserved.
          </p>
          <p className="text-slate-500 font-inter text-sm flex items-center gap-1">
            Designed with <Heart size={14} className="text-rose-500 fill-rose-500" /> for the future
          </p>
        </div>
      </div>
    </footer>
  );
}

```

### `src/components/Gallery.jsx`

```jsx
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';

const images = [
  { src: '/gallery-1.webp', label: 'Learning Together', span: 'col-span-1 md:col-span-2 row-span-1 md:row-span-2' },
  { src: '/gallery-2.webp', label: 'Creative Arts', span: 'col-span-1 row-span-1' },
  { src: '/gallery-3.webp', label: 'Playful Moments', span: 'col-span-1 row-span-1' },
  { src: '/gallery-1.webp', label: 'Group Activities', span: 'col-span-1 md:col-span-2 row-span-1' },
  { src: '/gallery-2.webp', label: 'Outdoor Fun', span: 'col-span-1 row-span-1' },
  { src: '/gallery-3.webp', label: 'Story Time', span: 'col-span-1 row-span-1' },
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
          </motion.div>
          
          <motion.a 
            href="https://instagram.com" 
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

```

### `src/components/Hero.jsx`

```jsx
import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle, Star, Heart, Sparkles, Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden">
      {/* Modern Gradient Orbs Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-400/20 rounded-full blur-[100px] mix-blend-multiply animate-blob-1 z-0"></div>
      <div className="absolute top-40 left-[-100px] w-[400px] h-[400px] bg-teal-300/30 rounded-full blur-[80px] mix-blend-multiply animate-blob-2 z-0"></div>
      <div className="absolute bottom-[-100px] right-[20%] w-[600px] h-[400px] bg-rose-400/20 rounded-full blur-[120px] mix-blend-multiply animate-blob-1 z-0" style={{ animationDelay: '2s' }}></div>
      
      {/* Subtle Grid Pattern for premium feel */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] z-0"></div>

      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          
          {/* Text Content */}
          <div className="w-full lg:w-[55%] text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm text-sm font-outfit font-semibold text-blue-700 border border-blue-100 mb-6">
                <Sparkles size={16} className="text-amber-500" /> Admissions Open 2026
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-outfit text-slate-900 leading-[1.1] mb-6"
            >
              Where little <br/>
              <span className="text-gradient from-blue-600 to-teal-500">minds</span> dream big <br/>
              <span className="relative inline-block">
                and grow.
                <svg className="absolute -bottom-2 left-0 w-full" height="12" viewBox="0 0 200 12">
                  <path d="M2 10C40 2 80 8 120 4C160 0 180 8 198 10" stroke="#FF5A5F" strokeWidth="4" fill="none" strokeLinecap="round"/>
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-slate-700 font-inter leading-relaxed max-w-lg mx-auto lg:mx-0 mb-10 font-medium"
            >
              A modern, playful, and premium preschool in Yapral designed to spark curiosity, creativity, and lifetime love for learning.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
            >
              <a 
                href="tel:+916305300577"
                className="btn-modern bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg flex items-center justify-center gap-3 shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] hover:shadow-[0_12px_25px_-6px_rgba(37,99,235,0.6)] hover:-translate-y-1 w-full sm:w-auto"
              >
                Call Now <Phone size={20} />
              </a>
              <a 
                href="#programs"
                className="btn-modern bg-white text-slate-800 px-8 py-4 text-lg flex items-center justify-center gap-3 border border-slate-200 shadow-sm hover:border-blue-300 hover:text-blue-600 hover:-translate-y-1 w-full sm:w-auto font-medium"
              >
                <PlayCircle size={20} className="text-rose-500"/> Explore Programs
              </a>
            </motion.div>

            {/* Modern Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ delay: 0.4 }}
              className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <img src="https://i.pravatar.cc/100?img=1" alt="Parent" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                  <img src="https://i.pravatar.cc/100?img=5" alt="Parent" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                  <img src="https://i.pravatar.cc/100?img=9" alt="Parent" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                </div>
                <div className="text-sm font-outfit">
                  <p className="font-bold text-slate-800">50+ parents</p>
                  <p className="text-slate-600 font-inter text-xs flex items-center font-medium"><Star size={12} className="text-amber-500 fill-amber-500 mr-1"/> Trust Us</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Modern Image Layout */}
          <div className="w-full lg:w-[45%] relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8, type: 'spring' }}
              className="relative z-10"
            >
              {/* Main Image with modern large rounded corners */}
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white bg-white">
                <img 
                  src="/gallery-1.webp" 
                  alt="Happy kids learning" 
                  className="w-full h-[500px] object-cover"
                />
              </div>

              {/* Floating modern UI cards */}
              <motion.div
                className="absolute -left-8 top-1/4 glass-card p-4 flex items-center gap-4 animate-float-modern z-20"
              >
                <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600">
                  <Heart size={24} fill="currentColor" />
                </div>
                <div>
                  <p className="font-outfit font-bold text-slate-800 text-sm">Safe & Caring</p>
                  <p className="text-sm text-slate-600 font-inter font-medium">Environment</p>
                </div>
              </motion.div>

              <motion.div
                className="absolute -right-6 bottom-16 glass-card p-4 flex items-center gap-4 animate-float-modern z-20"
                style={{ animationDelay: '1.5s' }}
              >
                <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-500">
                  <span className="text-2xl font-bold font-outfit">A+</span>
                </div>
                <div>
                  <p className="font-outfit font-bold text-slate-800 text-sm">Activity Based</p>
                  <p className="text-sm text-slate-600 font-inter font-medium">Learning</p>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

```

### `src/components/Navbar.jsx`

```jsx
import { useState, useEffect } from 'react';
import { Menu, X, Rocket } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-3'
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      {/* Floating Pill Nav Container */}
      <div className={`mx-auto transition-all duration-500 ${isScrolled ? 'container px-4 md:px-8' : 'container px-6 md:px-12'}`}>
        <div className={`flex justify-between items-center transition-all duration-500 ${
          isScrolled 
            ? 'glass-card px-6 py-3 shadow-[0_8px_30px_rgb(0,0,0,0.08)] bg-white/80' 
            : ''
        }`}>
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <img src="/logo.png" alt="Palash Ke Phool Logo" className="w-14 h-14 object-contain group-hover:scale-105 transition-transform drop-shadow-sm" />
            <div>
              <span className="font-outfit font-bold text-lg leading-tight block text-slate-900 group-hover:text-blue-600 transition-colors">
                Palash Ke Phool
              </span>
              <span className="text-[10px] font-inter text-slate-500 font-medium tracking-wide">PLAY SCHOOL</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-8 bg-slate-50/50 backdrop-blur-sm px-6 py-2 rounded-full border border-slate-200/50">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm font-outfit font-semibold text-slate-600 hover:text-blue-600 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            
            <a
              href="#contact"
              className="btn-modern bg-slate-900 hover:bg-blue-600 text-white px-6 py-2.5 text-sm flex items-center gap-2 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              Enroll Now <Rocket size={14} />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-slate-900 p-2 bg-slate-100 rounded-xl"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={20} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 p-4"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white rounded-3xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 flex justify-between items-center border-b border-slate-100">
                <span className="font-outfit font-bold text-xl text-slate-900">Menu</span>
                <button onClick={() => setMobileMenuOpen(false)} className="bg-slate-100 p-2 rounded-full text-slate-600">
                  <X size={20} strokeWidth={2.5} />
                </button>
              </div>
              <div className="flex flex-col p-6 gap-2">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-outfit font-bold text-2xl text-slate-800 hover:text-blue-600 hover:bg-blue-50 p-4 rounded-2xl transition-colors"
                  >
                    {link.name}
                  </motion.a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-6 bg-blue-600 text-white text-center px-6 py-4 rounded-xl font-outfit font-bold text-lg shadow-lg shadow-blue-200"
                >
                  Schedule Visit
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

```

### `src/components/Programs.jsx`

```jsx
import { motion } from 'framer-motion';

const programs = [
  {
    title: 'Nursery',
    age: '2.5 – 3.5 years',
    desc: 'Gentle introduction to learning through sensory play and storytelling.',
    img: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=800&auto=format&fit=crop',
    color: 'from-blue-500 to-indigo-500',
    tags: ['Sensory Play', 'Storytelling']
  },
  {
    title: 'LKG',
    age: '3.5 – 4.5 years',
    desc: 'Building language, early math, and social skills creatively.',
    img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop',
    color: 'from-rose-400 to-rose-500',
    tags: ['Phonics', 'Creativity']
  },
  {
    title: 'UKG',
    age: '4.5 – 5.5 years',
    desc: 'Preparing for primary school with confidence and curiosity.',
    img: 'https://images.unsplash.com/photo-1587691592099-24045742c181?q=80&w=800&auto=format&fit=crop',
    color: 'from-teal-400 to-emerald-500',
    tags: ['Reading', 'Logic']
  },
  {
    title: 'Day Care',
    age: 'Flexible Timing',
    desc: 'A safe, loving home-extension for children of working parents.',
    img: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop',
    color: 'from-amber-400 to-orange-500',
    tags: ['Care', 'Rest & Play']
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
            <span className="inline-block px-4 py-1.5 bg-blue-50 text-blue-700 font-outfit font-bold rounded-full text-sm mb-4">Our Curriculum</span>
            <h2 className="text-4xl md:text-5xl font-outfit font-bold text-slate-900 mb-6 tracking-tight">
              Programs for every <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-blue-500">milestone.</span>
            </h2>
            <p className="text-slate-700 font-inter text-lg font-medium">
              Designed to nurture natural curiosity and build a strong foundation through interactive learning.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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

```

### `src/components/Testimonials.jsx`

```jsx
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star, ExternalLink } from 'lucide-react';

const testimonials = [
  {
    text: "The infrastructure is top-notch, highly safe and the teachers are extremely dedicated. My child enjoys every activity here.",
    author: "Priya Sharma",
    role: "Parent of LKG Student",
    rating: 5
  },
  {
    text: "Palash Ke Phool has been a second home for my daughter. The daycare is fantastic and we are tension-free while at work. Truly the best decision.",
    author: "Rahul Mehta",
    role: "Parent of Nursery Student",
    rating: 5
  },
  {
    text: "Beautiful campus and an activity-driven curriculum. I have seen such a remarkable improvement in my son's confidence and speaking skills.",
    author: "Anita Kapoor",
    role: "Parent of UKG Student",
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

              <a 
                href="https://share.google/Id6x3PaZPNApgEVYw" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-6 py-3 rounded-xl font-outfit font-semibold transition-all"
              >
                Read more Google Reviews <ExternalLink size={16} />
              </a>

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

```

### `src/components/WhyChooseUs.jsx`

```jsx
import { motion } from 'framer-motion';
import { ShieldCheck, BrainCircuit, HeartHandshake, Puzzle, Shapes, Sprout, Gamepad2, Smile } from 'lucide-react';

const features = [
  { icon: <ShieldCheck size={28}/>, title: 'Safe & Secure', desc: 'Child-safe architecture with constant monitoring.', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { icon: <BrainCircuit size={28}/>, title: 'Smart Curriculum', desc: 'Brain-stimulating activities mapped to milestones.', color: 'text-blue-600', bg: 'bg-blue-50' },
  { icon: <HeartHandshake size={28}/>, title: 'Caring Teachers', desc: 'Warm, qualified educators who love what they do.', color: 'text-rose-600', bg: 'bg-rose-50' },
  { icon: <Puzzle size={28}/>, title: 'Activity Based', desc: 'Learning through engaging, kinetic experiences.', color: 'text-amber-600', bg: 'bg-amber-50' },
  { icon: <Shapes size={28}/>, title: 'Creative Spaces', desc: 'Vibrant classrooms designed to inspire imagination.', color: 'text-sky-600', bg: 'bg-sky-50' },
  { icon: <Sprout size={28}/>, title: 'Holistic Growth', desc: 'Focusing on physical, social, and emotional development.', color: 'text-teal-600', bg: 'bg-teal-50' },
  { icon: <Gamepad2 size={28}/>, title: 'Modern Play', desc: 'Premium, safe educational toys and equipment.', color: 'text-fuchsia-600', bg: 'bg-fuchsia-50' },
  { icon: <Smile size={28}/>, title: 'Happy Environment', desc: 'A stress-free space where kids love coming to school.', color: 'text-orange-600', bg: 'bg-orange-50' },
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
              The <span className="text-gradient from-blue-600 to-rose-500">Palash Ke Phool</span> Difference.
            </h2>
            <p className="text-slate-700 font-inter text-lg font-medium">
              We go beyond traditional teaching to create a nurturing haven where your child feels completely at home.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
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

```

