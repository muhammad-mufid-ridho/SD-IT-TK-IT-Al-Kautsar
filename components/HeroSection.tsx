import React from 'react';
import { ArrowRight, Sparkles, Moon, Star } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-24 pt-10 pb-20 overflow-hidden bg-islamic-pattern">
      {/* Decorative Islamic Shapes */}
      <div className="absolute top-10 left-10 opacity-10 text-primary">
        <Moon size={64} />
      </div>
      <div className="absolute top-1/3 right-10 opacity-10 text-accent animate-pulse">
        <Star size={48} />
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Text Content */}
        <div className="md:w-1/2 z-10 relative">
          {/* Teacher badge */}
          <div className="absolute -top-12 -left-8 hidden lg:block">
            <div className="bg-white p-2 rounded-tl-2xl rounded-br-2xl rounded-tr-lg rounded-bl-lg shadow-lg border border-gray-100 flex flex-col items-center animate-bounce duration-[3000ms]">
               <img src="https://picsum.photos/seed/santri1/100/100" alt="Kid" className="w-12 h-12 rounded-full object-cover border-2 border-white" />
               <span className="text-[10px] font-bold text-primary mt-1">Santri</span>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 bg-softGreen border border-green-200 px-3 py-1 rounded-full mb-6">
             <span className="w-2 h-2 rounded-full bg-green-500"></span>
             <span className="text-xs font-bold text-green-700 uppercase tracking-wider">Pendaftaran Siswa Baru Dibuka</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold tracking-tight leading-[1.1] text-slate-900 mb-6">
            Membentuk Generasi <br/>
            <span className="text-primary font-hand italic relative inline-block px-2 transform -rotate-2">
              Rabbani
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg>
            </span> 
            dan 
            <span className="text-accent font-hand italic relative inline-block px-2 transform rotate-1">
              Berakhlak
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-accent/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                 <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg>
            </span>
            <br/> Mulia
          </h1>
          
          <p className="text-slate-500 text-lg md:text-xl mb-10 max-w-md leading-relaxed">
            SD IT & TK IT Al-Kautsar memadukan kurikulum nasional dan nilai-nilai Islami untuk tumbuh kembang ananda tercinta.
          </p>

          <div className="flex items-center gap-4">
            <button className="bg-primary text-white pl-8 pr-6 py-4 rounded-full font-semibold text-lg shadow-xl shadow-primary/30 hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center gap-2 group">
              Daftar Sekarang
              <div className="bg-white/20 rounded-full p-1 group-hover:translate-x-1 transition-transform">
                <ArrowRight size={18} />
              </div>
            </button>
            
            <div className="flex -space-x-3 ml-4">
               {[1, 2, 3].map((i) => (
                 <img key={i} src={`https://picsum.photos/seed/santri${i}/100/100`} alt="User" className="w-10 h-10 rounded-full border-2 border-white" />
               ))}
               <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-slate-500 border-2 border-white">+500</div>
            </div>
          </div>
        </div>

        {/* Hero Image / Illustration Composition */}
        <div className="md:w-1/2 relative mt-10 md:mt-0 flex justify-center">
          <div className="relative z-10 w-full max-w-[400px]">
             {/* Arch Shape Image */}
            <img 
              src="https://picsum.photos/seed/islamicstudent2/600/800" 
              alt="Happy Muslim Kid" 
              className="w-full h-[500px] object-cover shadow-2xl arch-shape border-8 border-white"
            />
            
            {/* Floating Stickers */}
            <div className="absolute -top-4 -right-4 bg-white p-4 rounded-2xl shadow-xl transform rotate-12 animate-pulse">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-2xl">
                🕌
              </div>
            </div>
            <div className="absolute bottom-10 -left-8 bg-white p-4 rounded-2xl shadow-xl transform -rotate-3">
               <div className="flex items-center gap-3">
                 <div className="bg-green-100 p-2 rounded-full">
                   <Sparkles className="text-green-500" size={20}/>
                 </div>
                 <div>
                   <p className="text-xs text-slate-400">Hafalan Qur'an</p>
                   <p className="font-bold text-slate-800">Juz 30 Lancar ✅</p>
                 </div>
               </div>
            </div>
          </div>
          
          {/* Background decorative pattern */}
          <div className="absolute -z-10 bottom-0 w-full h-3/4 bg-secondary/20 rounded-t-full transform scale-110"></div>
          
           {/* Scribbles */}
           <svg className="absolute -bottom-12 right-0 w-32 h-32 text-accent/50" viewBox="0 0 100 100" fill="none">
             <path d="M10 50 Q 25 25 40 50 T 70 50 T 90 50" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
             <circle cx="80" cy="20" r="5" fill="currentColor" />
             <circle cx="20" cy="80" r="8" fill="#CDB4DB" />
           </svg>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;