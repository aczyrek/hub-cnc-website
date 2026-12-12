import { Button } from '@hub-cnc/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const meta = {
  component: Button,
  parameters: {
    docs: {
      description: { component: 'Uruchamia działanie. Do przejścia na inną stronę użyj linku.' },
    },
  },
  args: { children: 'Wyślij zapytanie' },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Primary: Story = {};
export const Large: Story = { args: { size: 'large' } };
export const Secondary: Story = { args: { variant: 'secondary' } };
export const Disabled: Story = { args: { disabled: true } };
export const Focus: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('button')).toHaveFocus();
  },
};
