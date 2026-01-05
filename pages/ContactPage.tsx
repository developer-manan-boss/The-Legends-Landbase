import React from 'react';
import ContactForm from '../components/ContactForm';
import { Reveal } from '../components/Reveal';

const ContactPage: React.FC = () => {
  return (
    <div className="bg-obsidian min-h-screen pt-32 pb-24 relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>
        <div className="container mx-auto px-6 md:px-12 relative z-10">
            <Reveal>
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <span className="text-gold text-xs uppercase tracking-[0.3em] mb-4 block">By Invitation</span>
                    <h1 className="font-serif text-4xl md:text-5xl mb-6">Begin Your Legacy</h1>
                    <p className="text-text-secondary">
                        Our Private Client Office reviews every inquiry personally. 
                        Tell us about your vision, and we will find the territory to match it.
                    </p>
                </div>
            </Reveal>

            <Reveal delay={0.2}>
                <div className="bg-charcoal/50 p-8 md:p-12 rounded-2xl border border-white/5 max-w-3xl mx-auto backdrop-blur-sm">
                    <ContactForm />
                </div>
            </Reveal>

            <div className="mt-20 text-center text-text-secondary text-sm">
                <p>Direct Line: +91 836 887 0701</p>
                <p>Email: legendslandbase@gmail.com</p>
                <p className="mt-4 text-xs opacity-50">Gurgaon • Noida • New Delhi</p>
            </div>
        </div>
    </div>
  );
};

export default ContactPage;