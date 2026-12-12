import { ProcessSteps } from '@hub-cnc/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  component: ProcessSteps,
  parameters: {
    docs: {
      description: { component: 'Opisuje kolejne etapy. Nie używaj do niezależnych usług.' },
    },
  },
  args: {
    steps: [
      { title: 'Wysyłasz rysunek', description: 'Podaj materiał, ilość i termin.' },
      { title: 'Technolog sprawdza', description: 'Dopytujemy, jeśli czegoś brakuje.' },
      { title: 'Dostajesz wycenę', description: 'Cena i termin w [CZAS ODPOWIEDZI].' },
      { title: 'Produkcja i odbiór', description: 'Odbiór w Krasnem lub wysyłka.' },
    ],
  },
} satisfies Meta<typeof ProcessSteps>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Desktop: Story = {};

export const Mobile: Story = { globals: { viewport: { value: 'phone' } } };
