export function PictureSlot({ label, src }: { label: string; src?: string }) {
  return src ? (
    <img alt={label} src={src} className="aspect-4/3 w-full object-cover" />
  ) : (
    <div className="grid aspect-4/3 place-items-center bg-surface-placeholder p-4 text-center font-mono text-sm text-text-muted">
      {label}
    </div>
  );
}
