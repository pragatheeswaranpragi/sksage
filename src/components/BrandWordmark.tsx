interface BrandWordmarkProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  tone?: 'dark' | 'light';
  className?: string;
}

const SIZE_HEIGHTS = {
  xs: 'h-[18px]',
  sm: 'h-[23px]',
  md: 'h-[30px] sm:h-[34px]',
  lg: 'h-[40px] sm:h-[46px]',
} as const;

export default function BrandWordmark({
  size = 'md',
  tone = 'dark',
  className = '',
}: BrandWordmarkProps) {
  const src = tone === 'light' ? '/assets/sage-logo-white.svg' : '/assets/sage-logo.svg';

  return (
    <span className={`inline-flex items-center shrink-0 select-none ${className}`}>
      <img
        src={src}
        alt="SK Sage"
        className={`w-auto object-contain ${SIZE_HEIGHTS[size]}`}
        decoding="async"
      />
    </span>
  );
}
