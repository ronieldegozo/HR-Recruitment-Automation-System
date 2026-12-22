export function LoginIllustration() {
  return <div className="illustration" aria-hidden="true">
    <svg viewBox="0 0 460 300" fill="none">
      <defs>
        <linearGradient id="card" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffffff"/><stop offset="1" stopColor="#e9e8ff"/></linearGradient>
        <linearGradient id="tile" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b9aaff"/><stop offset="1" stopColor="#7252e8"/></linearGradient>
        <filter id="shadow" x="-30%" y="-40%" width="160%" height="200%"><feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#130b54" floodOpacity=".25"/></filter>
      </defs>
      <g stroke="#c8bcff" strokeOpacity=".55" strokeWidth="2" strokeDasharray="5 6"><path d="M114 102h60v50h82"/><path d="M290 135h51V80"/><path d="M290 155h63v62"/></g>
      <g filter="url(#shadow)">
        <rect x="150" y="103" width="157" height="94" rx="16" fill="url(#card)"/>
        <rect x="166" y="119" width="39" height="39" rx="11" fill="url(#tile)"/>
        <path d="m176 139 7 7 13-15" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="216" y="123" width="71" height="7" rx="3.5" fill="#51428d"/>
        <rect x="216" y="137" width="54" height="5" rx="2.5" fill="#b6aedb"/>
        <rect x="167" y="173" width="119" height="6" rx="3" fill="#d2ccef"/>
      </g>
      <g filter="url(#shadow)">
        <rect x="37" y="63" width="93" height="68" rx="13" fill="#f4f1ff"/>
        <circle cx="60" cy="87" r="11" fill="#a798f3"/><circle cx="60" cy="84" r="4" fill="#fff"/><path d="M53 93c1-7 13-7 14 0" fill="#fff"/>
        <rect x="77" y="81" width="37" height="5" rx="2.5" fill="#7565b8"/><rect x="77" y="91" width="25" height="4" rx="2" fill="#b6aedb"/>
        <rect x="50" y="110" width="63" height="5" rx="2.5" fill="#d2ccef"/>
        <rect x="324" y="40" width="85" height="64" rx="13" fill="#eeeaff"/>
        <path d="M343 85V72m13 13V61m13 24V68m13 17V55" stroke="#816bf0" strokeWidth="7" strokeLinecap="round"/>
        <rect x="330" y="194" width="91" height="61" rx="13" fill="#eeeaff"/>
        <path d="m349 222 9 9 18-21" stroke="#816bf0" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M386 218h20m-20 9h14" stroke="#b0a4e2" strokeWidth="4" strokeLinecap="round"/>
      </g>
      <g fill="#c6b9ff"><circle cx="115" cy="205" r="4"/><circle cx="300" cy="56" r="3"/><circle cx="209" cy="242" r="4"/></g>
      <path d="M90 175v12m-6-6h12M398 145v10m-5-5h10" stroke="#c6b9ff" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  </div>;
}