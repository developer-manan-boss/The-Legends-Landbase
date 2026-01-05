import React from 'react';
import { Property } from '../types';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <motion.div 
      className="group relative w-full h-[520px] bg-charcoal rounded-xl overflow-hidden border border-white/5 cursor-pointer"
      whileHover={{ y: -10 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* Image Container */}
      <div className="h-[320px] w-full overflow-hidden relative">
        <img 
          src={property.imageUrl} 
          alt={property.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent opacity-60"></div>
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="bg-white/10 backdrop-blur-md text-white px-6 py-3 border border-white/20 rounded-full flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
            View Details <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-gold text-xs uppercase tracking-widest font-semibold mb-2 block">{property.type}</span>
            <h3 className="text-2xl font-serif text-white group-hover:text-gold transition-colors duration-300">{property.title}</h3>
          </div>
        </div>

        <div className="flex items-center text-text-secondary mb-6 text-sm">
          <MapPin className="w-4 h-4 text-gold mr-2" />
          {property.location}
        </div>

        <div className="pt-6 border-t border-white/10 flex justify-between items-center">
            <div>
                <p className="text-xs text-text-secondary uppercase tracking-wider mb-1">Area</p>
                <p className="text-white font-medium">{property.area}</p>
            </div>
            <div className="text-right">
                <p className="text-xs text-text-secondary uppercase tracking-wider mb-1">Range</p>
                <p className="text-gold font-serif text-lg">{property.priceRange}</p>
            </div>
        </div>
      </div>
      
      {/* Glow Effect Border */}
      <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/30 rounded-xl transition-all duration-300 pointer-events-none"></div>
    </motion.div>
  );
};

export default PropertyCard;