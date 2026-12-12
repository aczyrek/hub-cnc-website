import { Container } from '@hub-cnc/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  component: Container,
  parameters: {
    docs: {
      description: {
        component: 'Wyrównuje treść strony. Nie ograniczaj nim tła pełnej szerokości.',
      },
    },
  },
  args: { children: 'Treść strony' },
} satisfies Meta<typeof Container>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Section: Story = { args: { as: 'section' } };
