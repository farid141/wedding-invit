export function Ornament({ style }) {
  return (
    <svg viewBox="0 0 200 24" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: '160px', height: '20px', ...style }}>
      <line x1="0" y1="12" x2="70" y2="12" stroke="#B8966A" strokeWidth="0.5" />
      <circle cx="82" cy="12" r="3" fill="none" stroke="#B8966A" strokeWidth="0.5" />
      <circle cx="100" cy="12" r="5" fill="none" stroke="#B8966A" strokeWidth="0.5" />
      <circle cx="118" cy="12" r="3" fill="none" stroke="#B8966A" strokeWidth="0.5" />
      <line x1="130" y1="12" x2="200" y2="12" stroke="#B8966A" strokeWidth="0.5" />
    </svg>
  )
}

export function CornerOrnament({ style }) {
  return (
    <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: '60px', height: '60px', ...style }}>
      <path d="M2 2 L2 22" stroke="#B8966A" strokeWidth="0.5" />
      <path d="M2 2 L22 2" stroke="#B8966A" strokeWidth="0.5" />
      <path d="M2 2 L14 14" stroke="#B8966A" strokeWidth="0.5" />
      <circle cx="2" cy="2" r="2" fill="#B8966A" />
    </svg>
  )
}

export function FloralDivider({ style }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center', ...style }}>
      <Ornament />
    </div>
  )
}
