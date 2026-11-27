interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
}

const sizes = {
  sm: { outer: 'h-8 w-8', svg: 20 },
  md: { outer: 'h-11 w-11', svg: 26 },
  lg: { outer: 'h-16 w-16', svg: 38 },
};

export function Logo({ size = 'md' }: LogoProps) {
  const { outer, svg } = sizes[size];

  return (
    <div
      className={`${outer} shrink-0 rounded-2xl bg-gradient-to-br from-sky-400 via-sky-500 to-blue-600 shadow-md flex items-center justify-center`}
      aria-hidden="true"
    >
      <svg
        width={svg}
        height={svg}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Chat bubble */}
        <rect x="4" y="4" width="28" height="20" rx="6" fill="white" fillOpacity="0.95" />
        <path d="M10 30 L14 24 H10" fill="white" fillOpacity="0.95" />

        {/* Three dots (typing / AI) */}
        <circle cx="13" cy="14" r="2.2" fill="#0ea5e9" />
        <circle cx="18" cy="14" r="2.2" fill="#0ea5e9" />
        <circle cx="23" cy="14" r="2.2" fill="#0ea5e9" />
      </svg>
    </div>
  );
}
