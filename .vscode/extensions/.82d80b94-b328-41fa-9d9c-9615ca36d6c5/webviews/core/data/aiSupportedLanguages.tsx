const supportedLanguages = [
  { value: "Indonesian", pinned: false },
  { value: "Azerbaijani", pinned: false },
  { value: "Malay", pinned: false },
  { value: "Catalan", pinned: false },
  { value: "Czech", pinned: false },
  { value: "Danish", pinned: false },
  { value: "German", pinned: false },
  { value: "English", pinned: false },
  { value: "Spanish", pinned: false },
  { value: "Greek", pinned: false },
  { value: "French", pinned: false },
  { value: "Croatian", pinned: false },
  { value: "Italian", pinned: false },
  { value: "Hungarian", pinned: false },
  { value: "Dutch", pinned: false },
  { value: "Norwegian", pinned: false },
  { value: "Brazilian Portuguese", pinned: false },
  { value: "European Portuguese", pinned: false },
  { value: "Russian", pinned: false },
  { value: "Polish", pinned: false },
  { value: "Romanian", pinned: false },
  { value: "Slovak", pinned: false },
  { value: "Swedish", pinned: false },
  { value: "Finnish", pinned: false },
  { value: "Turkish", pinned: false },
  { value: "Vietnamese", pinned: false },
  { value: "Ukrainian", pinned: false },
  { value: "Chinese (Simplified)", pinned: false },
  { value: "Chinese (Traditional)", pinned: false },
  { value: "Japanese", pinned: false },
  { value: "Korean", pinned: false },
  { value: "Arabic", pinned: false },
  { value: "Hebrew", pinned: false },
  { value: "Hindi", pinned: false },
  { value: "Thai", pinned: false },
].sort((a, b) => a.value.localeCompare(b.value));

const KEY = "prompts-pinned-languages";

class LanguageManager {
  static setPinned(pinnedLang: string): string[] {
    let langs = LanguageManager.getPinned().map((lang) => lang.value);

    if (langs.some((lang) => lang === pinnedLang)) {
      langs = langs.filter((lang) => lang !== pinnedLang);
    } else {
      langs.push(pinnedLang);
    }

    localStorage.setItem(KEY, JSON.stringify(langs));
    return langs;
  }

  private static getLangsFromJSON(json: string) {
    try {
      return JSON.parse(json).map((lang: string) => ({
        value: lang,
        pinned: true,
      }));
    } catch (error) {
      return [];
    }
  }

  static getPinned(): { value: string; pinned: boolean }[] {
    const langs = localStorage.getItem(KEY);
    return langs ? LanguageManager.getLangsFromJSON(langs) : [];
  }
}

export type LangType = (typeof supportedLanguages)[number];

export { LanguageManager, supportedLanguages };
