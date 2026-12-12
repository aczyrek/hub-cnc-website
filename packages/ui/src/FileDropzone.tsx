'use client';
import { useRef, useState } from 'react';
import { buttonClasses } from './Button';

type FileError = 'format' | 'empty' | 'size' | 'count';
interface FileDropzoneProps {
  id: string;
  label: string;
  hint: string;
  prompt: string;
  choose: string;
  ready: string;
  errors: Record<FileError, string>;
  error?: string;
  accept: readonly string[];
  maxFiles: number;
  maxBytes?: number;
  maxTotalBytes?: number;
  showNames?: boolean;
  compact?: boolean;
  onFiles?: (files: File[], issue?: FileError) => void;
}

export function FileDropzone({
  id,
  label,
  hint,
  prompt,
  choose,
  ready,
  errors,
  error,
  accept,
  maxFiles,
  maxBytes,
  maxTotalBytes,
  showNames = true,
  compact = false,
  onFiles,
}: FileDropzoneProps) {
  const input = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [names, setNames] = useState<{ name: string; key: string }[]>([]);
  const [invalid, setInvalid] = useState<FileError>();
  const message = invalid ? errors[invalid] : error;
  function validate(files: File[]): FileError | undefined {
    if (files.length > maxFiles) return 'count';
    for (const file of files) {
      if (!accept.some((ext) => file.name.toLowerCase().endsWith(ext.toLowerCase())))
        return 'format';
      if (!file.size) return 'empty';
      if (maxBytes !== undefined && file.size > maxBytes) return 'size';
    }
    if (
      maxTotalBytes !== undefined &&
      files.reduce((sum, file) => sum + file.size, 0) > maxTotalBytes
    )
      return 'size';
    return undefined;
  }
  function select(list: FileList | null) {
    const field = input.current;
    if (!list?.length || !field) return;
    const files = Array.from(list);
    const issue = validate(files);
    setInvalid(issue);
    if (issue) field.value = '';
    else if (field.files !== list) field.files = list;
    setNames(issue ? [] : files.map(({ name }, index) => ({ name, key: `${index}-${name}` })));
    onFiles?.(issue ? [] : files, issue);
  }
  const border = message
    ? 'border-status-error'
    : dragging
      ? 'border-action-primary'
      : 'border-border-input';
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className={compact ? 'sr-only' : 'text-label font-semibold'}>
        {label}
      </label>
      {!compact && (
        <p id={`${id}-hint`} className="font-mono text-sm text-text-muted">
          {hint}
        </p>
      )}
      {message && (
        <p id={`${id}-error`} role="alert" className="font-semibold text-status-error">
          {message}
        </p>
      )}
      <div
        className={`relative flex flex-wrap items-center justify-between gap-5 border-(length:--button-border) border-dashed p-7 focus-within:outline-2 focus-within:outline-action-primary ${border} ${dragging ? 'bg-surface-page' : 'bg-surface-subtle'}`}
      >
        <span className={compact ? 'grid gap-1 font-semibold text-body' : ''}>
          {prompt}
          {compact && (
            <span id={`${id}-hint`} className="font-mono text-xs font-normal text-text-muted">
              {hint}
            </span>
          )}
        </span>
        <span className={compact ? buttonClasses('primary', 'large') : buttonClasses('secondary')}>
          {choose}
        </span>
        <input
          id={id}
          name={id}
          ref={input}
          type="file"
          multiple={maxFiles > 1}
          accept={accept.join(',')}
          aria-invalid={Boolean(message)}
          aria-describedby={message ? `${id}-hint ${id}-error` : `${id}-hint`}
          className="absolute inset-0 size-full cursor-pointer opacity-0"
          onChange={(event) => select(event.currentTarget.files)}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            select(event.dataTransfer.files);
          }}
        />
      </div>
      {showNames && (
        <ul aria-live="polite" className="break-all font-mono text-sm text-status-success">
          {names.map(({ name, key }) => (
            <li key={key}>
              {name} · {ready}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
