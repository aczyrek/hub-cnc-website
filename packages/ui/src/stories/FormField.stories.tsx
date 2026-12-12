import { FormField } from '@hub-cnc/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  component: FormField,
  parameters: {
    docs: {
      description: {
        component: 'Łączy etykietę z polem tekstowym. Do załączników użyj FileDropzone.',
      },
    },
  },
  args: { id: 'email', type: 'email', label: 'E-mail', required: true },
} satisfies Meta<typeof FormField>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Empty: Story = {};
export const Invalid: Story = { args: { error: 'Wpisz adres e-mail w formacie nazwa@firma.pl' } };
export const Filled: Story = { args: { defaultValue: 'nazwa@firma.pl' } };
