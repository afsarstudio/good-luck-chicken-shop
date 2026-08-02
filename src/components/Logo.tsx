import React, { useState } from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'gold' | 'full-color';
  showSubtext?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  variant = 'full-color',
  showSubtext = true,
  size = 'md'
}) => {
  const [imgError, setImgError] = useState(false);

  const sizeMap = {
    sm: { icon: 'h-8 w-8', text: 'text-lg', sub: 'text-[9px]' },
    md: { icon: 'h-10 w-10', text: 'text-xl', sub: 'text-[10px]' },
    lg: { icon: 'h-12 w-12', text: 'text-2xl', sub: 'text-[11px]' },
    xl: { icon: 'h-16 w-16', text: 'text-3xl', sub: 'text-[12px]' }
  };

  const currentSize = sizeMap[size];

  const primaryColor = variant === 'dark' ? '#111111' : variant === 'light' ? '#FFFFFF' : '#C62828';
  const secondaryColor = variant === 'gold' ? '#D4AF37' : variant === 'light' ? '#FFFFFF' : '#111111';

  // Direct high-res Google Drive thumbnail/download links
  const logoImgUrl = 'https://lh3.googleusercontent.com/d/1T01h1_VGNly1-70xgqandDfjzNE0Ukwe';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Logo Icon / Image */}
      <div className={`relative flex items-center justify-center ${currentSize.icon} shrink-0 overflow-hidden rounded-full bg-[#111111] p-0.5 border border-[#C62828]/50 shadow-md`}>
        {!imgError ? (
          <img
            src={logoImgUrl}
            alt="GOOD LUCK CHICKEN SHOP Logo"
            className="w-full h-full object-cover rounded-full"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
          />
        ) : (
          /* SVG Fallback */
          <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full drop-shadow-md"
          >
            <circle cx="50" cy="50" r="46" stroke={primaryColor} strokeWidth="3" className="opacity-90" />
            <path
              d="M48 22 C52 16, 58 18, 56 25 C62 20, 68 24, 63 30 C70 27, 73 34, 66 38 L48 38 Z"
              fill={primaryColor}
            />
            <path
              d="M36 68 C36 48, 48 35, 62 35 C64 35, 66 36, 68 37 L78 40 L68 47 C66 52, 60 56, 56 60 C50 66, 44 72, 36 72 Z"
              fill={variant === 'light' ? '#FFFFFF' : primaryColor}
            />
            <path d="M68 38 L82 43 L68 47 Z" fill="#F59E0B" />
            <circle cx="56" cy="42" r="3" fill={variant === 'light' ? '#111111' : '#FFFFFF'} />
          </svg>
        )}
      </div>

      {/* Typography */}
      <div className="flex flex-col justify-center">
        <div className={`font-black tracking-wider uppercase leading-none font-['Poppins'] ${currentSize.text}`} style={{ color: secondaryColor }}>
          GOOD LUCK
        </div>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className={`font-extrabold tracking-[0.25em] uppercase text-[#C62828] ${currentSize.sub}`}>
            CHICKEN SHOP
          </span>
          {showSubtext && (
            <span className="text-[9px] font-bold px-1.5 py-0.2 bg-[#C62828] text-white rounded-full tracking-normal">
              EST. 2015
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

