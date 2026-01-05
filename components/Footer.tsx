import React from 'react';
import { Linkedin, Instagram, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-midnight border-t border-white/5 pt-24 pb-12 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent"></div>
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <h2 className="font-serif text-2xl tracking-widest text-white font-bold mb-6 uppercase">
              The Legends <span className="text-gold">Land Base</span>
            </h2>
            <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
              Curating legacy properties for the world's most discerning investors. Beyond land—we deal in heritage.
            </p>
          </div>

          <div className="col-span-1">
            <h4 className="text-gold text-xs uppercase tracking-widest font-semibold mb-6">Collection</h4>
            <ul className="space-y-4">
              {['Signature Villas', 'Commercial Empires', 'Coastal Estates', 'Highland Retreats'].map(item => (
                <li key={item}>
                  <Link to="/collection" className="text-text-secondary hover:text-white transition-colors text-sm">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1">
             <h4 className="text-gold text-xs uppercase tracking-widest font-semibold mb-6">Company</h4>
            <ul className="space-y-4">
              {['Our Philosophy', 'The Founders', 'Investor Relations', 'Private Client Services'].map(item => (
                <li key={item}>
                  <Link to="/legacy" className="text-text-secondary hover:text-white transition-colors text-sm">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1">
             <h4 className="text-gold text-xs uppercase tracking-widest font-semibold mb-6">Connect</h4>
             <div className="flex space-x-6 mb-8">
                <a href="#" className="text-text-secondary hover:text-gold transition-colors"><Linkedin size={20} /></a>
                <a href="#" className="text-text-secondary hover:text-gold transition-colors"><Instagram size={20} /></a>
                <a href="#" className="text-text-secondary hover:text-gold transition-colors"><Twitter size={20} /></a>
             </div>
             <p className="text-text-secondary text-sm mb-2">+91 836 887 0701</p>
             <p className="text-text-secondary text-sm">legendslandbase@gmail.com</p>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-text-secondary">
          <p>© 2025 THE LEGENDS LAND BASE. All rights reserved.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;