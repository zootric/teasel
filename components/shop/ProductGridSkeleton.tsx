/** Loading state for the shop grid: the same uniform card footprint as the real grid, so nothing shifts. */
export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <ul
      aria-busy="true"
      aria-label="Loading pieces"
      className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-5"
    >
      {Array.from({ length: count }, (_, i) => (
        <li key={i}>
          <div className="skeleton h-[460px] rounded-lg" />
        </li>
      ))}
    </ul>
  );
}
