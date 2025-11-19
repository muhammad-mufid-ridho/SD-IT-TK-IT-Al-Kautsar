import React, { useState } from 'react';
import { Brain, Palette, Gamepad2, X, Send, BookOpen, Star } from 'lucide-react';
import { generateKidsStory, generateFunFact } from '../services/geminiService';

const FeaturesSection: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState<string | null>(null);
  const [storyTopic, setStoryTopic] = useState('');
  const [generatedContent, setGeneratedContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleFeatureClick = async (feature: string) => {
    setActiveFeature(feature);
    setGeneratedContent('');
    
    if (feature === 'Fakta Sains Islam') {
      setIsLoading(true);
      const fact = await generateFunFact();
      setGeneratedContent(fact);
      setIsLoading(false);
    }
  };

  const handleStorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!storyTopic) return;
    setIsLoading(true);
    const story = await generateKidsStory(storyTopic);
    setGeneratedContent(story);
    setIsLoading(false);
  };

  const closeModal = () => {
    setActiveFeature(null);
    setStoryTopic('');
    setGeneratedContent('');
  };

  return (
    <section className="py-20 px-6 md:px-12 lg:px-24 bg-white relative">
       {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#6C5DD3_1px,transparent_1px)] [background-size:16px_16px]"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-heading font-bold tracking-tight text-slate-900 mb-2">Program <span className="text-primary font-hand italic">unggulan</span> <br /> kami</h2>
          </div>
          <div className="flex gap-2 mt-4 md:mt-0">
             {['#sholeh', '#cerdas', '#kreatif'].map(tag => (
               <span key={tag} className="px-4 py-1 bg-white border border-gray-200 rounded-full text-sm text-slate-500 shadow-sm transform hover:-translate-y-1 transition-transform">{tag}</span>
             ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1: Fun Fact */}
          <div 
            onClick={() => handleFeatureClick('Fakta Sains Islam')}
            className="bg-lavender/30 hover:bg-lavender/50 p-8 rounded-[2rem] rounded-tr-[4rem] cursor-pointer transition-all hover:-translate-y-2 group relative overflow-hidden min-h-[320px] flex flex-col justify-between border border-lavender/20"
          >
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/10 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
            
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-md text-primary mb-6">
              <Brain size={28} />
            </div>
            
            <div>
              <h3 className="text-2xl font-heading font-bold tracking-tight text-slate-800 mb-3">Fakta Sains Islami</h3>
              <p className="text-slate-600 leading-relaxed">Tadabbur alam lewat AI! Klik untuk mengetahui fakta unik tentang ciptaan Allah.</p>
            </div>

             <div className="absolute bottom-0 right-0">
               <Star className="text-primary/10 w-24 h-24 -mb-4 -mr-4" />
             </div>
          </div>

          {/* Card 2: Story */}
          <div 
            onClick={() => handleFeatureClick('Kisah Inspiratif')}
            className="bg-primary text-white p-8 rounded-[2rem] rounded-t-[5rem] cursor-pointer transition-all hover:-translate-y-2 shadow-xl shadow-primary/20 min-h-[320px] flex flex-col justify-between relative overflow-hidden"
          >
             {/* Abstract decorations */}
             <div className="absolute top-1/2 -right-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>

            <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 border border-white/30">
              <BookOpen size={28} className="text-white" />
            </div>
            
            <div className="relative z-10">
              <h3 className="text-2xl font-heading font-bold tracking-tight mb-3">Kisah Teladan AI</h3>
              <p className="text-white/80 leading-relaxed">Minta AI membuatkan cerita mendidik dengan nilai Islami untuk ananda.</p>
            </div>
          </div>

          {/* Card 3: Tahfidz */}
          <div className="bg-green-50 hover:bg-green-100 p-8 rounded-[2rem] rounded-bl-[4rem] cursor-pointer transition-all hover:-translate-y-2 min-h-[320px] flex flex-col justify-between relative overflow-hidden border border-green-100">
             <div className="absolute top-0 left-0 w-full h-4 bg-green-400/20"></div>
             <div className="absolute top-0 right-0 w-20 h-20 bg-green-400/10 rounded-bl-full"></div>

            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-md text-green-600 mb-6">
              <Gamepad2 size={28} />
            </div>
            
            <div>
              <h3 className="text-2xl font-heading font-bold tracking-tight text-slate-800 mb-3">Program Tahfidz</h3>
              <p className="text-slate-600 leading-relaxed">Metode menghafal Al-Qur'an yang menyenangkan dengan target hafalan terukur.</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Modal */}
      {activeFeature && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg p-8 shadow-2xl relative animate-[fadeIn_0.3s_ease-out]">
            <button onClick={closeModal} className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full hover:bg-gray-200">
              <X size={20} />
            </button>

            <div className="text-center mb-6">
              <h3 className="text-2xl font-heading font-bold tracking-tight text-primary">{activeFeature}</h3>
              <p className="text-gray-500 text-sm">Powered by WonderAI ✨</p>
            </div>

            {activeFeature === 'Kisah Inspiratif' && (
              <form onSubmit={handleStorySubmit} className="mb-6">
                <div className="relative">
                  <input 
                    type="text" 
                    value={storyTopic}
                    onChange={(e) => setStoryTopic(e.target.value)}
                    placeholder="Contoh: Kejujuran, Sayang Teman..."
                    className="w-full pl-6 pr-12 py-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-primary focus:bg-white outline-none transition-all"
                  />
                  <button 
                    type="submit"
                    disabled={isLoading || !storyTopic} 
                    className="absolute right-2 top-2 bottom-2 bg-primary text-white p-2.5 rounded-xl hover:bg-darkPurple disabled:opacity-50 transition-colors"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </form>
            )}

            <div className="bg-indigo-50 rounded-2xl p-6 min-h-[150px] max-h-[300px] overflow-y-auto relative">
              {isLoading ? (
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              ) : (
                <p className={`text-lg leading-relaxed ${generatedContent ? 'text-slate-800' : 'text-slate-400 italic text-center'}`}>
                  {generatedContent || (activeFeature === 'Kisah Inspiratif' ? "Masukkan tema cerita di atas untuk dibuatkan kisah Islami!" : "Sedang menyiapkan fakta seru...")}
                </p>
              )}
            </div>
            
             {activeFeature === 'Fakta Sains Islam' && !isLoading && (
                <button onClick={() => handleFeatureClick('Fakta Sains Islam')} className="w-full mt-4 py-3 bg-lavender text-primary font-bold rounded-xl hover:bg-primary hover:text-white transition-colors">
                  Fakta Lainnya
                </button>
             )}
          </div>
        </div>
      )}
    </section>
  );
};

export default FeaturesSection;