import React from 'react';
import { Reveal } from '../components/Reveal';
import Button from '../components/Button';
import PropertyCard from '../components/PropertyCard';
import { Property, InvestmentType } from '../types';
import { Shield, TrendingUp, Users, CheckCircle, ArrowRight, Star, Clock, Award, Briefcase, Quote, BarChart3, FileCheck, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const featuredProperties: Property[] = [
  {
    id: '1',
    title: 'The Camellias',
    location: 'Gurgaon, Golf Course Road',
    priceRange: '₹85 Cr - ₹120 Cr',
    area: '11,000 sq.ft.',
    type: InvestmentType.VILLA,
    imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop',
  },
  {
    id: '3',
    title: 'Cyber Corporate Tower',
    location: 'Gurgaon, Cyber City',
    priceRange: '₹250 Cr+',
    area: '1,50,000 sq.ft.',
    type: InvestmentType.COMMERCIAL,
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
  },
];

const recentDeals = [
    { location: 'Westend Greens, Delhi', type: 'Farmhouse', value: '₹45 Cr', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop' },
    { location: 'Sector 44, Gurgaon', type: 'Institutional Plot', value: '₹22 Cr', image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=2070&auto=format&fit=crop' },
    { location: 'Magnolias, Gurgaon', type: 'Penthouse', value: '₹68 Cr', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop' }
];

const testimonials = [
    { name: "Rajiv M.", role: "CEO, FinTech Unicorn", text: "In a market full of noise, Legends Land Base provided silence. They identified an asset off-market that matched my requirements perfectly. The discretion was absolute." },
    { name: "Sarah Jenkins", role: "Expat Investor", text: "Navigating Indian real estate laws is daunting. Their legal team and due diligence were impeccable. I felt secure at every step of the transaction." },
    { name: "The Kapoor Family", role: "Industrialists", text: "We don't buy houses; we buy legacies for our grandchildren. They understood this nuance better than anyone else." }
];

const Home: React.FC = () => {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
            <video 
                autoPlay 
                loop 
                muted 
                playsInline
                poster="https://images.unsplash.com/photo-1600596542815-6ad4c7213aa5?q=80&w=2070&auto=format&fit=crop"
                className="w-full h-full object-cover scale-105"
            >
                {/* High-quality Real Estate Drone Shot (Modern Villa) */}
                <source src="https://videos.pexels.com/video-files/7578546/7578546-uhd_2560_1440_30fps.mp4" type="video/mp4" />
                <img src="https://images.unsplash.com/photo-1600596542815-6ad4c7213aa5?q=80&w=2070&auto=format&fit=crop" alt="Hero Background" className="w-full h-full object-cover" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-obsidian/30 to-obsidian"></div>
            <div className="absolute inset-0 bg-black/20"></div>
        </div>
        
        <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.05)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none opacity-50"></div>

        <div className="relative z-10 container mx-auto px-6 text-center mt-20">
          <Reveal width="100%">
            <div className="inline-block mb-6 px-4 py-1 border border-gold/30 rounded-full bg-black/30 backdrop-blur-md">
                <span className="text-gold text-xs uppercase tracking-[0.3em] font-medium">The Gold Standard in Real Estate</span>
            </div>
          </Reveal>

          <Reveal width="100%" delay={0.1}>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight mb-8 font-bold tracking-tight text-white drop-shadow-2xl">
              WHERE LEGENDS <br />
              <span className="text-transparent bg-clip-text bg-gradient-gold">BUILD EMPIRES</span>
            </h1>
          </Reveal>
          
          <Reveal width="100%" delay={0.2}>
            <p className="font-sans text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-12 tracking-wide font-light leading-relaxed drop-shadow-md">
              We curate sovereign assets in Gurgaon, Noida, and the National Capital Region.
              <br/>For those who don't just invest, but inherit.
            </p>
          </Reveal>

          <Reveal width="100%" delay={0.4}>
             <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                 <Link to="/collection">
                    <Button>Explore Collection</Button>
                 </Link>
                 
                 <div className="flex items-center gap-3 px-6 py-4 border border-white/10 rounded-lg bg-white/10 backdrop-blur-md hover:bg-white/20 transition-colors cursor-default">
                    <CheckCircle className="w-5 h-5 text-emerald shadow-[0_0_10px_rgba(44,95,79,0.5)]" />
                    <span className="text-sm tracking-widest uppercase font-medium text-white">RERA Compliant</span>
                 </div>
             </div>
          </Reveal>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
            <span className="text-[10px] uppercase tracking-[0.3em] text-text-secondary mb-4">Discover</span>
            <div className="w-[1px] h-24 bg-gradient-to-b from-gold via-gold/50 to-transparent"></div>
        </div>
      </section>

      {/* MARKET PULSE TICKER */}
      <div className="bg-gold/10 border-y border-gold/20 py-3 overflow-hidden whitespace-nowrap relative">
          <div className="animate-[marquee_30s_linear_infinite] inline-block">
             {[
               "GURGAON RENTALS +12% YOY", 
               "NOIDA AIRPORT LAND +25% Q3", 
               "LUTYENS DEMAND PEAK", 
               "COMMERCIAL YIELDS STABLE AT 8%", 
               "GOLF COURSE ROAD INVENTORY LOW",
               "GURGAON RENTALS +12% YOY", 
               "NOIDA AIRPORT LAND +25% Q3", 
               "LUTYENS DEMAND PEAK"
             ].map((text, i) => (
               <span key={i} className="mx-12 text-xs font-bold text-gold tracking-widest uppercase">
                 {text} •
               </span>
             ))}
          </div>
      </div>

      {/* AUTHORITY GRID */}
      <section className="py-24 bg-obsidian relative">
          <div className="container mx-auto px-6 md:px-12">
            <Reveal>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  <div className="p-8 border border-white/10 bg-charcoal/50 rounded-lg hover:border-gold/30 transition-colors group">
                      <Clock className="w-8 h-8 text-gold mb-4 group-hover:scale-110 transition-transform" />
                      <h3 className="text-4xl font-serif text-white mb-2">20+</h3>
                      <p className="text-xs uppercase tracking-widest text-text-secondary">Years of Legacy</p>
                  </div>
                  <div className="p-8 border border-white/10 bg-charcoal/50 rounded-lg hover:border-gold/30 transition-colors group">
                      <TrendingUp className="w-8 h-8 text-gold mb-4 group-hover:scale-110 transition-transform" />
                      <h3 className="text-4xl font-serif text-white mb-2">₹5k Cr+</h3>
                      <p className="text-xs uppercase tracking-widest text-text-secondary">Transacted Value</p>
                  </div>
                  <div className="p-8 border border-white/10 bg-charcoal/50 rounded-lg hover:border-gold/30 transition-colors group">
                      <Users className="w-8 h-8 text-gold mb-4 group-hover:scale-110 transition-transform" />
                      <h3 className="text-4xl font-serif text-white mb-2">500+</h3>
                      <p className="text-xs uppercase tracking-widest text-text-secondary">UHNIT Families</p>
                  </div>
                  <div className="p-8 border border-white/10 bg-charcoal/50 rounded-lg hover:border-gold/30 transition-colors group">
                      <Shield className="w-8 h-8 text-gold mb-4 group-hover:scale-110 transition-transform" />
                      <h3 className="text-4xl font-serif text-white mb-2">100%</h3>
                      <p className="text-xs uppercase tracking-widest text-text-secondary">Litigation Free</p>
                  </div>
              </div>
            </Reveal>
          </div>
      </section>

      {/* PHILOSOPHY TEASER */}
      <section className="py-24 relative bg-charcoal overflow-hidden">
          <div className="container mx-auto px-6 md:px-12 relative z-10">
            <div className="flex flex-col md:flex-row items-center gap-20">
                <div className="w-full md:w-1/2 relative">
                    <Reveal>
                        <div className="relative aspect-[4/5] rounded-sm overflow-hidden group">
                             <img src="https://images.unsplash.com/photo-1518135714426-c18f5ffb6f4d?q=80&w=2070&auto=format&fit=crop" alt="Abstract Architecture" className="w-full h-full object-cover grayscale contrast-125 transition-transform duration-1000 group-hover:scale-110" />
                             <div className="absolute inset-0 bg-gradient-to-tr from-obsidian/80 to-gold/20 mix-blend-multiply"></div>
                        </div>
                    </Reveal>
                </div>
                <div className="w-full md:w-1/2">
                    <Reveal delay={0.2}>
                        <div className="flex items-center gap-3 mb-8">
                            <div className="h-[2px] w-12 bg-gold"></div>
                            <span className="text-gold text-xs uppercase tracking-[0.2em] font-bold">The Philosophy</span>
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-8">
                            Not just land. <br/> Territory.
                        </h2>
                        <p className="text-text-secondary text-lg leading-relaxed mb-10 font-light border-l-2 border-white/10 pl-6">
                            In a world of noise, true power is silence. It is owning the horizon. At The Legends Land Base, we don't just sell real estate; we identify sovereign assets for those who understand that true wealth is measured in generations.
                        </p>
                        <Link to="/legacy" className="pl-6 group flex items-center text-gold text-sm uppercase tracking-widest font-bold">
                            Read Our Story <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
                        </Link>
                    </Reveal>
                </div>
            </div>
          </div>
      </section>

      {/* THE TROPHY ROOM - RECENT DEALS */}
      <section className="py-24 bg-midnight border-y border-white/5">
        <div className="container mx-auto px-6 md:px-12">
            <Reveal>
                <div className="text-center mb-16">
                    <span className="text-gold text-xs uppercase tracking-[0.3em] mb-4 block">The Trophy Room</span>
                    <h2 className="font-serif text-4xl md:text-5xl">Recent Acquisitions</h2>
                </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {recentDeals.map((deal, i) => (
                    <Reveal key={i} delay={i * 0.1}>
                        <div className="relative h-[400px] group overflow-hidden rounded-lg cursor-default">
                            <img src={deal.image} alt={deal.location} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors"></div>
                            
                            <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full">
                                <span className="text-gold text-xs font-bold uppercase tracking-widest">Sold</span>
                            </div>

                            <div className="absolute bottom-0 left-0 p-8 w-full bg-gradient-to-t from-black to-transparent">
                                <p className="text-gold text-xs uppercase tracking-widest mb-2">{deal.type}</p>
                                <h3 className="text-2xl font-serif text-white mb-2">{deal.location}</h3>
                                <p className="text-white/80 font-mono">{deal.value}</p>
                            </div>
                        </div>
                    </Reveal>
                ))}
            </div>
        </div>
      </section>

      {/* NEW SECTION: FINANCIAL INTEGRITY & GRAPH */}
      <section className="py-24 bg-obsidian border-b border-white/5">
        <div className="container mx-auto px-6 md:px-12">
            <Reveal>
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    {/* Left: Content */}
                    <div className="w-full lg:w-1/2">
                        <div className="flex items-center gap-3 mb-6">
                            <BarChart3 className="w-6 h-6 text-gold" />
                            <span className="text-gold text-xs uppercase tracking-[0.2em] font-bold">Financial Integrity</span>
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-8">
                            Radical Transparency <br/> in Every Deal.
                        </h2>
                        <p className="text-text-secondary text-lg leading-relaxed mb-8 font-light">
                            Trust is not claimed; it is demonstrated. We maintain an open ledger policy for our clients, ensuring zero hidden costs and complete legal clarity. Our growth is a direct reflection of our clients' success.
                        </p>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-white/5 border border-white/10 text-gold">
                                    <FileCheck size={20} />
                                </div>
                                <div>
                                    <h4 className="text-white font-medium mb-1">100% Paperwork Clarity</h4>
                                    <p className="text-xs text-text-secondary leading-relaxed">RERA compliant documentation.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-white/5 border border-white/10 text-gold">
                                    <Lock size={20} />
                                </div>
                                <div>
                                    <h4 className="text-white font-medium mb-1">Escrow Security</h4>
                                    <p className="text-xs text-text-secondary leading-relaxed">Safe transaction mechanisms.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Graph Visualization */}
                    <div className="w-full lg:w-1/2">
                        <div className="bg-charcoal/40 border border-white/10 p-8 rounded-xl relative overflow-hidden backdrop-blur-sm">
                            <h3 className="text-sm text-text-secondary uppercase tracking-widest mb-8 border-b border-white/10 pb-4">Transaction Volume (Growth)</h3>
                            
                            {/* Bar Chart Container */}
                            <div className="flex items-end justify-between h-[300px] gap-4">
                                {[
                                    { year: '2021', value: 40, label: '₹1.2k Cr' },
                                    { year: '2022', value: 65, label: '₹2.8k Cr' },
                                    { year: '2023', value: 85, label: '₹4.1k Cr' },
                                    { year: '2024', value: 100, label: '₹5.5k Cr' },
                                ].map((item, i) => (
                                    <div key={i} className="flex flex-col items-center gap-3 w-full group">
                                        <div className="text-xs text-gold font-bold opacity-0 group-hover:opacity-100 transition-opacity absolute -mt-6">
                                            {item.label}
                                        </div>
                                        <motion.div 
                                            initial={{ height: 0 }}
                                            whileInView={{ height: `${item.value}%` }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1.5, delay: i * 0.2, ease: "easeOut" }}
                                            className="w-full bg-gradient-to-t from-gold/20 to-gold/80 rounded-t-sm relative hover:from-gold/40 hover:to-gold transition-colors"
                                        >
                                            <div className="absolute top-0 w-full h-[1px] bg-white/50 shadow-[0_0_10px_white]"></div>
                                        </motion.div>
                                        <span className="text-xs text-text-secondary font-mono">{item.year}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Background Grid Lines */}
                            <div className="absolute inset-0 pointer-events-none p-8 flex flex-col justify-between z-[-1] opacity-20">
                                <div className="w-full h-[1px] bg-white border-dashed"></div>
                                <div className="w-full h-[1px] bg-white border-dashed"></div>
                                <div className="w-full h-[1px] bg-white border-dashed"></div>
                                <div className="w-full h-[1px] bg-white border-dashed"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </Reveal>
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="py-32 bg-obsidian relative">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
            <Reveal>
                <div className="flex justify-between items-end mb-16">
                    <div>
                        <h2 className="font-serif text-4xl md:text-5xl mb-4">Signature Selections</h2>
                        <p className="text-text-secondary">A glimpse into our exclusive portfolio.</p>
                    </div>
                    <Link to="/collection" className="hidden md:block">
                        <Button variant="outline">View Full Collection</Button>
                    </Link>
                </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {featuredProperties.map((prop, index) => (
                    <Reveal key={prop.id} delay={index * 0.2}>
                        <PropertyCard property={prop} />
                    </Reveal>
                ))}
            </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-charcoal relative">
         <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent"></div>
         <div className="container mx-auto px-6 md:px-12">
            <Reveal>
                <div className="flex flex-col items-center text-center mb-16">
                    <Quote className="w-12 h-12 text-gold mb-6 opacity-50" />
                    <h2 className="font-serif text-4xl md:text-5xl mb-6">The Inner Circle</h2>
                    <p className="text-text-secondary max-w-2xl">
                        Our reputation is whispered in the corridors of power. Here is what our partners say about the Legends experience.
                    </p>
                </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {testimonials.map((t, i) => (
                    <Reveal key={i} delay={i * 0.1}>
                        <div className="bg-obsidian/50 p-8 border border-white/5 relative group hover:border-gold/20 transition-colors">
                            <div className="absolute -top-3 left-8 bg-charcoal px-4 text-gold text-4xl font-serif">"</div>
                            <p className="text-text-secondary italic mb-8 leading-relaxed font-light">
                                {t.text}
                            </p>
                            <div>
                                <h4 className="text-white font-serif text-lg">{t.name}</h4>
                                <p className="text-xs text-gold uppercase tracking-widest mt-1">{t.role}</p>
                            </div>
                        </div>
                    </Reveal>
                ))}
            </div>
         </div>
      </section>

      {/* FINAL CTA BANNER */}
      <section className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-fixed bg-cover bg-center grayscale opacity-20" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop")' }}></div>
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-transparent to-obsidian"></div>
          
          <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
              <Reveal>
                  <div className="max-w-3xl mx-auto border border-white/10 bg-black/40 backdrop-blur-md p-12 md:p-20 rounded-sm">
                      <span className="text-gold text-xs uppercase tracking-[0.3em] mb-6 block">By Invitation Only</span>
                      <h2 className="font-serif text-5xl md:text-6xl text-white mb-8">Access The Private Office</h2>
                      <p className="text-text-secondary text-lg mb-10 font-light">
                          Some opportunities are never listed. They are only discussed. 
                          Connect with our senior consultants for off-market acquisitions.
                      </p>
                      <Link to="/contact">
                          <Button className="w-full md:w-auto px-12">Request Consultation</Button>
                      </Link>
                  </div>
              </Reveal>
          </div>
      </section>
    </>
  );
};

export default Home;