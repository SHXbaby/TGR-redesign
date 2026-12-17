// Emblème vectoriel local inspiré de l'identité géométrique institutionnelle marocaine
export default function TgrEmblem({ className = 'w-11 h-11' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Cadre institutionnel octogonal / étoile à 8 branches (Rub el Hizb stylisé) */}
      <rect
        x="12"
        y="12"
        width="40"
        height="40"
        rx="2"
        stroke="#0F2537"
        strokeWidth="2.5"
        fill="#FAF9F6"
      />
      <rect
        x="12"
        y="12"
        width="40"
        height="40"
        rx="2"
        transform="rotate(45 32 32)"
        stroke="#B8532A"
        strokeWidth="2.5"
        fill="none"
      />
      {/* Cœur géométrique */}
      <circle cx="32" cy="32" r="11" fill="#0F2537" />
      <path
        d="M32 23.5L34.3 29.7L40.5 32L34.3 34.3L32 40.5L29.7 34.3L23.5 32L29.7 29.7L32 23.5Z"
        fill="#D9A441"
      />
    </svg>
  );
}
