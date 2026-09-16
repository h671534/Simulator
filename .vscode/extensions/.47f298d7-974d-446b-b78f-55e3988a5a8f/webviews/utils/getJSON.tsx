export function getJSON<T extends Record<string, any>>(str: string): T | null {
  try {
    return JSON.parse(str);
  } catch (error) {
    return null;
  }
}
