interface TorchLogoProps {
  size?: number;
  className?: string;
}

export function TorchLogo({ size = 28, className = '' }: TorchLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill="#111827" stroke="rgba(223,255,0,0.3)" />
      <path
        d="M9 24L16 17L17 13L19.5 10.5L25.5 16.5L23 19L19 20L12 27L9 24Z"
        stroke="#DFFF00"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M13 22L15 20" stroke="#DFFF00" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M22.5 8.5L24.5 6M26 11.5L29 10M27 15.5L30 16"
        stroke="#00BFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
