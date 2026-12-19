/**
 * Renders the brand-studio drafting dot-grid and print registration crop marks
 * on hover when placed inside a `group relative overflow-hidden` card.
 */
export function CardHoverSurface() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:14px_14px] opacity-0 transition-opacity duration-300 group-hover:opacity-45"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-2.5 top-2.5 h-2.5 w-2.5 scale-75 border-l-[1.5px] border-t-[1.5px] border-dark-accent/70 opacity-0 transition-all duration-200 ease-out group-hover:scale-100 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 top-2.5 h-2.5 w-2.5 scale-75 border-r-[1.5px] border-t-[1.5px] border-dark-accent/70 opacity-0 transition-all duration-200 ease-out group-hover:scale-100 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 scale-75 border-b-[1.5px] border-l-[1.5px] border-dark-accent/70 opacity-0 transition-all duration-200 ease-out group-hover:scale-100 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 h-2.5 w-2.5 scale-75 border-b-[1.5px] border-r-[1.5px] border-dark-accent/70 opacity-0 transition-all duration-200 ease-out group-hover:scale-100 group-hover:opacity-100"
      />
    </>
  );
}
