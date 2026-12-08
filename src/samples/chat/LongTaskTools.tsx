import { ToolCall } from '@/chat/ToolCall';
import * as st from '@/storybook/story.css';
import { useStoryText } from '@/storybook/storyLocale';
import type { LongTaskTool } from './useLongTaskDemo';

export interface LongTaskToolsProps {
  tools: LongTaskTool[];
}

/** What the agent is doing in the stage being worked on: one `ToolCall` for each step so far. */
export function LongTaskTools({ tools }: LongTaskToolsProps) {
  const t = useStoryText();

  return (
    <div className={st.longTaskTools}>
      {tools.map((tool) => (
        <ToolCall key={tool.name} name={t(tool.name)} status={tool.status} />
      ))}
    </div>
  );
}
