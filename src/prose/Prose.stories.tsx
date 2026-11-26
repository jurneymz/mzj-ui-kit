import type { Meta, StoryObj } from '@storybook/react-vite';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';
import { Prose } from './Prose';

function Example() {
  return (
    <div className={st.article}>
      <Prose>
        <h2>
          <T>How to apply</T>
        </h2>
        <p>
          <T>You can apply online.</T>{' '}
          <strong>
            <T>It takes about 10 minutes.</T>
          </strong>{' '}
          <a href="#guide">
            <T>Application guide</T>
          </a>
        </p>
        <ol>
          <li>
            <T>Prepare an identity document and your bank account details.</T>
          </li>
          <li>
            <T>Fill in the form.</T> <code>form-a.pdf</code>
          </li>
        </ol>
        <blockquote>
          <T>Write the deadline as a date.</T>
        </blockquote>
        <table>
          <thead>
            <tr>
              <th>
                <T>Topic</T>
              </th>
              <th>
                <T>Fee</T>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <T>Standard application</T>
              </td>
              <td>
                <T>300 yen</T>
              </td>
            </tr>
          </tbody>
        </table>
      </Prose>
    </div>
  );
}

/**
 * Styles ordinary HTML the DADS way. Put the HTML your Markdown library produced inside it:
 * headings, paragraphs, lists, links, inline code, quotes and tables are covered.
 */
const meta = {
  title: 'Parts/Chat and AI/Prose',
  component: Example,
} satisfies Meta<typeof Example>;
export default meta;
export const Article: StoryObj<typeof meta> = {};
