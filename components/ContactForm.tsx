import React, { useState } from 'react';
import Button from './Button';
import { InvestmentType } from '../types';
import { CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ContactForm: React.FC = () => {
  const [focused, setFocused] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    interest: '',
    budget: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = encodeURIComponent("Inquiry: The Legends Land Base - Legacy Collection");
    const body = encodeURIComponent(
      `Dear Legends Land Base Team,\n\n` +
      `I am interested in discussing a potential investment.\n\n` +
      `--- CLIENT DETAILS ---\n` +
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Mobile: ${formData.mobile}\n` +
      `Investment Interest: ${formData.interest}\n` +
      `Estimated Budget: ${formData.budget}\n\n` +
      `--- VISION ---\n` +
      `${formData.message}\n\n` +
      `Looking forward to your response.\n`
    );
    
    // Open the default mail client with the specified email
    window.location.href = `mailto:mananbansal17dec2008@gmail.com?subject=${subject}&body=${body}`;
    
    // Show success animation
    setIsSubmitted(true);
  };

  const inputClasses = (name: string) => `
    w-full bg-transparent border-b ${focused === name ? 'border-gold' : 'border-white/20'} 
    py-4 text-white placeholder-transparent focus:outline-none transition-colors duration-300
    peer
  `;

  const labelClasses = (name: string, value: string) => `
    absolute left-0 transition-all duration-300 pointer-events-none
    ${focused === name || value 
      ? '-top-4 text-xs text-gold' 
      : 'top-4 text-text-secondary'}
  `;

  if (isSubmitted) {
    return (
      <AnimatePresence>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="flex flex-col items-center justify-center text-center py-16 px-4"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
            className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mb-6"
          >
            <CheckCircle className="w-10 h-10 text-gold" />
          </motion.div>
          <h3 className="font-serif text-3xl text-white mb-4">Inquiry Received</h3>
          <p className="text-text-secondary max-w-md mx-auto mb-8 text-lg">
            We will catch up with you within next 24h !
          </p>
          <Button onClick={() => setIsSubmitted(false)} variant="outline">Submit Another Request</Button>
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <form className="space-y-8 w-full max-w-2xl mx-auto" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="relative">
          <input 
            type="text" 
            id="name" 
            value={formData.name}
            onChange={handleChange}
            className={inputClasses('name')} 
            placeholder="Full Name"
            required
            onFocus={() => setFocused('name')}
            onBlur={() => setFocused(null)}
          />
          <label htmlFor="name" className={labelClasses('name', formData.name)}>Full Name</label>
        </div>
        
        <div className="relative">
          <input 
            type="email" 
            id="email" 
            value={formData.email}
            onChange={handleChange}
            className={inputClasses('email')} 
            placeholder="Email Address"
            required
            onFocus={() => setFocused('email')}
            onBlur={() => setFocused(null)}
          />
          <label htmlFor="email" className={labelClasses('email', formData.email)}>Email Address</label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="relative">
          <input 
            type="tel" 
            id="mobile" 
            value={formData.mobile}
            onChange={handleChange}
            className={inputClasses('mobile')} 
            placeholder="Mobile Number"
            required
            onFocus={() => setFocused('mobile')}
            onBlur={() => setFocused(null)}
          />
          <label htmlFor="mobile" className={labelClasses('mobile', formData.mobile)}>Mobile Number</label>
        </div>

        <div className="relative">
            <select 
                id="budget"
                value={formData.budget}
                onChange={handleChange}
                className={`${inputClasses('budget')} text-white appearance-none cursor-pointer`}
                onFocus={() => setFocused('budget')}
                onBlur={() => setFocused(null)}
                required
            >
                <option value="" disabled hidden></option>
                <option value="1-5cr" className="bg-charcoal text-white">₹1 Cr - ₹5 Cr</option>
                <option value="5-20cr" className="bg-charcoal text-white">₹5 Cr - ₹20 Cr</option>
                <option value="20cr+" className="bg-charcoal text-white">₹20 Cr+</option>
            </select>
            <label htmlFor="budget" className={labelClasses('budget', formData.budget)}>Estimated Budget</label>
        </div>
      </div>

      <div className="relative">
          <select 
              id="interest"
              value={formData.interest}
              onChange={handleChange}
              className={`${inputClasses('interest')} text-white appearance-none cursor-pointer`}
              onFocus={() => setFocused('interest')}
              onBlur={() => setFocused(null)}
              required
          >
              <option value="" disabled hidden></option>
              {Object.values(InvestmentType).map(type => (
                  <option key={type} value={type} className="bg-charcoal text-white">{type}</option>
              ))}
          </select>
          <label htmlFor="interest" className={labelClasses('interest', formData.interest)}>Investment Interest</label>
      </div>

      <div className="relative pt-4">
        <textarea 
          id="message" 
          value={formData.message}
          onChange={handleChange}
          rows={4}
          className={inputClasses('message')} 
          placeholder="Message"
          onFocus={() => setFocused('message')}
          onBlur={() => setFocused(null)}
        />
        <label htmlFor="message" className={labelClasses('message', formData.message)}>Your Vision (Optional)</label>
      </div>

      <div className="pt-8 text-center">
        <Button type="submit" className="w-full md:w-auto min-w-[200px]">Begin the Conversation</Button>
      </div>
    </form>
  );
};

export default ContactForm;