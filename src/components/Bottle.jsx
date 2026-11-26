// ขวดน้ำหอมวาดด้วย SVG — รับสีของเหลวและชื่อบนฉลาก
export default function Bottle({ liquid = '#9c0f1a', label = 'Rouge Rose', className = '' }) {
  const id = label.replace(/\W/g, '');
  return (
    <svg className={className} viewBox="0 0 200 300" aria-hidden="true">
      <defs>
        <linearGradient id={`glass-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".18" stopColor="#fff" stopOpacity=".08" />
          <stop offset=".8" stopColor="#fff" stopOpacity=".05" />
          <stop offset="1" stopColor="#fff" stopOpacity=".45" />
        </linearGradient>
        <linearGradient id={`liq-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={liquid} stopOpacity=".85" />
          <stop offset="1" stopColor={liquid} />
        </linearGradient>
        <linearGradient id={`cap-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#f4ece0" />
          <stop offset=".5" stopColor="#c9b79c" />
          <stop offset="1" stopColor="#efe5d4" />
        </linearGradient>
        <linearGradient id={`gold-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#8a6a32" />
          <stop offset=".5" stopColor="#e7c983" />
          <stop offset="1" stopColor="#8a6a32" />
        </linearGradient>
      </defs>
      {/* crystal cap */}
      <path d="M70 18 L130 18 L142 52 L130 82 L70 82 L58 52 Z" fill={`url(#cap-${id})`} opacity=".9" />
      <path d="M70 18 L100 50 L130 18 M58 52 L142 52 M70 82 L100 50 L130 82" stroke="#fff" strokeOpacity=".6" fill="none" />
      {/* neck */}
      <rect x="80" y="82" width="40" height="22" fill={`url(#gold-${id})`} />
      {/* body */}
      <rect x="28" y="104" width="144" height="180" rx="10" fill={`url(#liq-${id})`} />
      <rect x="28" y="104" width="144" height="180" rx="10" fill={`url(#glass-${id})`} stroke="#fff" strokeOpacity=".5" />
      {/* label */}
      <rect x="56" y="150" width="88" height="90" fill="#f6efe4" stroke={`url(#gold-${id})`} strokeWidth="2" />
      <text x="100" y="186" textAnchor="middle" fontFamily="Cinzel, serif" fontSize="15" fill="#2a1d14">LUMIÈRE</text>
      <text x="100" y="199" textAnchor="middle" fontFamily="Cinzel, serif" fontSize="6" letterSpacing="3" fill="#7a6248">PARFUM</text>
      <text x="100" y="222" textAnchor="middle" fontFamily="Cinzel, serif" fontSize="7" fill="#2a1d14">{label.toUpperCase()}</text>
    </svg>
  );
}
