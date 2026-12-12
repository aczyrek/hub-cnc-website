import { DataTable } from '@hub-cnc/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  component: DataTable,
  parameters: {
    docs: { description: { component: 'Porównuje parametry. Nie używaj do układania strony.' } },
  },
  args: {
    caption: 'Parametry',
    columns: ['Parametr', 'Wartość'],
    rows: [
      { label: 'Średnica', cells: ['[—] mm'] },
      { label: 'Długość', cells: ['[—] mm'] },
    ],
  },
} satisfies Meta<typeof DataTable>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Inverse: Story = { args: { inverse: true } };
