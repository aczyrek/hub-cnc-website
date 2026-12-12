import { FileDropzone } from '@hub-cnc/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fireEvent } from 'storybook/test';

const meta = {
  component: FileDropzone,
  parameters: {
    docs: {
      description: {
        component: 'Pozwala wskazać załączniki. Nie używaj jako potwierdzenia wysyłki.',
      },
    },
  },
  args: {
    id: 'drawing',
    label: 'Rysunek lub model 3D',
    prompt: 'Przeciągnij plik tutaj albo',
    choose: 'Wybierz plik',
    ready: 'gotowy',
    hint: 'PDF, STEP, DXF lub DWG, najwyżej [LIMIT] MB na plik, do 5 plików.',
    maxFiles: 5,
    accept: ['.pdf', '.step', '.dxf', '.dwg'],
    errors: {
      format: 'Wybrany plik musi być w formacie PDF, STEP, DXF lub DWG',
      empty: 'Wybrany plik jest pusty. Wybierz inny plik.',
      count: 'Wybierz najwyżej 5 plików.',
      size: 'Wybrany plik nie może przekraczać [LIMIT] MB.',
    },
  },
} satisfies Meta<typeof FileDropzone>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Empty: Story = {};
export const InvalidFormat: Story = {
  args: { error: 'Wybrany plik musi być w formacie PDF, STEP, DXF lub DWG' },
};
export const TooLarge: Story = { args: { error: 'Wybrany plik nie może przekraczać [LIMIT] MB.' } };
export const EmptyFile: Story = { args: { error: 'Wybrany plik jest pusty. Wybierz inny plik.' } };
export const TooMany: Story = { args: { error: 'Wybierz najwyżej 5 plików.' } };
export const UploadFailed: Story = {
  args: { error: 'Nie udało się przesłać pliku. Spróbuj ponownie.' },
};

export const Validation: Story = {
  args: { maxBytes: 4 },
  play: async ({ canvas, args }) => {
    const field = canvas.getByLabelText(args.label);
    if (!(field instanceof HTMLInputElement)) throw new TypeError();
    const valid = new File(['ok'], 'detal.pdf');
    const cases: [File[], string][] = [
      [[new File(['test'], 'detal.heic')], args.errors.format],
      [[new File([], 'detal.pdf')], args.errors.empty],
      [[new File(['12345'], 'detal.step')], args.errors.size],
      [Array(6).fill(valid), args.errors.count],
    ];
    for (const [files, message] of cases) {
      const transfer = new DataTransfer();
      for (const file of files) transfer.items.add(file);
      field.dispatchEvent(
        new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: transfer }),
      );
      await expect(await canvas.findByText(message)).toBeVisible();
      await expect(field.files).toHaveLength(0);
    }
  },
};
export const Dragging: Story = {
  play: async ({ canvas }) => {
    await fireEvent.dragOver(canvas.getByLabelText('Rysunek lub model 3D'));
  },
};
export const Ready: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.upload(
      canvas.getByLabelText('Rysunek lub model 3D'),
      new File(['test'], 'detal.step'),
    );
    await expect(canvas.getByText('detal.step · gotowy')).toBeVisible();
  },
};
export const Drop: Story = {
  play: async ({ canvas }) => {
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(new File(['test'], 'detal.pdf'));
    const field = canvas.getByLabelText('Rysunek lub model 3D');
    field.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer }));
    if (!(field instanceof HTMLInputElement)) throw new TypeError();
    await expect(field.files).toHaveLength(1);
    await expect(await canvas.findByText('detal.pdf · gotowy')).toBeVisible();
  },
};
export const Compact: Story = {
  args: { compact: true, hint: 'PDF · STEP · DXF · DWG · do 4 MB łącznie', maxTotalBytes: 4000000 },
};
