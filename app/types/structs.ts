import type { Dictionary } from '../locales';

export type UrlParam = {
  key: string;
  value: string | number;
};

export type Achievement = {
  label: Dictionary;
  value: number;
};
