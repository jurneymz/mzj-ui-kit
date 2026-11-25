import { useRef, type ChangeEvent } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppShell } from '../app-shell/AppShell';
import { NavItem } from '../app-shell/NavItem';
import { NavList } from '../app-shell/NavList';
import { Avatar } from '../avatar/Avatar';
import { Button } from '../button/Button';
import { IconButton } from '../button/IconButton';
import { FileList } from '../file-upload/FileList';
import { useFileUpload } from '../file-upload/useFileUpload';
import { AddIcon } from '../icons';
import { Spinner } from '../spinner/Spinner';
import { demoUpload } from '../storybook/demoUpload';
import type { StoryText } from '../storybook/storyDictionary';
import { useStoryText } from '../storybook/storyLocale';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';
import { useChatDemo } from '../storybook/useChatDemo';
import { Composer } from './Composer';
import { Message } from './Message';
import { MessageList } from './MessageList';

/**
 * A chat between people, put together from parts of this library: `AppShell` and `NavList` for the
 * frame, `MessageList`, `Message` and `Avatar` for the conversation, `Composer` for writing, and
 * `useFileUpload` with `FileList` for attachments. Nothing here is a special chat-only component.
 */
function ChatExample() {
  const t = useStoryText();
  const chat = useChatDemo();
  const upload = useFileUpload({ upload: demoUpload, maxFiles: 3 });
  const picker = useRef<HTMLInputElement>(null);

  const handleAttach = () => picker.current?.click();
  const handleFiles = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.currentTarget.files) upload.add(event.currentTarget.files);
    event.currentTarget.value = ''; // the same file can be picked again
  };
  const handleSend = (text: string) => {
    chat.send(
      text,
      upload.items.map((item) => item.name),
    );
    upload.clear();
  };

  const nav = (
    <NavList>
      <NavItem href="#general" current>
        <T>General</T>
      </NavItem>
      <NavItem href="#design">
        <T>Design</T>
      </NavItem>
      <NavItem href="#support">
        <T>Support</T>
      </NavItem>
    </NavList>
  );

  return (
    <AppShell
      title={<T>Team chat</T>}
      actions={
        <Button variant="text" size="sm">
          <T>Sign out</T>
        </Button>
      }
      nav={nav}
    >
      <div className={st.chatInShell}>
        <h1 className={st.pageTitle}>
          <T>General</T>
        </h1>
        <MessageList>
          {chat.messages.map((message) => (
            <Message
              key={message.id}
              variant={message.mine ? 'own' : 'other'}
              author={message.mine ? t('You') : 'Sora'}
              avatar={message.mine ? undefined : <Avatar name="Sora" />}
              time={message.time}
              footer={message.files.length > 0 && message.files.join(', ')}
            >
              {message.canned ? t(message.text as StoryText) : message.text}
            </Message>
          ))}
          {chat.typing && (
            <Message author="Sora" avatar={<Avatar name="Sora" />}>
              <Spinner size="sm" label={t('Sora is typing')} />
            </Message>
          )}
        </MessageList>
        <Composer
          onSend={handleSend}
          sendDisabled={upload.isUploading}
          attachments={
            <FileList items={upload.items} onRemove={upload.remove} onRetry={upload.retry} />
          }
          tools={
            <>
              <IconButton
                variant="ghost"
                aria-label={t('Attach a file')}
                icon={<AddIcon />}
                onClick={handleAttach}
              />
              <input ref={picker} type="file" multiple hidden onChange={handleFiles} />
            </>
          }
        />
      </div>
    </AppShell>
  );
}

const meta = {
  title: 'Examples/Chat',
  component: ChatExample,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ChatExample>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
