export interface LanguageOption {
  code: string;
  name: string;
  flag: string;
  nativeName: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'Английский', flag: '🇬🇧', nativeName: 'English' },
  { code: 'es', name: 'Испанский', flag: '🇪🇸', nativeName: 'Español' },
  { code: 'fr', name: 'Французский', flag: '🇫🇷', nativeName: 'Français' },
  { code: 'de', name: 'Немецкий', flag: '🇩🇪', nativeName: 'Deutsch' },
  { code: 'ja', name: 'Японский', flag: '🇯🇵', nativeName: '日本語' },
  { code: 'it', name: 'Итальянский', flag: '🇮🇹', nativeName: 'Italiano' },
  { code: 'zh', name: 'Китайский', flag: '🇨🇳', nativeName: '中文' },
];

export const NATIVE_LANGUAGES = [
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'en', name: 'English', flag: '🇬🇧' },
];
