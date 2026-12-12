import type { Locale } from '@hub-cnc/core';
import pl from './ui/pl.json';

export type MessageKey = keyof typeof pl;

// Every locale must provide every key from pl.json; a missing EN key becomes a type error.
const messages: Record<Locale, Record<MessageKey, string>> = { pl };

export function t(locale: Locale, key: MessageKey): string {
  return messages[locale][key];
}
