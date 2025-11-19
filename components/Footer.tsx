import React from 'react';
import { Flower, Instagram, Twitter, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 pt-16 pb-8 px-6 md:px-12 lg:px-24 border-t border-slate-100">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-16">
          
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
                <Flower size={20} fill="currentColor" />
              </div>
              <span className="font-heading font-extrabold text-2xl tracking-tighter text-slate-800">Al-Kautsar</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Mewujudkan sekolah Islam terpadu yang unggul dalam prestasi dan luhur dalam budi pekerti.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
            <div>
              <h4 className="font-heading font-bold tracking-tight text-slate-900 mb-4">Tentang Kami</h4>
              <ul className="space-y-2 text-sm text-slate-500">
                <li><a href="#" className="hover:text-primary">Sejarah Sekolah</a></li>
                <li><a href="#" className="hover:text-primary">Visi & Misi</a></li>
                <li><a href="#" className="hover:text-primary">Guru & Staf</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-bold tracking-tight text-slate-900 mb-4">Informasi</h4>
              <ul className="space-y-2 text-sm text-slate-500">
                <li><a href="#" className="hover:text-primary">PPDB Online</a></li>
                <li><a href="#" className="hover:text-primary">Kalender Akademik</a></li>
                <li><a href="#" className="hover:text-primary">Ekstrakurikuler</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-bold tracking-tight text-slate-900 mb-4">Kontak</h4>
              <ul className="space-y-2 text-sm text-slate-500">
                <li>info@alkautsar.sch.id</li>
                <li>(021) 123-4567</li>
                <li>Jl. Pendidikan No. 10, Jakarta</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-400">© 2024 Yayasan Al-Kautsar. All rights reserved.</p>
          <div className="flex gap-4">
             <div className="w-8 h-8 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:border-primary hover:text-primary transition-colors cursor-pointer">
               <Instagram size={14} />
             </div>
             <div className="w-8 h-8 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:border-primary hover:text-primary transition-colors cursor-pointer">
               <Twitter size={14} />
             </div>
             <div className="w-8 h-8 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:border-primary hover:text-primary transition-colors cursor-pointer">
               <Facebook size={14} />
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;