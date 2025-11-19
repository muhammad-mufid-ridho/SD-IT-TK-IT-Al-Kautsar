import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Teacher } from '../types';

const teachers: Teacher[] = [
  { id: 1, name: 'Ustadzah Aisyah', role: 'Kepala TK IT', image: 'https://picsum.photos/seed/hijabteacher1/150/150', color: 'bg-yellow-300' },
  { id: 2, name: 'Ustadz Yusuf', role: 'Guru Tahfidz', image: 'https://picsum.photos/seed/ustadz1/150/150', color: 'bg-blue-300' },
  { id: 3, name: 'Ustadzah Sarah', role: 'Guru Kelas 1 SD', image: 'https://picsum.photos/seed/hijabteacher2/150/150', color: 'bg-pink-300' },
  { id: 4, name: 'Ustadz Budi', role: 'Guru PJOK', image: 'https://picsum.photos/seed/ustadz2/150/150', color: 'bg-green-300' },
];

const MissionSection: React.FC = () => {
  return (
    <section className="w-full bg-islamic-pattern-dark py-24 px-6 md:px-12 lg:px-24 text-white relative overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-bl-full"></div>
      <div className="absolute bottom-10 left-10 w-20 h-20 bg-accent rounded-full opacity-20 animate-bounce"></div>
      
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center relative z-10">
        
        {/* Left Side Content */}
        <div className="lg:w-1/2 text-center lg:text-left">
          <div className="inline-block p-3 bg-white/10 rounded-full mb-6">
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-primary font-bold">
              ✸
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold tracking-tight leading-tight mb-8">
            Membantu anak menemukan <br/>
            <span className="text-accent font-hand italic">kegembiraan</span> dalam menuntut <br/>
            ilmu dan membentuk karakter <br/>
            Qur'ani sejak dini.
          </h2>
          <div className="flex gap-4 justify-center lg:justify-start">
             <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-primary transition-colors">
               <ArrowLeft size={20} />
             </button>
             <button className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
               <ArrowRight size={20} />
             </button>
          </div>
        </div>

        {/* Right Side: Teachers Grid */}
        <div className="lg:w-1/2 w-full">
          <div className="grid grid-cols-2 gap-6 md:gap-8">
            {teachers.map((teacher) => (
              <div key={teacher.id} className="flex flex-col items-center group">
                <div className="relative mb-4">
                  <div className={`absolute inset-0 ${teacher.color} rounded-full blur opacity-0 group-hover:opacity-60 transition-opacity duration-500`}></div>
                  {/* Arch shape for teachers too */}
                  <img 
                    src={teacher.image} 
                    alt={teacher.name} 
                    className="w-32 h-32 rounded-t-[4rem] rounded-b-[1rem] object-cover border-4 border-white/20 relative z-10 group-hover:scale-105 transition-transform duration-300 bg-slate-200"
                  />
                  <div className="absolute bottom-0 right-0 bg-white text-primary text-xs font-bold px-2 py-1 rounded-full z-20 shadow-sm">
                    4.9 ★
                  </div>
                </div>
                <h4 className="text-lg font-heading font-bold tracking-tight">{teacher.name}</h4>
                <p className="text-white/70 text-sm">{teacher.role}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default MissionSection;