export function ErrorSummary({
  title,
  errors,
}: {
  title: string;
  errors: { id: string; message: string }[];
}) {
  return (
    <div role="alert" tabIndex={-1} className="border-2 border-status-error bg-surface-page p-5">
      <h2 className="mb-2 text-lead font-bold">{title}</h2>
      <ul>
        {errors.map(({ id, message }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="inline-flex min-h-touch min-w-touch items-center font-semibold text-status-error underline"
            >
              {message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
