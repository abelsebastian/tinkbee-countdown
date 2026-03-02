interface BeeIconProps {
  className?: string;
}

export const BeeIcon = ({ className }: BeeIconProps) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Bee body */}
      <ellipse cx="12" cy="14" rx="5" ry="6" fill="currentColor" />
      
      {/* Bee stripes */}
      <rect x="7.5" y="11" width="9" height="1.5" rx="0.5" fill="#000000" opacity="0.3" />
      <rect x="7.5" y="14" width="9" height="1.5" rx="0.5" fill="#000000" opacity="0.3" />
      <rect x="7.5" y="17" width="9" height="1.5" rx="0.5" fill="#000000" opacity="0.3" />
      
      {/* Bee head */}
      <circle cx="12" cy="8" r="3" fill="currentColor" />
      
      {/* Antennae */}
      <path
        d="M10.5 6.5 L9 4 M13.5 6.5 L15 4"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      
      {/* Wings - left */}
      <ellipse
        cx="8"
        cy="12"
        rx="3"
        ry="4"
        fill="currentColor"
        opacity="0.4"
        transform="rotate(-20 8 12)"
      />
      
      {/* Wings - right */}
      <ellipse
        cx="16"
        cy="12"
        rx="3"
        ry="4"
        fill="currentColor"
        opacity="0.4"
        transform="rotate(20 16 12)"
      />
      
      {/* Eyes */}
      <circle cx="10.5" cy="7.5" r="0.8" fill="#000000" />
      <circle cx="13.5" cy="7.5" r="0.8" fill="#000000" />
    </svg>
  );
};
