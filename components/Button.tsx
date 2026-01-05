import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className = '', ...props }) => {
  const baseStyles = "relative px-8 py-4 rounded-lg font-medium text-base transition-all duration-300 transform font-sans tracking-wide overflow-hidden group";
  
  const variants = {
    primary: "bg-gradient-gold text-white shadow-[0_4px_14px_0_rgba(212,175,55,0.39)] hover:shadow-[0_6px_20px_rgba(212,175,55,0.23)] hover:-translate-y-1 hover:scale-[1.02]",
    outline: "bg-transparent border border-gold/40 text-gold hover:border-gold hover:bg-gold/10 hover:-translate-y-1"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {variant === 'primary' && (
        <div className="absolute inset-0 h-full w-full scale-0 rounded-lg transition-all duration-300 group-hover:scale-100 group-hover:bg-white/10" />
      )}
    </button>
  );
};

export default Button;