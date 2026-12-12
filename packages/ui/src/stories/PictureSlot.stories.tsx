import { PictureSlot } from '@hub-cnc/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  component: PictureSlot,
  parameters: {
    docs: { description: { component: 'Rezerwuje miejsce na fotografię. Nie zastępuje galerii.' } },
  },
  args: { label: 'Zdjęcie detalu' },
} satisfies Meta<typeof PictureSlot>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Placeholder: Story = {};
export const Image: Story = {
  args: {
    src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Cpath d='M100 60h200v180H100z'/%3E%3C/svg%3E",
    label: 'Przykład kadru 4 na 3',
  },
};
