/* Reusable SVG doodle elements for sprinkling across sections */
export function DoodleStar({ className = '', size = 24, color = '#38BDF8' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 2L14.5 8.5L21 9.5L16.5 14L17.5 21L12 17.5L6.5 21L7.5 14L3 9.5L9.5 8.5L12 2Z" 
        fill={color} opacity="0.7"/>
    </svg>
  );
}

export function DoodleCircle({ className = '', size = 20, color = '#FF5A5F' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="3" opacity="0.5" strokeDasharray="4 4" />
    </svg>
  );
}

export function DoodleSquiggle({ className = '', width = 40, color = '#F59E0B' }) {
  return (
    <svg width={width} height="12" viewBox="0 0 40 12" fill="none" className={className}>
      <path d="M2 6C6 1 10 11 14 6C18 1 22 11 26 6C30 1 34 11 38 6" 
        stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/>
    </svg>
  );
}
