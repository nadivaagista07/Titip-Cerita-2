import React from 'react';
import { MascotVariant } from '../types';

interface MascotProps {
  className?: string;
  withShadow?: boolean;
}

export const TitipCeritaLogoMark: React.FC<{ className?: string }> = ({
  className = 'w-8 h-8',
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Back Periwinkle Bubble */}
    <path
      d="M8 21C8 13.82 13.82 8 21 8H38C45.18 8 51 13.82 51 21V31C51 38.18 45.18 44 38 44H22.5L13.5 51.5V42.4C10.17 40.06 8 36.22 8 31.8V21Z"
      fill="#8FA3E8"
      stroke="#172030"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    {/* Front Mint Bubble */}
    <path
      d="M23 30C23 24.48 27.48 20 33 20H47C52.52 20 57 24.48 57 30V37C57 42.52 52.52 47 47 47H45.5V54.5L38 47H33C27.48 47 23 42.52 23 37V30Z"
      fill="#CBE5D8"
      stroke="#172030"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    {/* Small Heart inside Front Bubble */}
    <path
      d="M35.2 32.3C35.2 30.6 36.6 29.4 38.1 29.4C39.1 29.4 40 29.9 40.5 30.7C41 29.9 41.9 29.4 42.9 29.4C44.4 29.4 45.8 30.6 45.8 32.3C45.8 35.3 40.5 38.4 40.5 38.4C40.5 38.4 35.2 35.3 35.2 32.3Z"
      fill="#172030"
    />
  </svg>
);

export const PurpleMascot: React.FC<MascotProps> = ({
  className = 'w-24 h-24',
  withShadow = true,
}) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {withShadow && (
      <ellipse cx="60" cy="108" rx="34" ry="5" fill="#172030" fillOpacity="0.065" />
    )}
    {/* Left & Right Bear Ears */}
    <circle cx="34" cy="28" r="13" fill="#92A6E8" />
    <circle cx="86" cy="28" r="13" fill="#92A6E8" />
    {/* Soft Inner Ear Tint */}
    <circle cx="34" cy="28" r="6" fill="#A9B9EE" fillOpacity="0.55" />
    <circle cx="86" cy="28" r="6" fill="#A9B9EE" fillOpacity="0.55" />
    {/* Main Rounded Blob Body */}
    <path
      d="M21 56C21 31 36 18 60 18C84 18 99 31 99 56C99 84 85 98 60 98C35 98 21 84 21 56Z"
      fill="#92A6E8"
    />
    {/* Subtle Top Highlight */}
    <path
      d="M42 26C47 22.5 54 21 60 21C66 21 73 22.5 78 26"
      stroke="#FFFFFF"
      strokeOpacity="0.32"
      strokeWidth="3"
      strokeLinecap="round"
    />
    {/* Eyes */}
    <ellipse cx="48" cy="50" rx="3.2" ry="4.4" fill="#1D2638" />
    <ellipse cx="72" cy="50" rx="3.2" ry="4.4" fill="#1D2638" />
    {/* Tiny Eye Sparkles */}
    <circle cx="47" cy="48.5" r="1" fill="#FFFFFF" fillOpacity="0.7" />
    <circle cx="71" cy="48.5" r="1" fill="#FFFFFF" fillOpacity="0.7" />
    {/* Cheeks */}
    <ellipse cx="38.5" cy="59" rx="6.5" ry="3.8" fill="#F8C2C1" />
    <ellipse cx="81.5" cy="59" rx="6.5" ry="3.8" fill="#F8C2C1" />
    {/* Smile */}
    <path
      d="M52.5 55.5C54.5 62.5 65.5 62.5 67.5 55.5"
      stroke="#1D2638"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    {/* Left & Right Curved Arms */}
    <path
      d="M25 65C29 73 37 77 45 77"
      stroke="#1D2638"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <path
      d="M95 65C91 73 83 77 75 77"
      stroke="#1D2638"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    {/* Legs */}
    <path
      d="M46 96V106"
      stroke="#1D2638"
      strokeWidth="3.4"
      strokeLinecap="round"
    />
    <path
      d="M74 96V106"
      stroke="#1D2638"
      strokeWidth="3.4"
      strokeLinecap="round"
    />
  </svg>
);

export const MintMascot: React.FC<MascotProps> = ({
  className = 'w-24 h-24',
  withShadow = true,
}) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {withShadow && (
      <ellipse cx="60" cy="108" rx="34" ry="5" fill="#172030" fillOpacity="0.065" />
    )}
    {/* Soft Wavy Cloud-Blob Body */}
    <path
      d="M60 18C77 18 89 27 91 41C97 46 100 54 98 63C101 74 96 86 85 93C78 97 69 98 60 98C51 98 42 97 35 93C24 86 19 74 22 63C20 54 23 46 29 41C31 27 43 18 60 18Z"
      fill="#CAE4D7"
    />
    {/* Subtle Top Highlight */}
    <path
      d="M45 25.5C49.5 23 55 21.8 60 21.8C65 21.8 70.5 23 75 25.5"
      stroke="#FFFFFF"
      strokeOpacity="0.45"
      strokeWidth="3"
      strokeLinecap="round"
    />
    {/* Eyes */}
    <ellipse cx="48" cy="52" rx="3.1" ry="4.3" fill="#1D2638" />
    <ellipse cx="72" cy="52" rx="3.1" ry="4.3" fill="#1D2638" />
    {/* Tiny Eye Sparkles */}
    <circle cx="47" cy="50.5" r="1" fill="#FFFFFF" fillOpacity="0.7" />
    <circle cx="71" cy="50.5" r="1" fill="#FFFFFF" fillOpacity="0.7" />
    {/* Cheeks */}
    <ellipse cx="38.5" cy="61" rx="6.5" ry="3.8" fill="#F8C2C1" />
    <ellipse cx="81.5" cy="61" rx="6.5" ry="3.8" fill="#F8C2C1" />
    {/* Smile */}
    <path
      d="M52.5 57.5C54.5 64.5 65.5 64.5 67.5 57.5"
      stroke="#1D2638"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    {/* Left & Right Curved Arms */}
    <path
      d="M27 66C31 74 39 78 46 78"
      stroke="#1D2638"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <path
      d="M93 66C89 74 81 78 74 78"
      stroke="#1D2638"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    {/* Legs */}
    <path
      d="M47 96V106"
      stroke="#1D2638"
      strokeWidth="3.4"
      strokeLinecap="round"
    />
    <path
      d="M73 96V106"
      stroke="#1D2638"
      strokeWidth="3.4"
      strokeLinecap="round"
    />
  </svg>
);

export const MascotAvatar: React.FC<{
  variant: MascotVariant;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}> = ({ variant, size = 'md' }) => {
  const containerSizes = {
    sm: 'w-9 h-9',
    md: 'w-14 h-14',
    lg: 'w-20 h-20',
    xl: 'w-24 h-24',
  };
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-11 h-11',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20',
  };
  const bg = variant === 'purple' ? 'bg-[#EDF1FB]' : 'bg-[#EAF5EF]';

  return (
    <div
      className={`${containerSizes[size]} ${bg} rounded-full flex items-center justify-center shrink-0 overflow-hidden ring-1 ring-[#172030]/[0.04]`}
    >
      {variant === 'purple' ? (
        <PurpleMascot className={iconSizes[size]} withShadow={false} />
      ) : (
        <MintMascot className={iconSizes[size]} withShadow={false} />
      )}
    </div>
  );
};

export const TestimonialAvatar: React.FC<{
  variant: 'jasten' | 'rani';
}> = ({ variant }) => {
  if (variant === 'jasten') {
    return (
      <svg viewBox="0 0 40 40" className="w-9 h-9 rounded-full shrink-0" aria-hidden="true">
        <rect width="40" height="40" rx="20" fill="#E3EAF8" />
        {/* Hair */}
        <path d="M11 19C11 12 15 9 20 9C25 9 29 12 29 19V22H11V19Z" fill="#283244" />
        {/* Face */}
        <circle cx="20" cy="19.5" r="6.5" fill="#F2D0BA" />
        {/* Bangs */}
        <path d="M13.5 16.5C15.5 13 24.5 13 26.5 16.5C24 15 16 15 13.5 16.5Z" fill="#283244" />
        {/* Hoodie */}
        <path d="M8 38C9 31 13.5 27.5 20 27.5C26.5 27.5 31 31 32 38H8Z" fill="#8FA3E8" />
        {/* Smile & Eyes */}
        <circle cx="17.8" cy="19.3" r="0.9" fill="#172030" />
        <circle cx="22.2" cy="19.3" r="0.9" fill="#172030" />
        <path d="M18.2 22C19.2 23 20.8 23 21.8 22" stroke="#172030" strokeWidth="1.1" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" className="w-9 h-9 rounded-full shrink-0" aria-hidden="true">
      <rect width="40" height="40" rx="20" fill="#F2E4E1" />
      {/* Long Hair */}
      <path d="M10 21C10 12 14 8.5 20 8.5C26 8.5 30 12 30 21V31H10V21Z" fill="#3A2D2C" />
      {/* Face */}
      <circle cx="20" cy="19.5" r="6.3" fill="#F5D7C4" />
      {/* Top Hair Part */}
      <path d="M13.5 17C15.5 12.5 24.5 12.5 26.5 17C23.5 14.5 16.5 14.5 13.5 17Z" fill="#3A2D2C" />
      {/* Sweater */}
      <path d="M8 38C9 31 13.5 27.5 20 27.5C26.5 27.5 31 31 32 38H8Z" fill="#B9DAC9" />
      {/* Smile & Eyes */}
      <circle cx="17.8" cy="19.5" r="0.9" fill="#172030" />
      <circle cx="22.2" cy="19.5" r="0.9" fill="#172030" />
      <path d="M18.2 22C19.2 23 20.8 23 21.8 22" stroke="#172030" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
};

export const GoogleLogo: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
);

export const QRCodeGraphic: React.FC<{ className?: string }> = ({ className = 'w-48 h-48' }) => (
  <svg viewBox="0 0 180 180" fill="none" className={className} aria-label="Kode QRIS TitipCerita">
    <rect width="180" height="180" rx="14" fill="#FFFFFF" />
    {/* Top-Left Finder */}
    <rect x="14" y="14" width="42" height="42" rx="4" stroke="#1E2738" strokeWidth="6" />
    <rect x="25" y="25" width="20" height="20" rx="2" fill="#1E2738" />
    {/* Top-Right Finder */}
    <rect x="124" y="14" width="42" height="42" rx="4" stroke="#1E2738" strokeWidth="6" />
    <rect x="135" y="25" width="20" height="20" rx="2" fill="#1E2738" />
    {/* Bottom-Left Finder */}
    <rect x="14" y="124" width="42" height="42" rx="4" stroke="#1E2738" strokeWidth="6" />
    <rect x="25" y="135" width="20" height="20" rx="2" fill="#1E2738" />
    {/* Geometric Matrix Modules */}
    <path
      d="M68 14H82V22H68V14ZM94 14H112V22H94V14ZM68 30H76V46H68V30ZM84 26H98V36H84V26ZM104 34H114V48H104V34ZM74 48H94V56H74V48ZM14 68H26V76H14V68ZM36 66H52V78H36V66ZM14 86H34V96H14V86ZM42 84H56V102H42V84ZM14 106H28V114H14V106ZM70 68H110V108H70V68ZM78 76V100H102V76H78ZM85 83H95V93H85V83ZM122 68H136V82H122V68ZM144 68H166V78H144V68ZM126 90H148V100H126V90ZM154 84H166V108H154V84ZM120 110H138V122H120V110ZM70 120H88V132H70V120ZM96 118H112V130H96V118ZM70 140H82V166H70V140ZM90 138H112V150H90V138ZM122 132H144V146H122V132ZM150 126H166V142H150V126ZM92 156H118V166H92V156ZM128 154H144V166H128V154ZM152 150H166V166H152V150Z"
      fill="#1E2738"
    />
  </svg>
);

export const VerifiedBadge: React.FC<{ variant?: 'blue' | 'outline' | 'check' }> = ({
  variant = 'outline',
}) => {
  if (variant === 'blue') {
    return (
      <svg viewBox="0 0 20 20" className="w-4 h-4 text-[#4A89F3] shrink-0" fill="none">
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M6.8 10.2L9 12.4L13.4 7.8"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (variant === 'check') {
    return (
      <svg viewBox="0 0 18 18" className="w-4 h-4 text-[#172030] shrink-0" fill="none">
        <path
          d="M4 9.5L7.3 12.8L14 5.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" className="w-4 h-4 text-[#172030] shrink-0" fill="none">
      <path
        d="M10 2L12.1 3.7L14.8 3.5L15.7 6.1L18 7.6L17.3 10.2L18 12.8L15.7 14.3L14.8 16.9L12.1 16.7L10 18.4L7.9 16.7L5.2 16.9L4.3 14.3L2 12.8L2.7 10.2L2 7.6L4.3 6.1L5.2 3.5L7.9 3.7L10 2Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M7.2 10.2L9.1 12.1L13 8.1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
