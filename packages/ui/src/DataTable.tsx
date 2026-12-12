import type { ReactNode } from 'react';
export function DataTable({
  caption,
  columns,
  rows,
  inverse = false,
}: {
  caption: string;
  columns: string[];
  rows: { id?: string; label: string; cells: ReactNode[] }[];
  inverse?: boolean;
}) {
  return (
    <div
      className={
        inverse
          ? 'overflow-x-auto bg-surface-inverse text-text-on-inverse'
          : 'overflow-x-auto bg-surface-page text-text-primary'
      }
    >
      <table className="w-full text-left text-label">
        <caption className="sr-only">{caption}</caption>
        <thead
          className={
            inverse
              ? 'border-b border-text-on-inverse-muted text-text-on-inverse-muted'
              : 'border-b border-border-strong text-text-muted'
          }
        >
          <tr>
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="p-4 font-mono text-xs font-medium tracking-eyebrow uppercase"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody
          className={inverse ? 'divide-y divide-border-inverse' : 'divide-y divide-border-default'}
        >
          {rows.map(({ id, label, cells }) => (
            <tr key={id ?? label} className="align-top">
              <th scope="row" className="p-4 font-semibold">
                {label}
              </th>
              {cells.map((cell, i) => (
                <td key={columns[i + 1]} className="p-4 font-mono text-sm">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
