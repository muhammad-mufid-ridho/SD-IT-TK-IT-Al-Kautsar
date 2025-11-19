import React from 'react';
import { ArrowRight } from 'lucide-react';

const MaterialSection: React.FC = () => {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-softGreen/30 bg-islamic-pattern">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        
        {/* Left Content */}
        <div className="md:w-1/2 bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-white shadow-sm">
           <h2 className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-slate-900 leading-tight mb-6">
             Kurikulum pembelajaran yang <span className="relative inline-block">
               menyenangkan
               <span className="absolute -inset-1 border-2 border-primary/40 rounded-full transform -rotate-2 scale-110"></span>
             </span> dan terpadu
           </h2>
           <p className="text-slate-500 text-lg mb-8 leading-relaxed">
             Jangan khawatir! Ananda akan menikmati waktu belajar dengan metode JSIT (Jaringan Sekolah Islam Terpadu) yang ramah anak dan aplikatif.
           </p>
           <button className="flex items-center gap-3 px-6 py-3 rounded-full border-2 border-slate-200 text-slate-700 font-semibold hover:border-primary hover:text-primary transition-colors bg-white">
             Lihat Kurikulum
             <span className="bg-primary text-white rounded-full p-1">
               <ArrowRight size={14} />
             </span>
           </button>
        </div>

        {/* Right Composition */}
        <div className="md:w-1/2 relative h-[400px] w-full">
           {/* Abstract Background Shapes */}
           <div className="absolute top-0 right-10 w-64 h-32 bg-lavender rounded-t-full transform -rotate-12 opacity-80"></div>
           <div className="absolute bottom-0 left-10 w-64 h-32 bg-yellow-200 rounded-b-full transform rotate-6 opacity-80"></div>
           
           {/* Kids Images */}
           <div className="absolute top-4 right-20 z-20">
              <div className="bg-white p-2 rounded-t-3xl rounded-b-lg shadow-lg">
                <img src="https://picsum.photos/seed/muslimkid1/120/120" className="rounded-t-2xl rounded-b-md w-24 h-24 object-cover" alt="Kid 1" />
              </div>
           </div>

           <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30">
              <div className="bg-white p-2 rounded-full shadow-xl animate-[bounce_3s_infinite]">
                <img src="https://picsum.photos/seed/muslimkid2/150/150" className="rounded-full w-32 h-32 object-cover" alt="Kid 2" />
              </div>
           </div>

           <div className="absolute bottom-10 left-20 z-20">
              <div className="bg-white p-2 rounded-b-3xl rounded-t-lg shadow-lg">
                <img src="https://picsum.photos/seed/muslimkid3/100/100" className="rounded-b-2xl rounded-t-md w-20 h-20 object-cover" alt="Kid 3" />
              </div>
           </div>
           
           {/* Decorative Squiggle */}
           <svg className="absolute top-1/2 right-10 w-16 h-16 text-primary" viewBox="0 0 100 100" fill="none">
             <path d="M10 10 C 40 10, 40 90, 90 90" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
           </svg>
        </div>
      </div>
    </section>
  );
};

export default MaterialSection;