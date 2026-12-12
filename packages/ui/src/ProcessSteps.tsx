export function ProcessSteps({ steps }: { steps: { title: string; description: string }[] }) {
  return (
    <ol className="grid gap-6 md:grid-cols-4">
      {steps.map(({ title, description }, i) => (
        <li
          key={title}
          className="grid gap-2 border-t-(length:--step-rule) border-border-strong pt-4 last:border-action-primary md:block"
        >
          <span className="font-mono text-sm text-text-muted">
            {String(i + 1).padStart(2, '0')}
          </span>
          <h3 className="text-lead font-semibold md:my-2">{title}</h3>
          <p className="text-label text-text-secondary">{description}</p>
        </li>
      ))}
    </ol>
  );
}
