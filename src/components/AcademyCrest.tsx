interface AcademyCrestProps {
  className?: string;
  variant?: 'navy' | 'gold';
}

export function AcademyCrest({ className = 'w-8 h-8', variant = 'navy' }: AcademyCrestProps) {
  const strokeColor = variant === 'gold' ? '#E5B54F' : '#0B1F3A';
  const accentColor = variant === 'gold' ? '#FFFFFF' : '#C8922A';

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 3.5L34 8.5V19.5C34 27.8 27.9 34.4 20 36.8C12.1 34.4 6 27.8 6 19.5V8.5L20 3.5Z"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M20 8.5L29.5 12V19.5C29.5 25.3 25.3 29.9 20 31.8C14.7 29.9 10.5 25.3 10.5 19.5V12L20 8.5Z"
        stroke={accentColor}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 17.5C14.5 15.8 16.9 14.8 20 14.8C23.1 14.8 25.5 15.8 25.5 17.5V23.8C25.5 23.8 22.8 22.8 20 24.4C17.2 22.8 14.5 23.8 14.5 23.8V17.5Z"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M20 15V24.4" stroke={accentColor} strokeWidth="1.25" />
    </svg>
  );
}
