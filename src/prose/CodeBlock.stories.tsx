import type { Meta, StoryObj } from '@storybook/react-vite';
import * as st from '../storybook/story.css';
import { CodeBlock } from './CodeBlock';

const sql = `SELECT id, name, state
FROM applications
WHERE received_at >= '2025-03-01'
ORDER BY received_at DESC;`;

/** A block of code with a copy button. Long lines scroll sideways; the syntax is not coloured. */
const meta = {
  title: 'Parts/Chat and AI/CodeBlock',
  component: CodeBlock,
  args: { code: sql, language: 'SQL' },
  decorators: [
    (Story) => (
      <div className={st.article}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CodeBlock>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WithLanguage: Story = {};
export const LongLine: Story = {
  args: {
    language: 'JSON',
    code: '{ "id": "A-1024", "name": "Hana Tanaka", "state": "review", "received_at": "2025-03-04T09:12:00+09:00", "documents": ["identity", "bank-account"] }',
  },
};
