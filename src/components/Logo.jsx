const Logo = ({ size = 40, showText = true }) => {
  return (
    <div className="logo-container" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="logo-svg"
      >
        <defs>
          <linearGradient id="riceBarGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ff8c5a" />
            <stop offset="50%" stopColor="#ff6b35" />
            <stop offset="100%" stopColor="#e55a2b" />
          </linearGradient>
        </defs>
        
        {/* Puffed Rice Bar - Orange Color */}
        <g transform="translate(15, 25)">
          {/* Main rectangular bar */}
          <rect x="10" y="15" width="50" height="25" rx="3" ry="3" fill="url(#riceBarGradient)" stroke="#e55a2b" strokeWidth="1.5" />
          
          {/* Top layer with visible rice grains */}
          <rect x="11" y="16" width="48" height="23" rx="2" ry="2" fill="#ffb896" opacity="0.4" />
          
          {/* Individual puffed rice grains - scattered pattern */}
          <circle cx="18" cy="22" r="2" fill="#fff" opacity="0.9" />
          <circle cx="25" cy="20" r="1.8" fill="#fff" opacity="0.85" />
          <circle cx="32" cy="23" r="2" fill="#fff" opacity="0.9" />
          <circle cx="38" cy="21" r="1.8" fill="#fff" opacity="0.85" />
          <circle cx="45" cy="24" r="2" fill="#fff" opacity="0.9" />
          <circle cx="52" cy="22" r="1.8" fill="#fff" opacity="0.85" />
          
          {/* Second row of rice grains */}
          <circle cx="16" cy="28" r="1.8" fill="#fff" opacity="0.8" />
          <circle cx="22" cy="30" r="2" fill="#fff" opacity="0.9" />
          <circle cx="28" cy="28" r="1.8" fill="#fff" opacity="0.8" />
          <circle cx="35" cy="31" r="2" fill="#fff" opacity="0.9" />
          <circle cx="42" cy="29" r="1.8" fill="#fff" opacity="0.8" />
          <circle cx="48" cy="32" r="2" fill="#fff" opacity="0.9" />
          <circle cx="55" cy="30" r="1.8" fill="#fff" opacity="0.8" />
          
          {/* Third row */}
          <circle cx="20" cy="35" r="1.8" fill="#fff" opacity="0.75" />
          <circle cx="27" cy="37" r="2" fill="#fff" opacity="0.85" />
          <circle cx="34" cy="35" r="1.8" fill="#fff" opacity="0.75" />
          <circle cx="41" cy="38" r="2" fill="#fff" opacity="0.85" />
          <circle cx="48" cy="36" r="1.8" fill="#fff" opacity="0.75" />
          
          {/* Orange coating highlights */}
          <ellipse cx="35" cy="26" rx="20" ry="8" fill="#ff8c5a" opacity="0.3" />
        </g>
        
        {/* Second bar stacked behind - showing depth */}
        <g transform="translate(20, 30)" opacity="0.7">
          <rect x="10" y="15" width="40" height="20" rx="3" ry="3" fill="url(#riceBarGradient)" stroke="#e55a2b" strokeWidth="1" />
          <circle cx="18" cy="22" r="1.5" fill="#fff" opacity="0.7" />
          <circle cx="25" cy="25" r="1.5" fill="#fff" opacity="0.7" />
          <circle cx="32" cy="23" r="1.5" fill="#fff" opacity="0.7" />
          <circle cx="38" cy="26" r="1.5" fill="#fff" opacity="0.7" />
          <circle cx="45" cy="24" r="1.5" fill="#fff" opacity="0.7" />
        </g>
      </svg>
      {showText && (
        <span className="logo-text" style={{ 
          fontSize: `${size * 0.85}px`, 
          fontWeight: '700', 
          letterSpacing: '4px',
          fontFamily: 'Poppins, sans-serif',
          textTransform: 'uppercase',
          color: '#ff6b35',
          lineHeight: '1.2',
          fontStyle: 'normal',
          textShadow: '2px 2px 6px rgba(255, 107, 53, 0.4), 0 0 20px rgba(255, 107, 53, 0.2)',
          position: 'relative'
        }}>
          Desi Crunch
        </span>
      )}
    </div>
  )
}

export default Logo

