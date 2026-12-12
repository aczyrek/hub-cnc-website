import { MaterialChip } from '@hub-cnc/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  component: MaterialChip,
  parameters: {
    docs: { description: { component: 'Opisuje materiał. Nie używaj jako przycisku wyboru.' } },
  },
  args: { label: 'Aluminium' },
} satisfies Meta<typeof MaterialChip>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Short: Story = {};
export const Long: Story = { args: { label: 'Tworzywa (POM, PA)' } };
