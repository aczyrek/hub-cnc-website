import { Container } from '@hub-cnc/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

export default { component: Container } satisfies Meta<typeof Container>;

export const Default: StoryObj<typeof Container> = {
  args: { children: 'Treść strony' },
};
