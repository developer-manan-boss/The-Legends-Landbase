import React from 'react';
import { Reveal } from '../components/Reveal';
import { Building2, Home, Map, ArrowRight, Briefcase, Key, TrendingUp, Handshake } from 'lucide-react';
import { Link } from 'react-router-dom';

const Expertise: React.FC = () => {
  const process = [
    { icon: <Briefcase />, title: 'Discovery', desc: 'We begin with a deep dive into your portfolio goals, risk appetite, and legacy vision.' },
    { icon: <Map />, title: 'Curation', desc: 'Our team scans off-market and premium listings to identify assets that match your sovereign criteria.' },
    { icon: <Handshake />, title: 'Acquisition', desc: 'Expert negotiation and rigorous RERA-compliant due diligence to ensure a flawless transfer.' },
    { icon: <TrendingUp />, title: 'Management', desc: 'Post-acquisition support, tenant curation for commercial assets, and appreciation tracking.' }
  ];

  return (
    <div className="bg-obsidian min-h-screen pt-32">
        {/* Header */}
        <div className="container mx-auto px-6 md:px-12 mb-20">
            <Reveal>
                <div className="max-w-4xl">
                    <span className="text-gold text-xs uppercase tracking-[0.3em] mb-4 block">Our Mastery</span>
                    <h1 className="font-serif text-5xl md:text-7xl mb-8">Spheres of Influence</h1>
                    <p className="text-text-secondary text-xl font-light leading-relaxed max-w-2xl">
                        Real estate is not a monolith. It is a triad of Land, Living, and Commerce. 
                        We possess deep specialization in each vertical, ensuring your portfolio is balanced, powerful, and enduring.
                    </p>
                </div>
            </Reveal>
        </div>

        {/* Residential Section */}
        <section className="py-20 border-t border-white/5">
            <div className="container mx-auto px-6 md:px-12">
                <div className="flex flex-col md:flex-row gap-16">
                    <div className="w-full md:w-1/3">
                        <Reveal>
                            <div className="bg-charcoal p-8 rounded-xl border border-white/5">
                                <Home className="w-12 h-12 text-gold mb-6" />
                                <h2 className="font-serif text-3xl mb-4">Ultra-Luxury Residential</h2>
                                <p className="text-text-secondary leading-relaxed">
                                    Sanctuaries for the elite. We focus on properties that offer not just square footage, but an elevated state of being.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                    <div className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            { title: 'Sky Villas & Penthouses', desc: 'Golf Course Road\'s most coveted vertical estates with 360° panoramic views.' },
                            { title: 'Lutyens Bungalows', desc: 'Historic addresses in New Delhi. The ultimate symbol of arrival in the capital.' },
                            { title: 'Gated Estate Communities', desc: 'Master-planned low-density living in Gurgaon and Noida\'s greenest sectors.' },
                            { title: 'Farmhouses', desc: 'Expansive personal retreats in Chhatarpur and Sultanpur for weekend serenity.' }
                        ].map((item, i) => (
                            <Reveal key={i} delay={i * 0.1}>
                                <div className="group border-l border-gold/30 pl-6 hover:border-gold transition-colors">
                                    <h3 className="text-xl font-serif text-white mb-2 group-hover:text-gold transition-colors">{item.title}</h3>
                                    <p className="text-sm text-text-secondary font-light">{item.desc}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>

        {/* Commercial Section */}
        <section className="py-20 border-t border-white/5 bg-midnight/50">
            <div className="container mx-auto px-6 md:px-12">
                <div className="flex flex-col md:flex-row-reverse gap-16">
                    <div className="w-full md:w-1/3">
                        <Reveal>
                            <div className="bg-charcoal p-8 rounded-xl border border-white/5">
                                <Building2 className="w-12 h-12 text-gold mb-6" />
                                <h2 className="font-serif text-3xl mb-4">Grade-A Commercial</h2>
                                <p className="text-text-secondary leading-relaxed">
                                    Assets that work as hard as you do. High-yield, pre-leased, and strategically located for maximum capital appreciation.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                    <div className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8 text-right md:text-left">
                        {[
                            { title: 'Corporate Headquarters', desc: 'Standalone towers in Cyber City and Noida Expressway for global MNCs.' },
                            { title: 'High Street Retail', desc: 'Premium retail frontage in high-footfall luxury corridors.' },
                            { title: 'IT/ITeS Parks', desc: 'Large floor-plate offices designed for the tech giants of tomorrow.' },
                            { title: 'Pre-Leased Assets', desc: 'Immediate ROI properties with locked-in blue-chip tenants.' }
                        ].map((item, i) => (
                            <Reveal key={i} delay={i * 0.1}>
                                <div className="group border-r md:border-r-0 md:border-l border-gold/30 pr-6 md:pr-0 md:pl-6 hover:border-gold transition-colors">
                                    <h3 className="text-xl font-serif text-white mb-2 group-hover:text-gold transition-colors">{item.title}</h3>
                                    <p className="text-sm text-text-secondary font-light">{item.desc}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>

        {/* Land Section */}
        <section className="py-20 border-t border-white/5">
            <div className="container mx-auto px-6 md:px-12">
                <div className="flex flex-col md:flex-row gap-16">
                    <div className="w-full md:w-1/3">
                        <Reveal>
                            <div className="bg-charcoal p-8 rounded-xl border border-white/5">
                                <Map className="w-12 h-12 text-gold mb-6" />
                                <h2 className="font-serif text-3xl mb-4">Strategic Land Banks</h2>
                                <p className="text-text-secondary leading-relaxed">
                                    Raw potential. We identify land parcels in emerging corridors before they become mainstream news.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                    <div className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            { title: 'Jewar Airport Vicinity', desc: 'Large parcels anticipating the logistics and residential boom of the new airport.' },
                            { title: 'Sohna Growth Corridor', desc: 'South Gurgaon\'s next big residential hub connected by the new expressway.' },
                            { title: 'Industrial Plotting', desc: 'Warehousing and industrial land for the logistics sector.' },
                            { title: 'Farm Communities', desc: 'Curated land for developing private luxury farm communities.' }
                        ].map((item, i) => (
                            <Reveal key={i} delay={i * 0.1}>
                                <div className="group border-l border-gold/30 pl-6 hover:border-gold transition-colors">
                                    <h3 className="text-xl font-serif text-white mb-2 group-hover:text-gold transition-colors">{item.title}</h3>
                                    <p className="text-sm text-text-secondary font-light">{item.desc}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>

        {/* Process Section */}
        <section className="py-32 bg-charcoal relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>
            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <Reveal>
                    <div className="text-center mb-20">
                        <h2 className="font-serif text-4xl mb-4">The Advisory Process</h2>
                        <p className="text-text-secondary">Precision at every step.</p>
                    </div>
                </Reveal>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {process.map((step, index) => (
                        <Reveal key={index} delay={index * 0.1}>
                            <div className="relative p-6 border border-white/5 bg-obsidian rounded-lg hover:border-gold/30 transition-all group">
                                <div className="absolute -top-6 left-6 text-6xl font-serif text-white/5 font-bold z-0 group-hover:text-gold/10 transition-colors">0{index + 1}</div>
                                <div className="relative z-10">
                                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-gold mb-6 group-hover:scale-110 transition-transform">
                                        {step.icon}
                                    </div>
                                    <h3 className="text-xl font-serif mb-3">{step.title}</h3>
                                    <p className="text-sm text-text-secondary leading-relaxed">{step.desc}</p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <Link to="/contact" className="inline-flex items-center text-gold uppercase tracking-widest text-sm font-bold border-b border-gold pb-2 hover:text-white hover:border-white transition-all">
                        Start Your Journey <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                </div>
            </div>
        </section>
    </div>
  );
};

export default Expertise;