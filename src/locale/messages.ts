/**
 * Every piece of text the components show or read out on their own.
 * A project never has to pass these one by one: wrap the app in `LocaleProvider` and they all switch.
 * A prop on a component (for example `labels` on `FileList`) still wins over the locale.
 */
export interface Messages {
  /** Language tag of this text, e.g. "ja". Dates and weekday names are written in it. */
  lang: string;
  field: {
    /** Written next to the label of a field that must be filled in. */
    required: string;
    /** Shown when a validation rule fails without a message of its own. */
    invalid: string;
  };
  email: {
    /** Accessible name of the suggestion list. */
    listLabel: string;
    /** Read out when the number of suggestions changes. */
    count: (count: number) => string;
  };
  combobox: {
    /** Accessible name of the list of choices. */
    listLabel: string;
    /** Read out when the number of matches changes. */
    count: (count: number) => string;
    /** Shown when nothing matches what was typed. */
    empty: string;
  };
  chat: {
    /** Accessible name of the list of messages. */
    messages: string;
    /** Accessible name of the box a message is typed into. */
    message: string;
    send: string;
    /** Button that stops an answer that is still being written. */
    stop: string;
    /** State of a tool call, read by screen readers after its name. */
    toolRunning: string;
    toolDone: string;
    toolFailed: string;
  };
  codeBlock: {
    /** Accessible name of the copy button. */
    copy: string;
    /** Read out after copying. */
    copied: string;
    /** Accessible name of the code when no language is given. */
    code: string;
  };
  approval: {
    approve: string;
    reject: string;
    /** Shown in place of the buttons once decided. */
    approved: string;
    rejected: string;
  };
  rating: {
    question: string;
    helpful: string;
    notHelpful: string;
    /** Label of the box that asks why, after "not helpful". */
    reason: string;
    send: string;
    /** Read out and shown once the rating is in. */
    thanks: string;
  };
  conversationList: {
    /** Accessible name of the list of earlier conversations. */
    label: string;
    today: string;
    yesterday: string;
    lastWeek: string;
    earlier: string;
    /** Accessible name of the button that opens the actions of one conversation. */
    actions: (title: string) => string;
    rename: string;
    delete: string;
  };
  breadcrumbs: {
    /** Accessible name of the navigation. */
    label: string;
  };
  pagination: {
    /** Accessible name of the navigation. */
    label: string;
    previous: string;
    next: string;
    /** Read out when the page changes: "Page 3 of 10". */
    status: (page: number, pageCount: number) => string;
  };
  search: {
    /** The button of a `SearchBox`. */
    submit: string;
  };
  filter: {
    /** The button that puts every filter of a `FilterBar` back. */
    clear: string;
  };
  table: {
    /** Accessible name of the box in the header that selects every row. */
    selectAll: string;
    /** Accessible name of the box of a row: "Select Kita Trading". */
    selectRow: (name: string) => string;
    /** Accessible name of the `SelectionBar`. */
    selection: string;
    /** In the `SelectionBar`: "3 selected". */
    selected: (count: number) => string;
    /** In the `SelectionBar` with nothing selected. */
    noneSelected: string;
    clearSelection: string;
  };
  sidePanel: {
    /** Accessible name of the button that closes the panel. */
    close: string;
  };
  stepNavigation: {
    /** Read before the number of a step: "Step 2". */
    step: string;
    /** Read after the number of a finished step. */
    done: string;
    /** Shown under the circle of a step that failed. */
    error: string;
    /** Shown under the circle of a finished step that is being changed. */
    editing: string;
    /** Read after the number of a step that was left out. */
    skipped: string;
  };
  characterCount: {
    /** Read when few characters are left: "12 characters left". */
    left: (count: number) => string;
    /** Read when there are too many: "8 characters too many". */
    over: (count: number) => string;
  };
  card: {
    /** Read in place of the "+2" after the tags of a card: "2 more". */
    moreTags: (count: number) => string;
  };
  usage: {
    /** Under a `UsageMeter`: "42% used". */
    used: (percent: number) => string;
    nearLimit: (percent: number) => string;
    overLimit: (percent: number) => string;
  };
  review: {
    /** The two severities of a finding, on its badge and above its list. */
    required: string;
    recommended: string;
    /** Read before a finding and its mark, in place of the number in the circle: "Finding 3". */
    finding: (index: number) => string;
  };
  suggestion: {
    /** Accessible name of a list of suggestions. */
    list: string;
    accept: string;
    dismiss: string;
    /** Shown in place of the buttons once decided. */
    accepted: string;
    dismissed: string;
    undo: string;
  };
  rag: {
    /** Accessible name of a list of sources. */
    sources: string;
    /** Accessible name of the mark that points to a source: "Source 2". */
    source: (index: number) => string;
    /** What a score measures, read before the number: "Similarity 92%". */
    similarity: string;
    /** Read before removed and added text in a `TextDiff`. */
    removed: string;
    added: string;
  };
  calendar: {
    /** Accessible name of the year select. */
    year: string;
    previousMonth: string;
    nextMonth: string;
    /** Removes the chosen date. */
    clear: string;
    today: string;
    /** Accessible name of the button that opens the calendar. */
    open: string;
    /** Accessible name of the calendar that opened. */
    dialog: string;
    /** Spoken for today's date: "Today, Wednesday 19 February 2025". */
    isToday: (date: string) => string;
    /** The two ends of a `DateRangePicker`. */
    start: string;
    end: string;
  };
  /** The small labels on the three boxes of a `DateInput`. */
  dateInput: { year: string; month: string; day: string };
  copy: {
    /** Accessible name of the copy button. */
    button: string;
    /** Shown and read out after copying. */
    copied: string;
  };
  dialog: {
    /** Accessible name of the close button. */
    close: string;
  };
  /** What the icon of a banner or toast means, for screen readers. */
  tone: { info: string; success: string; warning: string; error: string };
  banner: { close: string };
  toast: { close: string };
  spinner: { label: string };
  errorSummary: { title: string };
  appShell: {
    skipToContent: string;
    /** Accessible name of the navigation. */
    navigation: string;
    /** Visible label of the menu button on a narrow screen. */
    openMenu: string;
    /** Visible label of the button that closes the drawer. */
    closeMenu: string;
  };
  confirmDialog: {
    confirm: string;
    cancel: string;
  };
  pipeline: {
    title: string;
    idle: string;
    deployed: string;
    running: (stage: string) => string;
    /** Accessible names of the stepper, the stage list, the progress bar and the log. */
    stages: string;
    stageStatus: string;
    progress: string;
    output: string;
    readyTitle: string;
    readyDescription: (stageCount: number, branch: string) => string;
    deploy: string;
    redeploy: string;
    /** Read out before the running timer, the branch name and the commit id. */
    elapsed: string;
    branch: string;
    commit: string;
    /** What a screen reader says for each stage status. */
    status: { pending: string; active: string; done: string };
    /** Names of the four sample stages. */
    stageNames: { build: string; test: string; preview: string; production: string };
  };
  paymentLinks: {
    dialogTitle: string;
    dialogDescription: string;
    linkLabel: string;
    shareTo: string;
    email: string;
    columns: { name: string; currency: string; method: string; account: string; link: string };
    shareLink: string;
    /** Accessible name of the button of one row. Must contain `shareLink`. */
    shareLinkWith: (name: string) => string;
    caption: (count: number) => string;
  };
  fileUpload: {
    chooseOne: string;
    chooseMany: string;
    dropOne: string;
    dropMany: string;
    queued: string;
    uploading: (percent: number) => string;
    done: string;
    /** Prefix of the reason: "Failed: the reason". */
    error: string;
    remove: (name: string) => string;
    retry: (name: string) => string;
    progress: (name: string) => string;
    /** Read out by screen readers when a file finishes, fails or is removed. */
    announceDone: (name: string) => string;
    announceError: (name: string) => string;
    announceRemoved: (name: string) => string;
    /** Why a file was not added. `maxSize` is already formatted, e.g. "10 MB". */
    rejectType: (name: string) => string;
    rejectSize: (name: string, maxSize: string) => string;
    rejectCount: (maxFiles: number) => string;
    rejectDuplicate: (name: string) => string;
    /** Shown when an upload fails without a reason. */
    failed: string;
    /** Shown when a form is submitted too early. */
    stillUploading: string;
    hasFailed: string;
  };
}
