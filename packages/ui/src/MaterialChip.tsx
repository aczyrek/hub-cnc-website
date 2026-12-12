export function MaterialChip({ label }: { label: string }) {
  return (
    <span className="inline-block border border-border-strong px-4 py-2 text-label font-medium">
      {label}
    </span>
  );
}
