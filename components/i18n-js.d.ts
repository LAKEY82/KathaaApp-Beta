// i18n-js.d.ts
import * as I18n from 'i18n-js';  // Use * as I18n

declare module 'i18n-js' {
  interface I18n {
    translations: Record<string, Record<string, string>>;
    fallbacks: boolean;
  }
}
