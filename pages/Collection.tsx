import React, { useState } from 'react';
import { Reveal } from '../components/Reveal';
import PropertyCard from '../components/PropertyCard';
import { Property, InvestmentType } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

const allProperties: Property[] = [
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
    id: '2',
    title: 'Sector 150 Estate',
    location: 'Noida, Expressway',
    priceRange: '₹12 Cr - ₹18 Cr',
    area: '1.5 Acres',
    type: InvestmentType.LAND,
    imageUrl: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=2070&auto=format&fit=crop',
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
  {
    id: '4',
    title: 'Lutyens Bungalow Zone',
    location: 'New Delhi, Central',
    priceRange: '₹450 Cr+',
    area: '3,500 sq.yds',
    type: InvestmentType.VILLA,
    // Replaced broken image with reliable luxury mansion
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-6ad4c7213aa5?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: '5',
    title: 'Jewar Airport Hub',
    location: 'Greater Noida',
    priceRange: '₹50 Cr - ₹80 Cr',
    area: '10 Acres',
    type: InvestmentType.LAND,
    imageUrl: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: '6',
    title: 'World Trade Tower',
    location: 'Noida, Sec 16',
    priceRange: '₹15 Cr - ₹25 Cr',
    area: '5,000 sq.ft.',
    type: InvestmentType.COMMERCIAL,
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop',
  },
  {
    id: '7',
    title: 'Magnolias Penthouse',
    location: 'Gurgaon, Golf Course Road',
    priceRange: '₹45 Cr - ₹60 Cr',
    area: '6,500 sq.ft.',
    type: InvestmentType.VILLA,
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: '8',
    title: 'Sohna Industrial Park',
    location: 'South Gurgaon',
    priceRange: '₹30 Cr+',
    area: '5 Acres',
    type: InvestmentType.LAND,
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: '9',
    title: 'Aerocity Retail',
    location: 'New Delhi, Aerocity',
    priceRange: '₹8 Cr - ₹12 Cr',
    area: '1,200 sq.ft.',
    type: InvestmentType.COMMERCIAL,
    imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop',
  }
];

const Collection: React.FC = () => {
  const [activeTab, setActiveTab] = useState('ALL');

  const filteredProperties = activeTab === 'ALL' 
    ? allProperties 
    : allProperties.filter(p => {
        if (activeTab === 'RESIDENTIAL') return p.type === InvestmentType.VILLA;
        if (activeTab === 'COMMERCIAL') return p.type === InvestmentType.COMMERCIAL;
        if (activeTab === 'LAND') return p.type === InvestmentType.LAND;
        return true;
      });

  return (
    <div className="bg-obsidian min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12">
        <Reveal>
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-b border-white/10 pb-8">
                <div>
                    <span className="text-gold text-xs uppercase tracking-[0.3em] mb-4 block">The Portfolio</span>
                    <h1 className="font-serif text-5xl md:text-6xl mb-4">Signature Collection</h1>
                    <p className="text-text-secondary max-w-lg">
                        A curated selection of the finest real estate opportunities available in the National Capital Region.
                    </p>
                </div>
                
                {/* Tabs */}
                <div className="flex flex-wrap gap-4">
                    {['ALL', 'RESIDENTIAL', 'COMMERCIAL', 'LAND'].map((tab) => (
                        <button 
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-2 text-xs uppercase tracking-widest border transition-all duration-300 ${
                                activeTab === tab 
                                ? 'border-gold bg-gold/10 text-gold' 
                                : 'border-white/20 text-text-secondary hover:border-white/40 hover:text-white'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>
        </Reveal>

        <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[50vh]"
        >
            <AnimatePresence mode="popLayout">
                {filteredProperties.map((prop) => (
                    <Reveal key={prop.id}>
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                        >
                            <PropertyCard property={prop} />
                        </motion.div>
                    </Reveal>
                ))}
            </AnimatePresence>
        </motion.div>
        
        <div className="mt-20 text-center border-t border-white/5 pt-12">
            <p className="text-text-secondary mb-6">Looking for something off-market?</p>
            <a href="/contact" className="text-gold border-b border-gold uppercase tracking-widest text-sm font-bold pb-1 hover:text-white hover:border-white transition-colors">
                Contact Private Client Office
            </a>
        </div>
      </div>
    </div>
  );
};

export default Collection;