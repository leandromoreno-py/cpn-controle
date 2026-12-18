/** Logo do CPN: o mesmo desenho em ondas do ícone do navegador (public/favicon.svg). */
export function LogoCPN({ tamanho = 32, raio = 9 }: { tamanho?: number; raio?: number }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={tamanho}
      height={tamanho}
      aria-hidden="true"
      style={{ flex: `0 0 ${tamanho}px`, borderRadius: raio, display: 'block' }}
    >
      <rect width="64" height="64" fill="#7A32A3" />
      <path d="M0 18C14 1 36 32 64 7V64H0Z" fill="#FAF5FD" />
      <path d="M0 31C15 14 37 45 64 20V64H0Z" fill="#9548C2" />
      <path d="M0 44C14 27 36 58 64 33V64H0Z" fill="#2B1238" />
      <path d="M0 57C15 40 37 71 64 46V64H0Z" fill="#B681D9" />
    </svg>
  );
}
