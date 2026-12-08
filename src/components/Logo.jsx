import { businessInfo } from '../data/content';
export default function Logo({ size = 'normal', className = '' }) {
  const isLarge = size === 'large';

  return (
    <div className={className}>
      <img
        src="/images/logo-guincho-ribeirao.png"
        alt={businessInfo.name}
        className={`h-auto object-contain ${
          isLarge ? 'w-[210px] sm:w-[240px]' : 'w-[132px] sm:w-[150px]'
        }`}
      />
    </div>
  );
}
