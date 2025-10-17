import React from 'react';

const PaidSeal: React.FC = () => {
  const sealColor = "#d32f2f"; // A classic red color

  return (
    <div className="w-40 h-40 pointer-events-none" aria-label="Paid Seal">
      <svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink">
        <defs>
          {/* Path for the top curved text */}
          <path
            id="curved-text-path-top"
            d="M 25, 75 a 50,50 0 1,1 100,0"
            fill="none"
          />
          {/* Path for the bottom curved text */}
           <path
            id="curved-text-path-bottom"
            d="M 125, 75 a 50,50 0 1,1 -100,0"
            fill="none"
          />
        </defs>

        {/* Outer circle */}
        <circle cx="75" cy="75" r="70" stroke={sealColor} strokeWidth="2" fill="none" />
        {/* Inner dashed circle */}
        <circle cx="75" cy="75" r="65" stroke={sealColor} strokeWidth="1" fill="none" strokeDasharray="5,5" />

        {/* Central PAID text */}
        <text
          x="50%"
          y="50%"
          dy=".3em" // vertical alignment
          textAnchor="middle"
          fill={sealColor}
          fontSize="36"
          fontWeight="bold"
          fontFamily="Arial, sans-serif"
        >
          PAID
        </text>

        {/* Top curved text */}
        <text fill={sealColor} fontSize="10" fontWeight="400" letterSpacing="1">
          <textPath xlinkHref="#curved-text-path-top" startOffset="50%" textAnchor="middle">
            RAJSHAHI UNIVERSITY OF
          </textPath>
        </text>

        {/* Bottom curved text */}
        <text fill={sealColor} fontSize="10" fontWeight="400" letterSpacing="0.8">
            <textPath xlinkHref="#curved-text-path-bottom" startOffset="50%" textAnchor="middle">
                ENGINEERING & TECHNOLOGY
            </textPath>
        </text>
      </svg>
    </div>
  );
};

export default PaidSeal;
