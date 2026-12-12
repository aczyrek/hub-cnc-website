import { Header } from '@hub-cnc/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const meta = {
  component: Header,
  parameters: {
    docs: { description: { component: 'Otwiera stronę z nawigacją. Nie powtarzaj w sekcjach.' } },
  },
  args: {
    brand: { href: '/', label: 'HUB-CNC' },
    location: 'Krasne · Rzeszów',
    links: [
      { href: '#uslugi', label: 'Usługi' },
      { href: '#park', label: 'Park maszynowy' },
      { href: '#realizacje', label: 'Realizacje' },
      { href: '#kontakt', label: 'Kontakt' },
    ],
    cta: { label: 'Wyślij rysunek do wyceny', href: '/zapytanie' },
    menuLabel: 'Menu',
  },
} satisfies Meta<typeof Header>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Desktop: Story = {};

export const Mobile: Story = {
  globals: { viewport: { value: 'phone' } },
  play: async ({ canvas, userEvent }) => {
    const menu = canvas.getByRole('button', { hidden: true });
    if (menu.offsetWidth) {
      await userEvent.click(menu);
      await expect(canvas.getByRole('navigation')).toBeVisible();
    }
  },
};
export const Back: Story = {
  args: { links: [], cta: { href: '/', label: 'Wróć na stronę główną' } },
};
