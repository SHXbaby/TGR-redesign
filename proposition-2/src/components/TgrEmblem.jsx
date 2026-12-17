// Emblème vectoriel souverain local (Émeraude & Or — Proposition 2)
export default function TgrEmblem({ className = 'w-10 h-10' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="6" y="6" width="52" height="52" rx="6" fill="#0E4D3B" />
      <rect
        x="17"
        y="17"
        width="30"
        height="30"
        rx="2"
        stroke="#C9973E"
        strokeWidth="2.2"
      />
      <rect
        x="17"
        y="17"
        width="30"
        height="30"
        rx="2"
        transform="rotate(45 32 32)"
        stroke="#E6C886"
        strokeWidth="2"
      />
      <circle cx="32" cy="32" r="7" fill="#C9973E" />
      <circle cx="32" cy="32" r="3" fill="#0E4D3B" />
    </svg>
  );
}
