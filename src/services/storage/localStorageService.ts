export const localStorageService = {
  get<T>(key: string, fallback: T): T {
    try {
      const value = window.localStorage.getItem(key)
      return value ? (JSON.parse(value) as T) : fallback
    } catch (error) {
      console.error(`Failed to read "${key}" from localStorage`, error)
      return fallback
    }
  },
  set<T>(key: string, value: T): void {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error(`Failed to write "${key}" to localStorage`, error)
    }
  },
}
