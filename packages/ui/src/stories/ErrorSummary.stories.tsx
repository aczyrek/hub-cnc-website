import { ErrorSummary, FormField } from '@hub-cnc/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  component: ErrorSummary,
  render: (args) => (
    <div className="grid gap-6">
      <ErrorSummary {...args} />
      {args.errors.map(({ id, message }) => (
        <FormField
          key={id}
          id={id}
          label={id === 'email' ? 'E-mail' : 'Imię i nazwisko'}
          error={message}
        />
      ))}
    </div>
  ),
  parameters: {
    docs: {
      description: { component: 'Kieruje do pól po walidacji. Nie zastępuje błędów przy polach.' },
    },
  },
  args: {
    title: 'Popraw pola, żeby wysłać zapytanie',
    errors: [{ id: 'email', message: 'Wpisz adres e-mail w formacie nazwa@firma.pl' }],
  },
} satisfies Meta<typeof ErrorSummary>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Single: Story = {};
export const Multiple: Story = {
  args: {
    errors: [
      { id: 'email', message: 'Wpisz adres e-mail w formacie nazwa@firma.pl' },
      { id: 'name', message: 'Wpisz imię i nazwisko' },
    ],
  },
};
