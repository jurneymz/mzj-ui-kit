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
  confirmDialog: {
    confirm: 'OK',
    cancel: 'キャンセル',
  },
  pipeline: {
    title: 'デプロイパイプライン',
    idle: '待機中',
    deployed: 'デプロイ完了',
    running: (stage) => `実行中 · ${stage}`,
    stages: 'ステージ',
    stageStatus: 'ステージの状況',
    progress: 'パイプラインの進行状況',
    output: 'パイプラインの出力',
    readyTitle: 'デプロイの準備ができました',
    readyDescription: (stageCount, branch) =>
      `${branch}に対して${stageCount}段階のパイプラインを実行します`,
    deploy: 'デプロイ',
    redeploy: '再デプロイ',
    elapsed: '経過時間',
    branch: 'ブランチ',
    commit: 'コミット',
    status: { pending: '未開始', active: '実行中', done: '完了' },
    stageNames: { build: 'ビルド', test: 'テスト', preview: 'プレビュー', production: '本番' },
  },
  paymentLinks: {
    dialogTitle: '支払いリンクを共有',
    dialogDescription: 'このリンクをお客様に送ると、お支払いを完了していただけます。',
    linkLabel: 'リンクを共有',
    shareTo: '共有先',
    email: 'メール',
    columns: {
      name: '表示名（任意）',
      country: '国',
      method: '方法',
      account: '口座情報',
      link: '支払いリンク',
    },
    shareLink: 'リンクを共有',
    shareLinkWith: (name) => `${name}にリンクを共有`,
    caption: (count) => `送金できる相手：${count}件`,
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
