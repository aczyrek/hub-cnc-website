import { SkipLink } from '@hub-cnc/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

export default { component: SkipLink } satisfies Meta<typeof SkipLink>;

export const Focused: StoryObj<typeof SkipLink> = {
  args: { label: 'Przejdź do treści', targetId: 'main' },
  render: (args) => (
    <>
      <SkipLink {...args} />
      <main id={args.targetId}>Treść strony</main>
    </>
  ),
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link');
    link.focus();
    await expect(link).toHaveFocus();
  },
};
