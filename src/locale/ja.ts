import type { Messages } from './messages';

/**
 * Japanese. Polite form (です・ます), short, and an error says what to do next,
 * following the SmartHR writing guideline the team uses for wording.
 */
export const ja: Messages = {
  field: {
    required: '必須',
    invalid: '入力内容を確認してください。',
  },
  email: {
    listLabel: 'メールアドレスの候補',
    count: (count) => `候補が${count}件あります`,
  },
  copy: {
    button: 'リンクをコピー',
    copied: 'コピーしました',
  },
  dialog: {
    close: '閉じる',
  },
  fileUpload: {
    chooseOne: 'ファイルを選択',
    chooseMany: 'ファイルを選択',
    dropOne: 'またはここにファイルをドロップ',
    dropMany: 'またはここにファイルをドロップ',
    queued: '待機中',
    uploading: (percent) => `アップロード中 ${percent}%`,
    done: 'アップロード済み',
    error: '失敗',
    remove: (name) => `${name}を削除`,
    retry: (name) => `${name}を再試行`,
    progress: (name) => `${name}のアップロード状況`,
    announceDone: (name) => `${name}をアップロードしました。`,
    announceError: (name) => `${name}をアップロードできませんでした。`,
    announceRemoved: (name) => `${name}を削除しました。`,
    rejectType: (name) => `${name}は対応していないファイル形式です。`,
    rejectSize: (name, maxSize) => `${name}は${maxSize}を超えています。`,
    rejectCount: (maxFiles) => `追加できるファイルは${maxFiles}個までです。`,
    rejectDuplicate: (name) => `${name}はすでに追加されています。`,
    failed: 'アップロードできませんでした。もう一度お試しください。',
    stillUploading: 'すべてのファイルのアップロードが終わるまでお待ちください。',
    hasFailed: '失敗したファイルを削除するか、再試行してください。',
  },
};
