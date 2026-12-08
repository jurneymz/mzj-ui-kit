/** 2 -> "2.0s". Floors to a tenth so the timer never shows a value that has not been reached. */
/** "2.0s" -> "PT2S", the machine-readable form for <time dateTime>. */
export const isoDuration = (text: string) => `PT${parseFloat(text)}S`;

export const seconds = (value: number) => `${(Math.floor(value * 10 + 1e-6) / 10).toFixed(1)}s`;
