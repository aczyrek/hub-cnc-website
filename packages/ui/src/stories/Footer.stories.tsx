import { Footer } from '@hub-cnc/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  component: Footer,
  parameters: {
    docs: {
      description: { component: 'Zamyka stronę. Nie umieszczaj tu głównej akcji formularza.' },
    },
  },
  args: {
    children: 'HUB-CNC · Krasne 961A, 36-007 Krasne',
    links: [{ href: '#kontakt', label: 'Kontakt' }],
  },
} satisfies Meta<typeof Footer>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Contact: Story = {};
export const Minimal: Story = { args: { links: [] } };
