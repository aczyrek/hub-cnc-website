import { SkipLink } from '@hub-cnc/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

export default {
  component: SkipLink,
  parameters: {
    docs: { description: { component: 'Pomija nawigację. Nie używaj do zwykłych linków.' } },
  },
} satisfies Meta<typeof SkipLink>;

export const Hidden: StoryObj<typeof SkipLink> = {
  args: { label: 'Przejdź do treści', targetId: 'main' },
  render: (args) => (
    <>
      <SkipLink {...args} />
      <main id={args.targetId}>Treść strony</main>
    </>
  ),
};
export const Focused: StoryObj<typeof SkipLink> = {
  ...Hidden,
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link');
    link.focus();
    await expect(link).toHaveFocus();
  },
};
