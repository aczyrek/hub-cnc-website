'use client';
import { type Locale, localizedPath } from '@hub-cnc/core';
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
}: {
  locale: Locale;
  limit: string;
  home?: boolean;
}) {
  const { files, select } = useDrawing();
  const router = useRouter();
  return (
    <>
      <FileDropzone
        key={files.length > 0 ? 'selected' : 'empty'}
        id="drawing"
        label={t(locale, 'file.label')}
        hint={t(locale, 'file.hint').replace('{limit}', limit)}
        prompt={t(locale, 'file.prompt')}
        choose={t(locale, 'file.choose')}
        ready={t(locale, 'file.ready')}
        errors={{
          format: t(locale, 'file.format'),
          empty: t(locale, 'file.empty'),
          size: t(locale, 'file.size'),
          count: t(locale, 'file.count'),
        }}
        accept={['.pdf', '.step', '.dxf', '.dwg']}
        maxFiles={5}
        onFiles={(next) => {
          select(next);
          if (home && next.length) router.push(localizedPath('inquiry', locale));
        }}
      />
      {!home && files.length > 0 && (
        <div className="grid gap-2">
          <p className="break-all font-mono text-sm text-status-success">
            {files.map((f) => f.name).join(', ')}
          </p>
          <Button variant="secondary" onClick={() => select([])}>
            {t(locale, 'file.remove')}
          </Button>
        </div>
      )}
    </>
  );
}
