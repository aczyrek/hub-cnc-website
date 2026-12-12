import { StickyMobileCta } from '@hub-cnc/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  component: StickyMobileCta,
  parameters: {
    docs: {
      description: { component: 'Przypomina na telefonie o wycenie. Pomiń na stronie zapytania.' },
    },
  },
  args: { label: 'Wyślij rysunek do wyceny', href: '/zapytanie' },
} satisfies Meta<typeof StickyMobileCta>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Desktop: Story = {};

export const Mobile: Story = { globals: { viewport: { value: 'phone' } } };
