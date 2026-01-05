import React from 'react';
import { Reveal } from '../components/Reveal';
import { Quote } from 'lucide-react';

const Legacy: React.FC = () => {
  return (
    <div className="bg-obsidian min-h-screen pt-32 pb-24">
      {/* Introduction */}
      <div className="container mx-auto px-6 md:px-12 mb-24">
         <Reveal>
            <div className="text-center max-w-4xl mx-auto">
                <span className="text-gold text-xs uppercase tracking-[0.3em] mb-4 block">Our Ethos</span>
                <h1 className="font-serif text-5xl md:text-7xl mb-8">Built for Eternity</h1>
                <p className="text-text-secondary text-xl font-light leading-relaxed">
                    We do not view real estate as a transaction. We view it as a transfer of stewardship. 
                    Every piece of land has a story, and we are the narrators of its next great chapter.
                </p>
            </div>
         </Reveal>
      </div>

      {/* Founder Section */}
      <section className="py-20 bg-charcoal relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 skew-x-12 transform translate-x-1/4"></div>
        <div className="container mx-auto px-6 md:px-12 relative z-10">
            <div className="flex flex-col md:flex-row items-center gap-16">
                <div className="w-full md:w-1/2">
                    <Reveal>
                        <div className="relative aspect-square md:aspect-[3/4] rounded-sm overflow-hidden border border-white/10">
                            {/* Founder Placeholder */}
                            <div className="absolute inset-0 bg-gradient-to-b from-gray-700 to-obsidian flex items-center justify-center">
                                <span className="font-serif text-9xl text-white/5 font-bold">A.S</span>
                            </div>
                            <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black to-transparent">
                                <h3 className="text-white font-serif text-2xl">Aryan Singh</h3>
                                <p className="text-gold text-xs uppercase tracking-widest">Founder & CEO</p>
                            </div>
                        </div>
                    </Reveal>
                </div>
                <div className="w-full md:w-1/2">
                    <Reveal delay={0.2}>
                        <Quote className="w-12 h-12 text-gold/30 mb-8" />
                        <h2 className="font-serif text-3xl md:text-4xl leading-tight mb-8">
                            "True luxury is not just about price. It is about provenance, privacy, and the peace of mind that comes from owning something irreplaceable."
                        </h2>
                        <p className="text-text-secondary text-lg leading-relaxed mb-6">
                            I founded The Legends Land Base with a simple mission: to bring transparency and ultra-premium service to the chaotic world of Indian real estate. 
                        </p>
                        <p className="text-text-secondary text-lg leading-relaxed mb-6">
                            For over two decades, we have quietly managed the portfolios of India's most influential families. We don't advertise on billboards. We don't cold call. Our reputation is our only marketing.
                        </p>
                        <div className="w-24 h-[1px] bg-gold mt-8"></div>
                    </Reveal>
                </div>
            </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
                { title: 'Discretion', desc: 'We understand the value of privacy. Our dealings are confidential, secure, and handled with the utmost sensitivity.' },
                { title: 'Intelligence', desc: 'We don\'t just show properties; we provide market intelligence, data-backed forecasts, and legal clarity.' },
                { title: 'Legacy', desc: 'We focus on generational assets. Properties that will hold their value and meaning for your children and theirs.' }
            ].map((val, i) => (
                <Reveal key={i} delay={i * 0.1}>
                    <div className="text-center md:text-left">
                        <h3 className="text-2xl font-serif text-white mb-4">{val.title}</h3>
                        <p className="text-text-secondary leading-relaxed font-light">{val.desc}</p>
                    </div>
                </Reveal>
            ))}
        </div>
      </section>
    </div>
  );
};

export default Legacy;