import { PageIntro } from '@hub-cnc/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  component: PageIntro,
  parameters: {
    docs: { description: { component: 'Wprowadza w temat strony. Nie powtarzaj nagłówka H1.' } },
  },
  args: { title: 'Toczenie CNC', lead: 'Wałki, tuleje i inne części obrotowe.' },
} satisfies Meta<typeof PageIntro>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Service: Story = {};
export const Home: Story = {
  args: { variant: 'home', title: 'Części toczone i frezowane według Twojego rysunku' },
};
