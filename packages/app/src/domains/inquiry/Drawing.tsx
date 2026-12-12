'use client';
import { type Locale, localizedPath, uploadRules } from '@hub-cnc/core';
import { Button, FileDropzone } from '@hub-cnc/ui';
import { useRouter } from 'next/navigation';
import { createContext, type ReactNode, useContext, useState } from 'react';
import { t } from '../../i18n/t';

const DrawingContext = createContext<{ files: File[]; select: (files: File[]) => void } | null>(
  null,
);
export function DrawingProvider({ children }: { children: ReactNode }) {
  const [files, select] = useState<File[]>([]);
  return <DrawingContext.Provider value={{ files, select }}>{children}</DrawingContext.Provider>;
}
export function useDrawing() {
  const state = useContext(DrawingContext);
  if (!state) throw new Error('DrawingProvider required');
  return state;
}
export function Drawing({
  locale,
  limit,
  home = false,
  error,
  onError,
}: {
  locale: Locale;
  limit: string;
  home?: boolean;
  error?: string | undefined;
  onError?: (message: string) => void;
}) {
  const { files, select } = useDrawing();
  const router = useRouter();
  const [reset, setReset] = useState(0);
  const errors = {
    format: t(locale, 'file.format'),
    empty: t(locale, 'file.empty'),
    size: t(locale, 'file.size'),
    count: t(locale, 'file.count'),
  };
  return (
    <>
      <FileDropzone
        key={reset}
        compact={home}
        showNames={home}
        {...(error ? { error } : {})}
        id="drawing"
        label={t(locale, 'file.label')}
        hint={t(locale, home ? 'file.short' : 'file.hint').replace('{limit}', limit)}
        prompt={t(locale, home ? 'file.prompt' : 'file.promptForm')}
        choose={t(locale, home ? 'file.choose' : 'file.chooseOne')}
        ready={t(locale, 'file.ready')}
        errors={errors}
        accept={uploadRules.accept}
        maxFiles={uploadRules.maxFiles}
        maxTotalBytes={uploadRules.maxBytes}
        onFiles={(next, issue) => {
          onError?.(issue ? errors[issue] : '');
          select(next);
          if (home && next.length) router.push(localizedPath('inquiry', locale));
        }}
      />
      {!home && (files.length > 0 || error) && (
        <div className="grid gap-2">
          <p
            className={
              error
                ? 'break-all font-mono text-sm text-status-error'
                : 'break-all font-mono text-sm text-status-success'
            }
          >
            {files.map((f) => f.name).join(', ')}{' '}
            {files.length > 0 && !error && t(locale, 'file.ready')}
          </p>
          <Button
            variant="secondary"
            onClick={() => {
              select([]);
              onError?.('');
              setReset(reset + 1);
            }}
          >
            {t(locale, files.length ? 'file.remove' : 'file.clear')}
          </Button>
        </div>
      )}
    </>
  );
}
