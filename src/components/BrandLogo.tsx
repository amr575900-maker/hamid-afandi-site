import React from 'react';
import { Coffee } from 'lucide-react';

interface BrandLogoProps {
  logoDataUrl: string | null;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'dark' | 'light';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'w-11 h-11',
  md: 'w-14 h-14',
  lg: 'w-24 h-24',
  xl: 'w-32 h-32',
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  logoDataUrl,
  size = 'sm',
  variant = 'light',
  className = '',
}) => {
  const frameColors =
    variant === 'dark'
      ? 'bg-[#FFF5E9] border-[#B77A45] text-[#171311]'
      : 'bg-[#F8DFC5] border-[#563522]/40 text-[#171311]';

  if (logoDataUrl) {
    return (
      <div
        className={`relative rounded-full overflow-hidden border-2 shrink-0 flex items-center justify-center bg-[#FFF5E9] ${SIZE_CLASSES[size]} ${
          variant === 'dark' ? 'border-[#B77A45]' : 'border-[#563522]/50'
        } ${className}`}
      >
        <img
          src={logoDataUrl}
          alt="Hamid Afandi – حميد أفندي"
          className="w-full h-full object-contain"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  // Dignified circular frame reserved for the exact original uploaded logo
  return (
    <div
      className={`relative rounded-full border-2 shrink-0 flex flex-col items-center justify-center select-none ${frameColors} ${SIZE_CLASSES[size]} ${className}`}
      title="HAMID AFANDI – حميد أفندي"
    >
      <div className="absolute inset-1 rounded-full border border-[#563522]/25 pointer-events-none" />
      <Coffee
        className={
          size === 'sm'
            ? 'w-4 h-4 text-[#563522]'
            : size === 'md'
              ? 'w-5 h-5 text-[#563522]'
              : 'w-8 h-8 text-[#563522]'
        }
        strokeWidth={1.6}
      />
      {(size === 'lg' || size === 'xl') && (
        <span className="mt-1 text-[10px] font-bold tracking-wider uppercase text-[#171311] leading-none text-center px-2">
          HAMID AFANDI
        </span>
      )}
    </div>
  );
};
