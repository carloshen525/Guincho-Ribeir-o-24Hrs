export default function TowTruckIcon({ className = '' }) {
  return (
    <svg
      viewBox="0 0 64 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 25h31v4H5z" fill="currentColor" />
      <path d="M11 25 24 7h7L19 25h-8Z" fill="currentColor" />
      <path
        d="M25 9.5 36 15"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M36 16v4"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M36 13h15.5l8 8.5V29H36V13Z" fill="currentColor" />
      <path d="M39.5 16.5h10l4.5 5h-14.5v-5Z" fill="#0b0c10" />
      <circle cx="18" cy="33" r="5.5" fill="currentColor" />
      <circle cx="18" cy="33" r="2.2" fill="#0b0c10" />
      <circle cx="47" cy="33" r="5.5" fill="currentColor" />
      <circle cx="47" cy="33" r="2.2" fill="#0b0c10" />
    </svg>
  );
}
