import React from 'react';

export function Logo({ className = '', width = 120, height = 48 }: { className?: string, width?: number, height?: number }) {
  return (
    <svg 
      viewBox="0 0 500 200" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width}
      height={height}
    >
      {/* Transparent background */}
      <rect width="500" height="200" fill="transparent" />
      
      {/* Blue square with IA */}
      <rect x="100" y="70" width="60" height="60" rx="5" fill="#14b8e4" />
      <text x="130" y="105" fontFamily="Arial, sans-serif" fontSize="34" fontWeight="bold" fill="#0b1121" textAnchor="middle">IA</text>
      
      {/* MarketingHub text */}
      <text x="170" y="115" fontFamily="Arial, sans-serif" fontSize="42" fontWeight="400" fill="white">MarketingHub</text>
    </svg>
  );
}

export function LogoIcon({ className = '', size = 40 }: { className?: string, size?: number }) {
  return (
    <svg 
      viewBox="0 0 60 60" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={size}
      height={size}
    >
      {/* Blue square with IA */}
      <rect width="60" height="60" rx="5" fill="#14b8e4" />
      <text x="10" y="42" fontFamily="Arial, sans-serif" fontSize="30" fontWeight="bold" fill="#0b1121">IA</text>
    </svg>
  );
}
