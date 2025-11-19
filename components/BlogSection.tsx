import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BlogPost } from '../types';

const posts: BlogPost[] = [
  {
    id: 1,
    title: "Serunya Kegiatan Market Day",
    category: "Kegiatan",
    image: "https://picsum.photos/seed/blog1/400/300",
    exerpt: "Melatih jiwa wirausaha sejak dini melalui kegiatan jual beli yang Islami."
  },
  {
    id: 2,
    title: "Wisuda Tahfidz Juz 30 & 29",
    category: "Prestasi",
    image: "https://picsum.photos/seed/blog2/400/300",
    exerpt: "Selamat kepada 50 siswa yang telah menyelesaikan hafalan Juz 30 dan 29."
  },
  {
    id: 3,
    title: "Tips Mendidik Anak di Era Digital",
    category: "Parenting",
    image: "https://picsum.photos/seed/blog3/400/300",
    exerpt: "Bagaimana peran orang tua dalam mendampingi gadget anak? Simak ulasannya."
  }
];

const BlogSection: React.FC = () => {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-24 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-heading font-bold tracking-tight text-slate-900 mb-12">Berita & <span className="text-primary font-hand italic">Artikel</span> Sekolah</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <div key={post.id} className="group cursor-pointer">
              <div className="rounded-3xl overflow-hidden mb-6 relative">
                 <img 
                   src={post.image} 
                   alt={post.title} 
                   className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                 />
                 <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-xs font-bold text-primary px-3 py-1 rounded-full">
                   {post.category}
                 </div>
              </div>
              <h3 className="text-xl font-heading font-bold tracking-tight text-slate-900 mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
              <p className="text-slate-500 text-sm mb-4">{post.exerpt}</p>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-700 group-hover:gap-3 transition-all">
                Baca Selengkapnya
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white">
                  <ArrowRight size={12} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;