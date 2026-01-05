import React from 'react';
import { Reveal } from '../components/Reveal';
import Button from '../components/Button';
import { MapPin, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const Locations: React.FC = () => {
  return (
    <div className="bg-obsidian min-h-screen pt-32 pb-24">
       <div className="container mx-auto px-6 md:px-12">
            <Reveal>
                <div className="text-center mb-24 max-w-3xl mx-auto">
                    <span className="text-gold text-xs uppercase tracking-[0.3em] mb-4 block">Our Territories</span>
                    <h1 className="font-serif text-5xl md:text-7xl mb-6">Strategic Strongholds</h1>
                    <p className="text-text-secondary text-lg">
                        We don't just sell anywhere. We focus on high-growth corridors where infrastructure meets ambition.
                    </p>
                </div>
            </Reveal>

            <div className="space-y-32">
                {/* Gurgaon */}
                <div className="flex flex-col md:flex-row items-center gap-12 group">
                     <div className="w-full md:w-3/5 overflow-hidden rounded-lg relative shadow-2xl">
                        <Reveal>
                            {/* Replaced broken image with reliable skyline */}
                            <img src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2070&auto=format&fit=crop" alt="Gurgaon Skyline" className="w-full h-[600px] object-cover transition-transform duration-1000 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-transparent to-transparent opacity-60"></div>
                            <div className="absolute bottom-10 left-10">
                                <h3 className="text-4xl font-serif text-white mb-2">Gurgaon</h3>
                                <div className="flex gap-4 text-xs text-gold uppercase tracking-widest">
                                    <span>Golf Course Road</span>
                                    <span>•</span>
                                    <span>Cyber City</span>
                                    <span>•</span>
                                    <span>Sohna Road</span>
                                </div>
                            </div>
                        </Reveal>
                     </div>
                     <div className="w-full md:w-2/5">
                        <Reveal delay={0.2}>
                            <p className="text-gold text-sm uppercase tracking-widest mb-6 font-bold flex items-center gap-2">
                                <Star className="w-4 h-4 fill-gold" /> The Millennium City
                            </p>
                            <h2 className="text-3xl font-serif mb-6 text-white">India's Corporate Engine</h2>
                            <p className="text-text-secondary mb-8 leading-relaxed text-lg font-light">
                                Gurgaon is not just a city; it is a statement. Home to over 250 Fortune 500 companies, it commands the highest rental yields and capital appreciation in North India. Our inventory here focuses on Golf Course Road (the 'Platinum Mile') and the upcoming Southern Peripheral Road.
                            </p>
                            
                            <div className="grid grid-cols-2 gap-6 mb-8">
                                <div className="border-l border-gold/30 pl-4">
                                    <p className="text-2xl text-white font-serif">8%</p>
                                    <p className="text-xs text-text-secondary uppercase">Rental Yields</p>
                                </div>
                                <div className="border-l border-gold/30 pl-4">
                                    <p className="text-2xl text-white font-serif">15%</p>
                                    <p className="text-xs text-text-secondary uppercase">YoY Appreciation</p>
                                </div>
                            </div>

                            <Link to="/collection">
                                <Button variant="outline">View Gurgaon Assets</Button>
                            </Link>
                        </Reveal>
                     </div>
                </div>

                {/* Noida */}
                <div className="flex flex-col md:flex-row-reverse items-center gap-12 group">
                     <div className="w-full md:w-3/5 overflow-hidden rounded-lg relative shadow-2xl">
                        <Reveal>
                            <img src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=2070&auto=format&fit=crop" alt="Noida Expressway" className="w-full h-[600px] object-cover transition-transform duration-1000 group-hover:scale-105" />
                             <div className="absolute inset-0 bg-gradient-to-l from-obsidian via-transparent to-transparent opacity-60"></div>
                             <div className="absolute bottom-10 right-10 text-right">
                                <h3 className="text-4xl font-serif text-white mb-2">Noida</h3>
                                <div className="flex gap-4 text-xs text-gold uppercase tracking-widest justify-end">
                                    <span>Expressway</span>
                                    <span>•</span>
                                    <span>Sector 150</span>
                                    <span>•</span>
                                    <span>Greater Noida</span>
                                </div>
                            </div>
                        </Reveal>
                     </div>
                     <div className="w-full md:w-2/5 text-right md:text-left">
                         <Reveal delay={0.2}>
                            <div className="flex flex-col md:items-end md:text-right">
                                <p className="text-gold text-sm uppercase tracking-widest mb-6 font-bold flex items-center gap-2 md:flex-row-reverse">
                                    <Star className="w-4 h-4 fill-gold" /> The Future Hub
                                </p>
                                <h2 className="text-3xl font-serif mb-6 text-white">The Green Metropolis</h2>
                                <p className="text-text-secondary mb-8 leading-relaxed text-lg font-light">
                                    With the upcoming Jewar International Airport, Noida is poised for an explosive decade of growth. It offers superior infrastructure, lower density living, and massive potential for land banking.
                                </p>
                                
                                <div className="grid grid-cols-2 gap-6 mb-8 w-full md:w-auto">
                                    <div className="border-r border-gold/30 pr-4">
                                        <p className="text-2xl text-white font-serif">2X</p>
                                        <p className="text-xs text-text-secondary uppercase">Airport Impact</p>
                                    </div>
                                    <div className="border-r md:border-r-0 border-gold/30 pr-4">
                                        <p className="text-2xl text-white font-serif">40%</p>
                                        <p className="text-xs text-text-secondary uppercase">Green Cover</p>
                                    </div>
                                </div>

                                <Link to="/collection">
                                    <Button variant="outline">View Noida Assets</Button>
                                </Link>
                            </div>
                         </Reveal>
                     </div>
                </div>
            </div>

            {/* Emerging Corridors */}
            <div className="mt-32 border-t border-white/5 pt-20">
                <Reveal>
                    <div className="flex flex-col md:flex-row justify-between items-center mb-12">
                         <h2 className="font-serif text-4xl">Emerging Corridors</h2>
                         <p className="text-text-secondary">Where the smart money is moving next.</p>
                    </div>
                </Reveal>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { name: 'Sohna Road', desc: 'The new link to Mumbai Expressway.' },
                        { name: 'Jewar Airport', desc: 'Asia\'s largest airport ecosystem.' },
                        { name: 'Dwarka Expressway', desc: 'The diplomat\'s corridor connecting Delhi.' }
                    ].map((loc, i) => (
                        <Reveal key={i} delay={i * 0.1}>
                            <div className="bg-charcoal p-8 border border-white/5 hover:border-gold/30 transition-colors group">
                                <MapPin className="w-8 h-8 text-gold mb-4" />
                                <h3 className="text-xl font-serif mb-2 text-white group-hover:text-gold transition-colors">{loc.name}</h3>
                                <p className="text-sm text-text-secondary">{loc.desc}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
       </div>
    </div>
  );
};

export default Locations;