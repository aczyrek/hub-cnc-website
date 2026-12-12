import { Section } from '@hub-cnc/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  component: Section,
  parameters: {
    docs: {
      description: {
        component: 'Grupuje treść pod nagłówkiem. Do samego wyrównania użyj Container.',
      },
    },
  },
  args: { title: 'Materiały', id: 'materials', children: '[DO UZUPEŁNIENIA]' },
} satisfies Meta<typeof Section>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Contact: Story = {
  args: { title: 'Kontakt', id: 'contact', children: 'Krasne 961A' },
};
